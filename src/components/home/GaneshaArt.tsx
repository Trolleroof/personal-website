'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import s from './home.module.css';

const artworks = [
  {
    id: 'maha-ganapati',
    name: 'Mahāgaṇapati',
    width: 532,
    height: 570,
    description: 'The “Great Ganapati,” shown here with ten arms, a crescent moon on his crown, and his consort seated on his lap.',
  },
  {
    id: 'heramba-ganapati',
    name: 'Heramba Ganapati',
    width: 531,
    height: 631,
    description: 'A protective form of Ganesha with five elephant heads. He rides a lion and raises one hand in a gesture of reassurance.',
  },
];

export default function GaneshaArt() {
  const [active, setActive] = useState<{ id: string; pinned: boolean } | null>(null);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [isOpen]);

  return (
    <aside className={s.artwork} aria-label="Ganesha in Mysore art">
      {artworks.map((art) => {
        const expanded = active?.id === art.id;
        const panelId = `${art.id}-note`;
        return (
          <figure
            key={art.id}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') {
                setActive((current) => current?.id === art.id ? current : { id: art.id, pinned: false });
              }
            }}
            onPointerLeave={() => {
              setActive((current) => current?.id === art.id && !current.pinned ? null : current);
            }}
          >
            <button
              type="button"
              className={s.artworkButton}
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setActive((current) => current?.id === art.id && current.pinned ? null : { id: art.id, pinned: true })}
            >
              <span className={s.artworkFrame}>
                <Image src={`/mysore/${art.id}.webp`} alt="" width={art.width} height={art.height} sizes="(min-width: 1440px) 250px, 30vw" />
              </span>
              <span className={s.artworkCaption}>{art.name}</span>
            </button>
            <figcaption className={s.artworkNote} id={panelId} hidden={!expanded}>
              <strong>{art.name}</strong>
              <p>{art.description}</p>
            </figcaption>
          </figure>
        );
      })}
    </aside>
  );
}
