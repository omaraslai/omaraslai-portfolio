'use client';

import { useState } from 'react';
import FileBrowser from './FileBrowser';
import EssayViewer from './EssayViewer';
import { Essay } from '@/lib/markdown';

interface EssaysBrowserProps {
  essays: Essay[];
}

export default function EssaysBrowser({ essays }: EssaysBrowserProps) {
  const [selectedEssay, setSelectedEssay] = useState<Essay | null>(null);
  const [essayHtml, setEssayHtml] = useState<string>('');

  const handleEssaySelect = async (essay: Essay) => {
    // Fetch the rendered HTML from an API route
    const response = await fetch(`/api/essays/${essay.slug}`);
    const data = await response.json();
    setEssayHtml(data.html);
    setSelectedEssay(essay);
  };

  const handleClose = () => {
    setSelectedEssay(null);
    setEssayHtml('');
  };

  return (
    <>
      <FileBrowser essays={essays} onEssaySelect={handleEssaySelect} />
      <EssayViewer
        essay={selectedEssay}
        contentHtml={essayHtml}
        onClose={handleClose}
      />
    </>
  );
}
