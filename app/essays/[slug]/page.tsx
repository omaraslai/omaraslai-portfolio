import { notFound } from 'next/navigation';
import { getAllEssays, getEssayBySlug, markdownToHtml } from '@/lib/markdown';
import CodeExecutor from '@/components/CodeExecutor';
import PlotlyChart from '@/components/PlotlyChart';

export async function generateStaticParams() {
  const essays = getAllEssays();
  return essays.map((essay) => ({
    slug: essay.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);

  if (!essay) {
    return {};
  }

  return {
    title: `${essay.title} - Omar Aslai`,
    description: essay.description,
  };
}

export default async function EssayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let essay;

  try {
    essay = getEssayBySlug(slug);
  } catch {
    notFound();
  }

  const contentHtml = await markdownToHtml(essay.content);

  return (
    <article className="max-w-3xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">{essay.title}</h1>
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

      <div
        className="prose dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    </article>
  );
}
