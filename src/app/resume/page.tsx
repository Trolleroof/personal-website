import type { Metadata } from 'next';
import Link from 'next/link';
import ResumeViewer from '@/components/resume/ResumeViewer';
import { PROFILE } from '@/lib/data';
import s from './resume-page.module.css';

const resumeFileName = `${PROFILE.name.replace(/\s+/g, '-')}-Resume.pdf`;

export const metadata: Metadata = {
  title: 'Resume',
  alternates: { canonical: '/resume' },
  robots: { index: false, follow: true },
};

export default function ResumePage() {
  return (
    <div className={s.page}>
      <Link href="/" className={`${s.cornerLink} ${s.backLink}`}>
        ← Back
      </Link>
      <a
        href={PROFILE.resumeUrl}
        download={resumeFileName}
        className={`${s.cornerLink} ${s.downloadLink}`}
        aria-label="Download resume"
        title="Download resume"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 20h14" />
        </svg>
      </a>
      <ResumeViewer pdfUrl={PROFILE.resumeUrl} />
    </div>
  );
}