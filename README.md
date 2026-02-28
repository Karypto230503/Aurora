<div align="center"><p align="center"># Aurora LMS# Aurora LMS Simulation (Node + React)

  <h1>Aurora</h1>

  <p>A modern, full-stack learning platform with role-based dashboards, a virtual credit economy, and automated certificate generation.</p>  <img src="https://img.shields.io/badge/Aurora-Learning%20Platform-blueviolet?style=for-the-badge" alt="Aurora" />



  <p></p>

    <a href="#-features">Features</a> •

    <a href="#-getting-started">Getting Started</a> •

    <a href="#-tech-stack">Tech Stack</a> •

    <a href="#-contributing">Contributing</a><h1 align="center">Aurora</h1>A full-stack Learning Management System with a credit-based virtual economy, role-based dashboards, and PDF certificate generation. Built with **Express 5** and **React 19**.## Overview

  </p>

</div>



---<p align="center">Aurora LMS is a full-stack Learning Management System simulation featuring a credit-based banking ledger and role-based access control. The system enables instructors to create and monetize courses, learners to purchase and complete courses with certificates, and administrators to oversee the entire platform. Built with Node.js/Express backend and React frontend, the application uses an in-memory data store with JSON persistence for development simplicity while maintaining production-grade architecture patterns.



## ✨ Features  A full-stack learning platform with role-based dashboards, a virtual credit economy, and PDF certificate generation.



- **Role-Based Portals:** Dedicated experiences and dashboards for Learners, Instructors, and Administrators.</p>---

- **Course Marketplace:** Browse and enroll in courses featuring rich media including video, audio, text, and interactive MCQs.

- **Credit Virtual Economy:** Built-in banking system for credit management, course purchases via escrow, and admin-approved payouts.

- **Automated Certification:** Instant, downloadable PDF certificates automatically generated upon course completion.

- **Modern & Fluid Interface:** Responsive design with smooth page transitions and micro-interactions for a premium user experience.<p align="center">**Key Characteristics:**



## 🚀 Getting Started  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />



### Prerequisites  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5" />## Table of Contents- **Three-tier architecture**: React SPA frontend, Express REST API, in-memory data store with file persistence



Ensure you have the following installed on your local machine:  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />

- [Node.js](https://nodejs.org/) (v18 or higher)

- [npm](https://www.npmjs.com/) (v9 or higher)  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite" />- **Role-based workflows**: Learner, Instructor, Admin with distinct capabilities and dashboards



### Installation  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0050?logo=framer&logoColor=white" alt="Framer Motion" />



1. **Clone the repository**</p>- [Overview](#overview)- **Credit economy**: Virtual banking system with accounts, transfers, credit limits, and transaction lifecycle

   ```bash

   git clone https://github.com/your-username/aurora.git

   cd aurora

   ```---- [Tech Stack](#tech-stack)- **Course lifecycle**: Upload → Purchase → Payout Request → Admin Approval → Instructor Validation → Course Unlock



2. **Install Backend Dependencies**

   ```bash

   cd server## ✨ Features- [Architecture](#architecture)- **Certificate generation**: PDF certificates issued upon course completion with MCQ validation

   npm install

   ```



3. **Install Frontend Dependencies**- **Three distinct roles** — Learner, Instructor, and Admin — each with a dedicated dashboard- [Getting Started](#getting-started)

   ```bash

   cd ../client- **Course marketplace** — Browse, purchase, and enroll in courses with rich media materials (video, audio, text, MCQ)

   npm install

   ```- **Virtual credit economy** — Bank accounts, credit transfers, escrow-based purchases, and admin-approved payouts- [Project Structure](#project-structure)---



### Development- **PDF certificates** — Auto-generated downloadable certificates on course completion



To run the application locally, start both the backend API and the frontend application in separate terminal windows.- **Animated UI** — Smooth page transitions and micro-interactions powered by Framer Motion- [API Reference](#api-reference)



**Start the Backend API (Terminal 1):**- **Persistent storage** — In-memory data store with atomic JSON file persistence across server restarts

```bash

cd server- [Roles & Workflows](#roles--workflows)## Features

node src/index.js

# The API will be available at http://localhost:4000## 🏗 Tech Stack

```

- [Data Model](#data-model)

**Start the Frontend App (Terminal 2):**

```bash| Layer     | Technology                                  |

cd client

npm run dev| --------- | ------------------------------------------- |- [Configuration](#configuration)### Authentication / Session

# The UI will be available at http://localhost:5173

```| Frontend  | React 19, React Router 7, Tailwind CSS 3    |



## 📦 Tech Stack| Bundler   | Vite 7                                      |- [License](#license)- **Login with role-based authentication**: Users authenticate by providing role (learner/instructor/admin), identifier (ID or username), and portal secret. System validates credentials and issues a session token.



**Frontend**| Animation | Framer Motion 12                            |

- **Framework:** React 19

- **Routing:** React Router 7| Icons     | Lucide React                                |- **Learner registration**: New learners can self-register with name and password. System generates unique ID and initializes empty course lists.

- **Styling:** Tailwind CSS 3

- **Animations:** Framer Motion 12| Backend   | Node.js, Express 5 (ES Modules)             |

- **Build Tool:** Vite 7

| PDF       | PDFKit                                      |---- **Session management**: Client-side session persistence via `AuthContext` with token storage. Includes offline demo fallback mode.

**Backend**

- **Server:** Node.js, Express 5 (ES Modules)| ID Gen    | UUID v4                                     |

- **Document Generation:** PDFKit

- **Database:** In-memory store with atomic JSON persistence| Data      | In-memory store → JSON file persistence     |- **Protected routing**: React Router guards ensure users access only their authorized dashboard based on role.



## 🤝 Contributing



Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.## 📁 Project Structure## Overview



1. Fork the Project

2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)

3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)```### Learner

4. Push to the Branch (`git push origin feature/AmazingFeature`)

5. Open a Pull Requestaurora/



## 📄 License├── client/                   # React SPAAurora LMS simulates a complete learning marketplace where:- **View comprehensive profile**: Access personal dashboard showing enrolled courses, pending courses (awaiting instructor validation), completed courses, certificates, and wallet balance.



Distributed under the MIT License. See `LICENSE` for more information.│   ├── src/


│   │   ├── api/              # API client (Axios-based)- **Wallet configuration**: Set up virtual bank account with account number, secret, initial credits, and credit limit for course purchases.

│   │   ├── components/       # Reusable UI components

│   │   ├── context/          # Auth context provider- **Instructors** publish courses, manage materials, and collect payouts.- **Browse course catalog**: View all available courses with instructor details, pricing, duration, and category information.

│   │   └── pages/            # Role-specific dashboards & login

│   └── vite.config.js- **Learners** browse the catalog, purchase courses with virtual credits, access content, pass an MCQ quiz, and receive a downloadable PDF certificate.- **Purchase courses**: Enroll in courses by providing bank secret. System debits learner account, credits organization wallet, and creates pending transaction.

│

├── server/                   # Express REST API- **Admins** monitor platform metrics, approve or reject payout requests, and patch course materials.- **Access course materials**: View unlocked course content including video, audio, text notes, and MCQ quiz after instructor validates payment.

│   ├── src/

│   │   ├── data/             # In-memory store & JSON persistence- **Complete courses**: Submit MCQ answers to complete courses. Correct answers trigger certificate issuance.

│   │   ├── middleware/        # Error handling middleware

│   │   ├── routes/           # Route handlersAll transactions flow through an in-memory credit ledger with JSON file persistence, making the system fully self-contained — no database, no cache, no message queue required.- **Download certificates**: Generate and download PDF certificates for completed courses with unique certificate IDs.

│   │   ├── services/         # Business logic layer

│   │   └── utils/            # HTTP error utility- **Track pending enrollments**: Monitor courses awaiting instructor payout request, admin approval, and instructor validation.

│   └── data/

│       └── aurora-db.json    # Persistent data file (auto-generated)---

│

└── README.md### Instructor

```

## Tech Stack- **Dashboard overview**: View all created courses, enrolled students per course, transaction history, and wallet balance.

## 🚀 Getting Started

- **Upload new courses**: Create courses with title, description, category, price, duration, hero image, materials (video/audio/notes), and completion MCQ with multiple-choice options.

### Prerequisites

| Layer | Technology |- **Edit course metadata**: Update course details including title, description, category, price, duration, and hero image.

- **Node.js** ≥ 18

- **npm** ≥ 9|-------|------------|- **Add course materials**: Upload additional video, audio, or text materials to existing courses. Earn material bonus credits (5 credits per material added).



### Installation| **Server** | Node.js · Express 5 · PDFKit · UUID |- **Request payouts**: Batch pending and rejected transactions into payout requests submitted to admin for approval.



```bash| **Client** | React 19 · React Router 7 · Framer Motion · Tailwind CSS 3 · Lucide Icons |- **Validate approved payouts**: Provide bank secret to validate admin-approved payouts. System transfers credits from organization to instructor and unlocks courses for learners.

# Clone the repository

git clone https://github.com/<your-username>/aurora.git| **Build** | Vite 7 |- **Validate individual transactions**: Validate specific approved transactions to unlock course access for individual learners.

cd aurora

| **Persistence** | In-memory store with atomic JSON snapshots |- **Update wallet credentials**: Change bank account secret for security purposes.

# Install server dependencies

cd server- **Monitor enrollments**: Track student progress (enrolled vs completed) across all courses.

npm install

---

# Install client dependencies

cd ../client### Admin

npm install

```## Architecture- **Organization dashboard**: View system-wide metrics including total courses, instructors, learners, and pending transactions.



### Running the App- **Monitor all courses**: Access complete course catalog with instructor details and enrollment statistics per course.



**Start the backend server:**```- **View all users**: Browse complete rosters of instructors and learners with profile information.



```bash┌─────────────────────┐         ┌──────────────────────────────────┐- **Transaction oversight**: Review all transactions across the platform with filtering by status (pending, requested, approved, rejected, settled).

cd server

node src/index.js│   React SPA         │  HTTP   │   Express REST API               │- **Approve payout requests**: Approve instructor payout requests, transitioning transactions from "requested" to "approved" status.

# → API running at http://localhost:4000

```│   (Vite · :5173)    │◄───────►│   (Node.js · :4000)              │- **Reject payout requests**: Reject payout requests with audit trail, returning transactions to "rejected" status.



**Start the frontend dev server (in a new terminal):**│                     │  JSON   │                                  │- **Patch course materials**: Administrative privilege to update or remove video, audio, and text materials for any course (instructors cannot remove materials).



```bash│  ┌───────────────┐  │         │  ┌────────┐  ┌────────────────┐  │- **Organization wallet management**: Monitor organization account balance holding learner payments until instructor payout validation.

cd client

npm run dev│  │ AuthContext    │  │         │  │ Routes │─►│ Services       │  │

# → App running at http://localhost:5173

```│  │ Pages         │  │         │  │        │  │  ├─ auth       │  │### Courses / Catalog



## 🔑 Demo Credentials│  │ Components    │  │         │  │        │  │  ├─ learner    │  │- **List all courses**: Public catalog endpoint returning all courses enriched with instructor metadata (name, email, expertise).



| Role       | Identifier | Secret          |│  │ API Client    │  │         │  │        │  │  ├─ instructor │  │- **Fetch course details**: Retrieve individual course information including full materials, MCQ questions, and instructor profile.

| ---------- | ---------- | --------------- |

| Learner    | manik      | manik           |│  └───────────────┘  │         │  │        │  │  ├─ admin      │  │- **Course materials structure**: Video (uploaded files or URLs), audio (uploaded files or URLs), text notes (plain text or uploaded), MCQ quiz (question, options array, correct answer).

| Learner    | nazrul     | nazrul          |

| Instructor | inst-1     | ratul-portal    |│                     │         │  │        │  │  └─ bank       │  │

| Instructor | inst-2     | nazmul-portal   |

| Instructor | inst-3     | deen-portal     |│                     │         │  └────────┘  └────────┬───────┘  │### Bank / Ledger

| Admin      | admin-1    | karypto         |

│                     │         │               ┌───────▼───────┐  │- **Account provisioning**: Create or update bank accounts with account number, owner ID, owner type, secret, initial credits, and credit limit.

## 📡 API Overview

│                     │         │               │ In-Memory     │  │- **Balance lookup**: Retrieve account snapshots showing credits, credit limit, credit used, and available balance.

| Method | Endpoint                        | Description                    |

| ------ | ------------------------------- | ------------------------------ |│                     │         │               │ Store + JSON  │  │- **Debit operations**: Deduct credits from accounts with insufficient funds protection. Uses credit limit if credits depleted.

| GET    | `/health`                       | Health check                   |

| POST   | `/api/auth/login`               | Role-based login               |│                     │         │               └───────────────┘  │- **Credit operations**: Add credits to accounts, automatically reducing credit used before increasing balance.

| POST   | `/api/auth/register`            | Learner registration           |

| GET    | `/api/courses`                  | List all courses               |└─────────────────────┘         └──────────────────────────────────┘- **Transfer between accounts**: Atomic credit transfers between two accounts with validation and rollback protection.

| GET    | `/api/learners/:id`             | Learner profile & enrollments  |

| POST   | `/api/learners/:id/enroll`      | Enroll in a course             |```- **Credit limit system**: Accounts can spend beyond balance up to credit limit, tracking credit used separately.

| GET    | `/api/instructors/:id/dashboard`| Instructor dashboard           |

| POST   | `/api/instructors/:id/payout`   | Request payout                 |- **Organization wallet**: Central account (ACC-LMS-001) holds learner payments until instructor payouts validated.

| GET    | `/api/admin/dashboard`          | Admin overview                 |

| POST   | `/api/admin/transactions/:id`   | Approve/reject transactions    |---- **Secret verification**: Bank operations require secret validation for security.

| GET    | `/api/bank/:accountId`          | Account balance & history      |



## 🎓 How It Works

## Getting Started---

1. **Learners** register or log in, browse courses, and purchase them using virtual credits from their bank account.

2. **Instructors** upload courses and request payouts for earned revenue. Payouts go through an escrow process.

3. **Admins** oversee all transactions, approve or reject instructor payout requests, and manage the platform treasury.

4. On course completion, learners can download a **PDF certificate** generated on the fly.### Prerequisites## API Endpoints → Purpose



## 🛠 Build for Production



```bash- **Node.js** ≥ 18### Authentication

cd client

npm run build- **npm** ≥ 9- `POST /api/auth/login` → `AuthService.login`

# Output in client/dist/

```  - **Purpose**: Authenticate user by role (learner/instructor/admin), identifier (ID or username), and portal secret. Return session token with user profile.



## 📄 License### Installation  - **On success**: Client stores session and redirects to role-specific dashboard (`/learner`, `/instructor`, or `/admin`).



This project is open source and available under the [MIT License](LICENSE).


```bash- `POST /api/auth/register` → `AuthService.register`

# Clone the repository  - **Purpose**: Create new learner account with name and password. Generate unique learner ID and initialize empty course lists.

git clone https://github.com/<your-username>/aurora-lms.git  - **On success**: Return session token for immediate login.

cd aurora-lms

### Courses / Catalog

# Install server dependencies- `GET /api/courses` → `coursesRoutes` (catalog handler)

cd server && npm install  - **Purpose**: List all courses in the system enriched with instructor metadata (name, email, expertise).

  - **Returns**: Array of course objects with nested instructor details.

# Install client dependencies

cd ../client && npm install- `GET /api/courses/:id` → `coursesRoutes` (single course handler)

```  - **Purpose**: Fetch detailed information for a specific course including materials, MCQ, and instructor profile.

  - **Returns**: Single course object with full details.

### Running in Development

### Learner

Open two terminals:- `GET /api/learners/:id` → `LearnerService.getLearnerProfile`

  - **Purpose**: Retrieve learner dashboard data including profile, enrolled courses (unlocked), pending courses (awaiting validation), completed courses, certificates, and wallet snapshot.

```bash  - **Returns**: Learner object with enriched course arrays and bank account details.

# Terminal 1 — API server (port 4000)

cd server- `POST /api/learners/:id/bank` → `LearnerService.configureLearnerBank`

npm run dev  - **Purpose**: Create or update learner's bank account with account number, secret, initial credits, and credit limit.

  - **Returns**: Updated learner profile and bank account snapshot.

# Terminal 2 — Vite dev server (port 5173)

cd client- `POST /api/learners/:id/enroll` → `LearnerService.enrollInCourse`

npm run dev  - **Purpose**: Process course purchase by verifying bank secret, debiting learner account, crediting organization wallet, and creating pending transaction (30% instructor payout).

```  - **Returns**: Transaction record and updated learner profile with course in pending state.



Open [http://localhost:5173](http://localhost:5173) in your browser.- `POST /api/learners/:id/complete` → `LearnerService.completeCourse`

  - **Purpose**: Validate MCQ answer for enrolled course. On correct answer, mark course complete and issue certificate.

### Production Build  - **Returns**: Certificate object and updated learner profile.



```bash- `GET /api/learners/:id/certificates/:certId/pdf` → `LearnerService.getCertificatePdf`

cd client && npm run build  - **Purpose**: Generate and stream PDF certificate for download with learner name, course title, issue date, and certificate ID.

# Static assets are emitted to client/dist/  - **Returns**: PDF buffer with Content-Disposition header for download.
