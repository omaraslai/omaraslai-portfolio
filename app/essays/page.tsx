import { getAllEssays } from '@/lib/markdown';
import EssaysBrowser from '@/components/EssaysBrowser';

export default function Essays() {
  const essays = getAllEssays();

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-5xl md:text-6xl font-light serif tracking-tight mb-6">
          Essays
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
          Technical writing on data science, machine learning, and technology
        </p>
      </div>

      <div className="max-w-4xl">
        {essays.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400">
            No essays yet. Check back soon!
          </p>
        ) : (
          <EssaysBrowser essays={essays} />
        )}
      </div>
    </div>
  );
}
