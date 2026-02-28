import { v4 as uuid } from 'uuid';
import PDFDocument from 'pdfkit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  courses,
  transactions,
  findLearnerById,
  findCourseById,
  findInstructorById,
  createCertificate,
} from '../data/store.js';
import { HttpError } from '../utils/httpError.js';
import {
  upsertAccount,
  verifySecret,
  transferCredits,
  getAccountSnapshot,
  getOrgAccountNumber,
} from './bankService.js';

const computeInstructorPayout = (grossAmount) => {
  const amount = Number(grossAmount) || 0;
  return Math.round(amount * 0.3);
};

// Prepares a learner object for the frontend, enriching IDs with full objects
const buildLearnerView = (learner) => {
  const enrich = (courseId) => courses.find((c) => c.id === courseId);
  return {
    ...learner,
    enrolledCourses: learner.enrolledCourses.map(enrich).filter(Boolean),
    pendingCourses: learner.pendingCourses.map((pending) => ({
      ...pending,
      course: enrich(pending.courseId),
      transaction: transactions.find((tx) => tx.id === pending.transactionId),
    })),
    completedCourses: learner.completedCourses.map(enrich).filter(Boolean),
  };
};

const ensureLearner = (learnerId) => {
  const learner = findLearnerById(learnerId);
  if (!learner) {
    throw new HttpError(404, 'Learner not found');
  }
  return learner;
};

const ensureCourse = (courseId) => {
  const course = findCourseById(courseId);
  if (!course) {
    throw new HttpError(404, 'Course not found');
  }
  return course;
};

const ensureInstructorForCourse = (course) => {
  const instructor = findInstructorById(course.instructorId);
  if (!instructor) {
    throw new HttpError(500, 'Instructor missing for course');
  }
  return instructor;
};

const reconcileLearnerCourseUnlocks = (learner) => {
  if (!learner || !Array.isArray(learner.pendingCourses)) return;

  const settledCourseIds = new Set();
  for (const pending of learner.pendingCourses) {
    if (!pending?.transactionId || !pending?.courseId) continue;
    const tx = transactions.find((candidate) => candidate.id === pending.transactionId);
    if (tx?.status === 'settled') {
      settledCourseIds.add(pending.courseId);
    }
  }

  if (!settledCourseIds.size) return;

  learner.pendingCourses = learner.pendingCourses.filter((pending) => !settledCourseIds.has(pending?.courseId));
  for (const courseId of settledCourseIds) {
    if (!learner.enrolledCourses.includes(courseId)) {
      learner.enrolledCourses.push(courseId);
    }
  }
};

export const getLearnerProfile = (learnerId) => {
  const learner = ensureLearner(learnerId);
  reconcileLearnerCourseUnlocks(learner);
  const profile = buildLearnerView(learner);
  return {
    learner: profile,
    bankAccount:
      learner.bankAccount?.accountNumber && getAccountSnapshot(learner.bankAccount.accountNumber),
  };
};

export const configureLearnerBank = (learnerId, payload) => {
  const { accountNumber, secret, initialCredits, creditLimit } = payload;
  if (!accountNumber || !secret) {
    throw new HttpError(400, 'Account number and secret are required');
  }

  const learner = ensureLearner(learnerId);
  upsertAccount({
    accountNumber,
    secret,
    ownerId: learner.id,
    ownerType: 'learner',
    initialCredits,
    creditLimit,
  });

  learner.bankAccount = { accountNumber };
  return {
    learner: buildLearnerView(learner),
    bankAccount: getAccountSnapshot(accountNumber),
  };
};

// Handles the purchase logic: verifies funds, transfers credits to org, and creates a pending transaction
export const enrollInCourse = (learnerId, { courseId, secret }) => {
  if (!courseId || !secret) {
    throw new HttpError(400, 'Course ID and bank secret are required');
  }

  // 1. Validate prerequisites
  const learner = ensureLearner(learnerId);
  if (!learner.bankAccount?.accountNumber) {
    throw new HttpError(400, 'Learner bank information not configured');
  }

  const course = ensureCourse(courseId);
  // Check if already enrolled or pending
  if (learner.enrolledCourses.includes(course.id)) {
    throw new HttpError(400, 'Course already unlocked');
  }
  if (learner.pendingCourses.some((pending) => pending.courseId === course.id)) {
    throw new HttpError(400, 'Course purchase awaiting instructor validation');
  }

  const instructor = ensureInstructorForCourse(course);

  // 2. Verify Bank Secret
  verifySecret(learner.bankAccount.accountNumber, secret);

  // 3. Transfer credits from Learner -> Organization (Holding)
  transferCredits({
    fromAccount: learner.bankAccount.accountNumber,
    toAccount: getOrgAccountNumber(),
    amount: course.price,
  });

  // 4. Create Transaction Record (Pending Payout)
  const transactionId = uuid();
  const grossAmount = course.price;
  const transactionRecord = {
    id: transactionId,
    type: 'course-sale',
    courseId: course.id,
    learnerId: learner.id,
    instructorId: instructor.id,
    amount: grossAmount,
    grossAmount,
    payoutAmount: computeInstructorPayout(grossAmount),
    status: 'pending_request',
    fromAccount: getOrgAccountNumber(),
    toAccount: instructor.accountNumber,
    createdAt: new Date().toISOString(),
    requestedAt: null,
    approvedAt: null,
    rejectedAt: null,
    settledAt: null,
  };

  transactions.push(transactionRecord);
  learner.pendingCourses.push({ courseId: course.id, transactionId });

  return {
    message: 'Purchase successful. Awaiting instructor payout request, admin approval, and instructor validation.',
    transaction: transactionRecord,
    learner: buildLearnerView(learner),
  };
};

export const completeCourse = (learnerId, { courseId, answer }) => {
  if (!courseId) {
    throw new HttpError(400, 'Course ID is required');
  }

  const learner = ensureLearner(learnerId);
  if (!learner.enrolledCourses.includes(courseId)) {
    throw new HttpError(400, 'Course not unlocked for learner');
  }

  const course = ensureCourse(courseId);
  const question = Array.isArray(course.materials?.mcq) ? course.materials.mcq[0] : null;
  if (!question?.answer) {
    throw new HttpError(400, 'Completion quiz missing for this course');
  }

  const normalize = (value) => String(value ?? '').trim().toLowerCase();
  const provided = normalize(answer);
  if (!provided) {
    throw new HttpError(400, 'Answer is required to complete the course');
  }
  if (provided !== normalize(question.answer)) {
    throw new HttpError(400, 'Incorrect answer. Please review the course and try again.');
  }

  if (learner.completedCourses.includes(courseId)) {
    throw new HttpError(400, 'Course already marked complete');
  }

  learner.completedCourses.push(courseId);
  const certificate = createCertificate(learnerId, courseId);
  learner.certificates.push(certificate);

  return {
    message: 'Course completed and certificate issued.',
    certificate,
    learner: buildLearnerView(learner),
  };
};

const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
  });
};

const getAssetPath = () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  // Ensure the file is named asset.jpg in your assets folder
  return path.resolve(__dirname, '../../assets/asset.png');
};

const buildCertificatePdf = async ({ learnerName, courseTitle, issuedAt, instructorName }) => {
  const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 0 });
  const chunks = [];

  const colors = {
    gold: '#f5d26b',
    white: '#f7f7f7',
  };

  return await new Promise((resolve, reject) => {
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // 1. Background Image
    const assetPath = getAssetPath();
    doc.image(assetPath, 0, 0, {
      width: 841.89,
      height: 595.28,
    });

    // 2. Define Layout Areas
    const textStartX = 280;
    const textWidth = 841.89 - textStartX - 40; 

    // 3. Learner Name
    doc
      .font('Times-Italic')
      .fontSize(50)
      .fillColor(colors.gold)
      .text(learnerName, textStartX, 275, {
        width: textWidth,
        align: 'center',
      });

    // 4. Body Text
    doc
      .font('Helvetica-Oblique')
      .fontSize(18)
      .fillColor(colors.white)
      .text(
        `For participating in ${courseTitle}. We give this certificate with gratitude.`,
        textStartX,
        350,
        {
          width: textWidth,
          align: 'center',
        }
      );

    // 5. Signatures & Date
    // UPDATED: Increased Y to 515 to drop the text down onto the lines
    const footerY = 465;

    // Instructor (Left side)
    doc
      .font('Helvetica-Oblique')
      .fontSize(30)
      .fillColor(colors.white)
      .text(instructorName, 300, footerY, {
        width: 180, 
        align: 'center',
      });

    // Date (Right side)
    doc
      .font('Helvetica')
      .fontSize(20)
      .fillColor(colors.white)
      .text(formatDate(issuedAt), 580, footerY, {
        width: 180, 
        align: 'center',
      });

    doc.end();
  });
};

export const getCertificatePdf = async (learnerId, certificateId) => {
  const learner = ensureLearner(learnerId);
  const certificate = (learner.certificates || []).find((c) => c.id === certificateId);
  if (!certificate) {
    throw new HttpError(404, 'Certificate not found');
  }

  const course = findCourseById(certificate.courseId);
  if (!course) {
    throw new HttpError(404, 'Course not found');
  }

  const instructor = course?.instructorId ? findInstructorById(course.instructorId) : null;

  const buffer = await buildCertificatePdf({
    learnerName: learner.name,
    courseTitle: course.title,
    issuedAt: certificate.issuedAt,
    instructorName: instructor?.name || 'Instructor',
  });

  return {
    filename: `certificate-${certificate.id}.pdf`,
    buffer,
  };
};