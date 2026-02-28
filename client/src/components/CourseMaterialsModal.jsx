/**
 * Course Materials Modal Component
 * Professional DataCamp-style course view for learners
 * Displays course content with collapsible chapters and completion quiz
 */

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2, Download, FileText, Music, Play, X, Target, Clock,
  Video, Award, ChevronDown, ChevronUp, HelpCircle
} from 'lucide-react';

export const CourseMaterialsModal = ({ course, isOpen, onClose, onComplete, isCompleted }) => {
  if (!course) return null;

  const [showFullDescription, setShowFullDescription] = useState(false);
  const [expandedMaterials, setExpandedMaterials] = useState({ video: false, audio: false, notes: false });
  const [answer, setAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const normalizeMaterialList = (value) => {
    if (value === null || value === undefined) return [];
    if (Array.isArray(value)) return value.filter(Boolean);
    return [value];
  };

  const getMaterialSrc = (material) => {
    if (!material) return '';
    if (Array.isArray(material)) return getMaterialSrc(material[0]);
    if (typeof material === 'string') return material;
    return String(material.dataUrl || '');
  };

  const getMaterialLabel = (material, fallback) => {
    if (!material) return fallback;
    if (Array.isArray(material)) return material.length ? `${material.length} items` : fallback;
    if (typeof material === 'string') return fallback;
    return material.name || fallback;
  };

  const isProbablyUrl = (value) => {
    if (typeof value !== 'string') return false;
    const v = value.trim();
    return v.startsWith('http://') || v.startsWith('https://') || v.startsWith('data:');
  };

  const videoItems = normalizeMaterialList(course.materials?.video);
  const audioItems = normalizeMaterialList(course.materials?.audio);
  const notesItems = normalizeMaterialList(course.materials?.text);

  const question = useMemo(() => {
    const mcq = course.materials?.mcq;
    return Array.isArray(mcq) && mcq.length ? mcq[0] : null;
  }, [course.materials?.mcq]);

  useEffect(() => {
    if (!isOpen) return;
    setAnswer('');
    setIsSubmitting(false);
    setShowFullDescription(false);
    setExpandedMaterials({ video: false, audio: false, notes: false });
  }, [isOpen, course?.id]);

  const downloadPlainText = (filename, content) => {
    const blob = new Blob([String(content || '')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.rel = 'noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleComplete = async () => {
    if (isCompleted) return;
    if (!question?.answer) return;
    if (!answer) return;

    setIsSubmitting(true);
    try {
      await onComplete(answer);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            className="fixed inset-0 z-50 m-auto flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0f1e] shadow-2xl"
          >
            {/* DataCamp-style Header */}
            <div className="bg-gradient-to-b from-[#05192d] to-[#0a0f1e] border-b border-white/10 p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-[0.2em] text-emerald-400 font-semibold mb-2">
                    {course.category || 'COURSE'}
                  </p>
                  <h2 className="text-2xl md:text-3xl font-display text-white mb-3">{course.title}</h2>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-white/60 mb-5">
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {isCompleted ? (
                      <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/20 px-5 py-2.5 text-sm font-bold text-emerald-400 border border-emerald-500/30">
                        <CheckCircle2 className="w-4 h-4" /> Completed
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-lg bg-sky-500/20 px-5 py-2.5 text-sm font-bold text-sky-400 border border-sky-500/30">
                        <Play className="w-4 h-4" /> In Progress
                      </div>
                    )}

                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full bg-white/10 p-2 text-white/60 hover:bg-white/20 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap items-center gap-4 mt-6 pt-5 border-t border-white/10">
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <Clock className="w-4 h-4 text-white/50" />
                  <span>{course.duration || '4 weeks'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <Video className="w-4 h-4 text-white/50" />
                  <span>{videoItems.length} video{videoItems.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <FileText className="w-4 h-4 text-white/50" />
                  <span>{notesItems.length} document{notesItems.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="ml-auto flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm font-bold text-emerald-400">
                  <Award className="w-4 h-4" />
                  {course.price || 200} XP
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="p-6 md:p-8 space-y-8">

                {/* What you'll learn Section */}
                <section>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-emerald-400" /> What you'll learn
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-white/80">Master the core concepts and fundamentals of this course</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-white/80">Apply practical skills through hands-on exercises</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-white/80">Build real-world projects to demonstrate your knowledge</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-white/80">Earn a certificate upon successful completion</p>
                    </div>
                  </div>
                </section>

                {/* Description Section */}
                <section>
                  <h3 className="text-lg font-semibold text-white mb-3">Description</h3>
                  <div>
                    <p className={`text-sm text-white/70 leading-relaxed ${!showFullDescription ? 'line-clamp-3' : ''}`}>
                      {course.description || 'No description provided for this course.'}
                    </p>
                    {(course.description?.length || 0) > 150 && (
                      <button
                        onClick={() => setShowFullDescription(!showFullDescription)}
                        className="mt-2 flex items-center gap-1 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                      >
                        {showFullDescription ? 'Show Less' : 'Read More'}
                        {showFullDescription ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                </section>

                {/* Course Materials - Chapter Style Cards */}
                <section>
                  <h3 className="text-lg font-semibold text-white mb-4">Course Materials</h3>
                  <div className="space-y-4">

                    {/* Video Materials Chapter */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 text-sm font-bold">1</span>
                            <div>
                              <h4 className="text-white font-semibold">Video Lectures</h4>
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1 ${videoItems.length ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white/50'}`}>
                                {videoItems.length ? 'Available' : 'Not Added'}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs text-white/50">{videoItems.length} item{videoItems.length !== 1 ? 's' : ''}</span>
                        </div>
                        <p className="text-sm text-white/60 mt-3 ml-11">
                          {videoItems.length ? `${videoItems.length} video lecture${videoItems.length > 1 ? 's' : ''} ready for streaming` : 'No video lectures available'}
                        </p>
                      </div>
                      <div className="border-t border-white/5 px-5 py-3">
                        <button
                          onClick={() => setExpandedMaterials(prev => ({ ...prev, video: !prev.video }))}
                          className="flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                        >
                          {expandedMaterials.video ? 'Hide Details' : 'View Details'}
                          {expandedMaterials.video ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                      <AnimatePresence>
                        {expandedMaterials.video && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="border-t border-white/5 overflow-hidden"
                          >
                            <div className="p-5 space-y-3 max-h-48 overflow-y-auto custom-scrollbar">
                              {videoItems.length ? videoItems.map((item, idx) => {
                                const href = getMaterialSrc(item);
                                if (!href || href === '#') return null;
                                return (
                                  <div key={`video-${idx}`} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-3">
                                      <Play className="w-5 h-5 text-purple-400" />
                                      <span className="text-sm text-white truncate">{getMaterialLabel(item, 'Video')}</span>
                                    </div>
                                    <a
                                      href={href}
                                      download={typeof item === 'object' ? item?.name || 'video' : undefined}
                                      target={typeof item === 'string' ? '_blank' : undefined}
                                      rel="noreferrer"
                                      className="rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                                    >
                                      <Download className="w-3 h-3 inline mr-1" /> Download
                                    </a>
                                  </div>
                                );
                              }) : (
                                <p className="text-sm text-white/40 text-center py-4">No video materials available</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Audio Materials Chapter */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-pink-500/20 text-pink-400 text-sm font-bold">2</span>
                            <div>
                              <h4 className="text-white font-semibold">Audio Guides</h4>
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1 ${audioItems.length ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white/50'}`}>
                                {audioItems.length ? 'Available' : 'Not Added'}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs text-white/50">{audioItems.length} item{audioItems.length !== 1 ? 's' : ''}</span>
                        </div>
                        <p className="text-sm text-white/60 mt-3 ml-11">
                          {audioItems.length ? `${audioItems.length} audio file${audioItems.length > 1 ? 's' : ''} available` : 'No audio companions available'}
                        </p>
                      </div>
                      <div className="border-t border-white/5 px-5 py-3">
                        <button
                          onClick={() => setExpandedMaterials(prev => ({ ...prev, audio: !prev.audio }))}
                          className="flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                        >
                          {expandedMaterials.audio ? 'Hide Details' : 'View Details'}
                          {expandedMaterials.audio ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                      <AnimatePresence>
                        {expandedMaterials.audio && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="border-t border-white/5 overflow-hidden"
                          >
                            <div className="p-5 space-y-3 max-h-48 overflow-y-auto custom-scrollbar">
                              {audioItems.length ? audioItems.map((item, idx) => {
                                const href = getMaterialSrc(item);
                                if (!href || href === '#') return null;
                                return (
                                  <div key={`audio-${idx}`} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-3">
                                      <Music className="w-5 h-5 text-pink-400" />
                                      <span className="text-sm text-white truncate">{getMaterialLabel(item, 'Audio')}</span>
                                    </div>
                                    <a
                                      href={href}
                                      download={typeof item === 'object' ? item?.name || 'audio' : undefined}
                                      target={typeof item === 'string' ? '_blank' : undefined}
                                      rel="noreferrer"
                                      className="rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                                    >
                                      <Download className="w-3 h-3 inline mr-1" /> Download
                                    </a>
                                  </div>
                                );
                              }) : (
                                <p className="text-sm text-white/40 text-center py-4">No audio materials available</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Notes/Documents Chapter */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 text-sm font-bold">3</span>
                            <div>
                              <h4 className="text-white font-semibold">Notes & Documents</h4>
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1 ${notesItems.length ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white/50'}`}>
                                {notesItems.length ? 'Available' : 'Not Added'}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs text-white/50">{notesItems.length} item{notesItems.length !== 1 ? 's' : ''}</span>
                        </div>
                        <p className="text-sm text-white/60 mt-3 ml-11">
                          {notesItems.length ? `${notesItems.length} document${notesItems.length > 1 ? 's' : ''} available` : 'No documents available'}
                        </p>
                      </div>
                      <div className="border-t border-white/5 px-5 py-3">
                        <button
                          onClick={() => setExpandedMaterials(prev => ({ ...prev, notes: !prev.notes }))}
                          className="flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                        >
                          {expandedMaterials.notes ? 'Hide Details' : 'View Details'}
                          {expandedMaterials.notes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                      <AnimatePresence>
                        {expandedMaterials.notes && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="border-t border-white/5 overflow-hidden"
                          >
                            <div className="p-5 space-y-3 max-h-48 overflow-y-auto custom-scrollbar">
                              {notesItems.length ? notesItems.map((item, idx) => {
                                const isPlainText = typeof item === 'string' && item.trim() && !isProbablyUrl(item);
                                const href = isPlainText ? '' : getMaterialSrc(item);
                                if (!isPlainText && (!href || href === '#')) return null;
                                return (
                                  <div key={`notes-${idx}`} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-3">
                                      <FileText className="w-5 h-5 text-blue-400" />
                                      <span className="text-sm text-white truncate">{isPlainText ? 'Text notes' : getMaterialLabel(item, 'Document')}</span>
                                    </div>
                                    {isPlainText ? (
                                      <button
                                        type="button"
                                        onClick={() => downloadPlainText(`notes-${idx + 1}.txt`, item)}
                                        className="rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                                      >
                                        <Download className="w-3 h-3 inline mr-1" /> Download
                                      </button>
                                    ) : (
                                      <a
                                        href={href}
                                        download={typeof item === 'object' ? item?.name || 'notes' : undefined}
                                        target={typeof item === 'string' ? '_blank' : undefined}
                                        rel="noreferrer"
                                        className="rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                                      >
                                        <Download className="w-3 h-3 inline mr-1" /> Download
                                      </a>
                                    )}
                                  </div>
                                );
                              }) : (
                                <p className="text-sm text-white/40 text-center py-4">No documents available</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>
                </section>

                {/* Completion Quiz Section */}
                <section>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-amber-400" /> Completion Quiz
                    </h3>

                    {isCompleted ? (
                      <div className="flex items-center gap-3 rounded-xl bg-emerald-500/20 px-4 py-3 text-emerald-300 font-semibold border border-emerald-500/30">
                        <CheckCircle2 className="h-5 w-5" />
                        Course Completed - Certificate Earned!
                      </div>
                    ) : question ? (
                      <div className="space-y-4">
                        <p className="text-sm text-white">{question.question}</p>
                        <div className="space-y-2">
                          {(question.options || []).map((option) => (
                            <label key={option} className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                              <input
                                type="radio"
                                name="completion-answer"
                                value={option}
                                checked={answer === option}
                                onChange={(e) => setAnswer(e.target.value)}
                                className="w-4 h-4"
                              />
                              <span className="text-sm text-white/80">{option}</span>
                            </label>
                          ))}
                        </div>
                        <button
                          onClick={handleComplete}
                          disabled={!answer || isSubmitting}
                          className="w-full rounded-xl bg-emerald-500 py-3 text-sm font-bold text-black shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? 'Submitting...' : 'Submit Answer & Claim Certificate'}
                        </button>
                      </div>
                    ) : (
                      <p className="text-sm text-white/40 italic">No quiz configured for this course.</p>
                    )}
                  </div>
                </section>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
