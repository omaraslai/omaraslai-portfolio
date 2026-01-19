import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';

const essaysDirectory = path.join(process.cwd(), 'essays');

export interface Essay {
  slug: string;
  title: string;
  date: string;
  description: string;
  readingTime: number;
  content: string;
}

export function getEssaySlugs() {
  if (!fs.existsSync(essaysDirectory)) {
    return [];
  }
  return fs.readdirSync(essaysDirectory)
    .filter(file => file.endsWith('.md'));
}

export function getEssayBySlug(slug: string): Essay {
  const realSlug = slug.replace(/\.md$/, '');
  const fullPath = path.join(essaysDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    title: data.title || '',
    date: data.date || '',
    description: data.description || '',
    readingTime: calculateReadingTime(content),
    content,
  };
}

export function getAllEssays(): Essay[] {
  const slugs = getEssaySlugs();
  const essays = slugs
    .map((slug) => getEssayBySlug(slug))
    .sort((a, b) => (a.date > b.date ? -1 : 1));
  return essays;
}

export async function markdownToHtml(markdown: string) {
  const result = await remark()
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkHtml, { sanitize: false })
    .use(rehypeKatex as any)
    .use(rehypeHighlight as any)
    .process(markdown);
  return result.toString();
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return minutes;
}
