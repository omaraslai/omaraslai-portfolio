'use client';

import { useEffect } from 'react';
import { Essay } from '@/lib/markdown';

interface EssayViewerProps {
  essay: Essay | null;
  contentHtml: string;
  onClose: () => void;
}

export default function EssayViewer({ essay, contentHtml, onClose }: EssayViewerProps) {
  useEffect(() => {
    if (essay) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [essay, onClose]);

  if (!essay) return null;

  return (
    <div className={`essay-viewer ${essay ? 'open' : ''}`}>
      <button
        onClick={onClose}
        className="close-button"
        aria-label="Close essay"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-gray-700 dark:text-gray-300"
        >
          <path
            d="M15 5L5 15M5 5L15 15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="essay-content">
        <header className="mb-16">
          <h1 className="text-5xl md:text-6xl font-light serif tracking-tight mb-6">
            {essay.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <time dateTime={essay.date}>
              {new Date(essay.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span className="reading-time">{essay.readingTime} min read</span>
          </div>
        </header>

        <article
          className="prose dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>
    </div>
  );
}
