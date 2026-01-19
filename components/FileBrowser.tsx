'use client';

import { useState } from 'react';
import { Essay } from '@/lib/markdown';

interface FileBrowserProps {
  essays: Essay[];
  onEssaySelect: (essay: Essay) => void;
}

type SortOption = 'name' | 'date' | 'time';

const getFileIcon = (title: string): string => {
  const lower = title.toLowerCase();
  if (lower.includes('gradient') || lower.includes('optimization')) return '📈';
  if (lower.includes('transformer') || lower.includes('neural')) return '🧠';
  if (lower.includes('bias') || lower.includes('variance') || lower.includes('statistical')) return '📊';
  if (lower.includes('visualization') || lower.includes('plot')) return '📉';
  if (lower.includes('data')) return '💾';
  return '📝';
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export default function FileBrowser({ essays, onEssaySelect }: FileBrowserProps) {
  const [sortBy, setSortBy] = useState<SortOption>('date');

  const sortedEssays = [...essays].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.title.localeCompare(b.title);
      case 'date':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'time':
        return b.readingTime - a.readingTime;
      default:
        return 0;
    }
  });

  return (
    <div className="file-browser">
      <div className="directory-header">
        <div className="flex items-center gap-2">
          <span>~/essays</span>
          <span className="text-gray-600">({essays.length} files)</span>
        </div>
        <div className="sort-controls">
          <button
            onClick={() => setSortBy('name')}
            className={`sort-button ${sortBy === 'name' ? 'active' : ''}`}
          >
            Name
          </button>
          <button
            onClick={() => setSortBy('date')}
            className={`sort-button ${sortBy === 'date' ? 'active' : ''}`}
          >
            Modified
          </button>
          <button
            onClick={() => setSortBy('time')}
            className={`sort-button ${sortBy === 'time' ? 'active' : ''}`}
          >
            Size
          </button>
        </div>
      </div>

      <div>
        {sortedEssays.map((essay) => (
          <div
            key={essay.slug}
            onClick={() => onEssaySelect(essay)}
            className="file-item"
          >
            <div className="flex items-center flex-1 min-w-0">
              <span className="file-icon">{getFileIcon(essay.title)}</span>
              <div className="flex-1 min-w-0">
                <div className="file-name truncate">{essay.title}.md</div>
                <div className="file-meta mt-1">{essay.description}</div>
              </div>
            </div>
            <div className="file-meta ml-4 flex flex-col items-end gap-1">
              <span>{formatDate(essay.date)}</span>
              <span className="text-gray-600">{essay.readingTime} min read</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
