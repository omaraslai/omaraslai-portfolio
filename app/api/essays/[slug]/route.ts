import { NextResponse } from 'next/server';
import { getEssayBySlug, markdownToHtml } from '@/lib/markdown';

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;

  try {
    const essay = getEssayBySlug(slug);
    const html = await markdownToHtml(essay.content);

    return NextResponse.json({ html });
  } catch (error) {
    return NextResponse.json({ error: 'Essay not found' }, { status: 404 });
  }
}
