'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Project } from '@/lib/data';
import {
  findProjectBySlug,
  parseProjectDetailHash,
  projectDetailHash,
  projectSlug,
} from '@/lib/project-slugs';
import s from '@/app/projects/projects.module.css';
import ProjectDetailModal from '@/components/ProjectDetailModal';

type ProjectListProps = {
  projects: Project[];
  showViewAllLink?: boolean;
};

export default function ProjectList({
  projects,
  showViewAllLink = false,
}: ProjectListProps) {
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const modalOpenerRef = useRef<HTMLElement | null>(null);

  const openProject = useCallback((project: Project, opener: HTMLElement | null) => {
    if (!project.detail) return;
    modalOpenerRef.current = opener;
    setModalProject(project);

    const hash = projectDetailHash(projectSlug(project.name));
    if (window.location.hash !== hash) {
      window.history.pushState({ projectModal: projectSlug(project.name) }, '', hash);
    }
  }, []);

  const closeProject = useCallback(() => {
    setModalProject(null);
    requestAnimationFrame(() => {
      modalOpenerRef.current?.focus();
      modalOpenerRef.current = null;
    });

    if (parseProjectDetailHash(window.location.hash)) {
      const base = window.location.pathname === '/projects' ? '/projects' : '/';
      window.history.replaceState(null, '', `${base}#projects`);
    }
  }, []);

  useEffect(() => {
    const syncModalFromHash = () => {
      const slug = parseProjectDetailHash(window.location.hash);
      setModalProject(slug ? findProjectBySlug(slug) ?? null : null);
    };
    const frame = requestAnimationFrame(syncModalFromHash);
    window.addEventListener('hashchange', syncModalFromHash);
    window.addEventListener('popstate', syncModalFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', syncModalFromHash);
      window.removeEventListener('popstate', syncModalFromHash);
    };
  }, []);

  return (
    <>
      {projects.map((project) => (
        <button
          type="button"
          className={s.row}
          key={project.name}
          aria-haspopup="dialog"
          onClick={(event) => openProject(project, event.currentTarget)}
        >
          <span>{project.name}</span>
          <span>{project.summary}</span>
          <span aria-hidden="true">+</span>
        </button>
      ))}
      {showViewAllLink ? (
        <div className="project-view-all">
          <Link href="/projects" className="project-view-all-btn">
            View all projects
          </Link>
        </div>
      ) : null}
      <ProjectDetailModal project={modalProject} onClose={closeProject} />
    </>
  );
}
