'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PROFILE, getFeaturedProjects } from '@/lib/data';
import ProjectList from '@/components/ProjectList';
import { useResumeModal } from '@/context/ResumeModalContext';
import s from './home.module.css';

type Post = { slug: string; title: string; date: string };

const UCSD = '/org-logos/ucsd-triton-logo.png';
const EXPERIENCE: {
  logo: string;
  logoW: number;
  logoH: number;
  logoFit?: 'cover' | 'tight';
  dates: string;
  org: string;
  role: string;
  line: string;
}[] = [
  { logo: '/org-logos/truss.png', logoW: 128, logoH: 128, dates: 'Nov 2026 – now', org: 'Truss', role: 'Researcher', line: 'Frontier model evals (SoldierPhysio)' },
  { logo: '/org-logos/arclab.jpg', logoW: 200, logoH: 200, logoFit: 'cover', dates: 'Oct 2026 – now', org: 'ARClab', role: 'Research Assistant (Prof. Yip)', line: 'Success-guided resets for humanoid RL' },
  { logo: '/org-logos/verne.png', logoW: 800, logoH: 800, logoFit: 'tight', dates: 'Jun – Jul 2026', org: 'Verne Robotics', role: 'Robot Operations Engineer (YC S25)', line: 'Robot teleoperation and data quality' },
  { logo: UCSD, logoW: 4096, logoH: 4096, dates: 'Mar – Sep 2026', org: 'RL for Circuit Invention', role: 'Research Assistant (Prof. Gudem)', line: 'LLM circuit design and simulation' },
  { logo: UCSD, logoW: 4096, logoH: 4096, dates: 'Sep 2025 – Sep 2026', org: 'Lab for Emerging Intelligence', role: 'Undergraduate Researcher (Prof. Paturi)', line: 'Desktop agent for meeting follow-ups' },
];

export default function HomeView({ posts }: { posts: Post[] }) {
  const { openResume } = useResumeModal();
  const email = PROFILE.contact.find((c) => c.icon === 'email')?.copyText;
  const gh = PROFILE.contact.find((c) => c.icon === 'github')?.href;
  const li = PROFILE.contact.find((c) => c.icon === 'linkedin')?.href;

  return (
    <div className={s.page} data-theme="nocturne">
      <main className={s.main}>
        <header className={s.header}>
          <h1>Nikhil Prabhu</h1>
          <p>I study robot learning and how to evaluate language models.</p>
          <p>
            At ARClab, I work on reinforcement learning for humanoids. At Truss, I test how
            models make decisions under pressure, including <Link href="/blog/soldierphysio-bench">when
            to stop training in extreme heat</Link>.
          </p>
          <nav aria-label="Contact and resume">
            {email && <a href={`mailto:${email}`}>Email</a>}
            <button type="button" onClick={openResume}>Resume</button>
            {gh && <a href={gh}>GitHub</a>}
            {li && <a href={li}>LinkedIn</a>}
          </nav>
        </header>

        <section id="projects">
          <div className={s.sectionHead}>
            <h2>Projects</h2>
            <Link href="/projects">All projects →</Link>
          </div>
          <ProjectList projects={getFeaturedProjects()} />
        </section>

        <section id="writing">
          <div className={s.sectionHead}>
            <h2>Writing</h2>
            <Link href="/blog">All writing →</Link>
          </div>
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className={s.post}>
              <span>{p.title}</span>
              <span className={s.dates}>{p.date}</span>
            </Link>
          ))}
        </section>

        <section id="experience">
          <h2>Experience</h2>
          {EXPERIENCE.map((e) => (
            <div key={e.org} className={s.exp}>
                <div className={s.expHead}>
                  <span
                    className={
                      e.logoFit === 'cover'
                        ? `${s.logoFrame} ${s.logoFramePhoto}`
                        : e.logoFit === 'tight'
                          ? `${s.logoFrame} ${s.logoFrameTight}`
                          : s.logoFrame
                    }
                  >
                    <Image
                      src={e.logo}
                      alt=""
                      width={e.logoW}
                      height={e.logoH}
                      className={e.logoFit === 'cover' ? `${s.logo} ${s.logoPhoto}` : s.logo}
                    />
                  </span>
                  <span className={s.org}>{e.org}</span>
                </div>
                <div className={s.expSummary}>
                  <span className={s.role}>{e.role}</span>
                  <span className={s.expLine}>{e.line}</span>
                </div>
                <span className={s.dates}>{e.dates}</span>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
