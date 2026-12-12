'use client';

import { useEffect } from 'react';
import { PROFILE } from '@/lib/data';
import { useResumeModal } from '@/context/ResumeModalContext';
import ResumeViewer from '@/components/resume/ResumeViewer';
import m from './resume/resume-modal.module.css';

const resumeFileName = `${PROFILE.name.replace(/\s+/g, '-')}-Resume.pdf`;

const ResumeModal = () => {
  const { isOpen, closeResume } = useResumeModal();

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeResume();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeResume]);

  if (!isOpen) return null;

  return (
    <div
      className={m.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
      onClick={closeResume}
    >
      <button type="button" className={`${m.cornerLink} ${m.backLink}`} onClick={closeResume}>
        ← Close
      </button>
      <a
        href={PROFILE.resumeUrl}
        download={resumeFileName}
        className={`${m.cornerLink} ${m.downloadLink}`}
        aria-label="Download resume"
        title="Download resume"
        onClick={(e) => e.stopPropagation()}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 20h14" />
        </svg>
      </a>
      <div className={m.panel} onClick={(e) => e.stopPropagation()}>
        <ResumeViewer pdfUrl={PROFILE.resumeUrl} compact />
      </div>
    </div>
  );
};

export default ResumeModal;