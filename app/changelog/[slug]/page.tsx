import { getChangelogBySlug, getAllChangelogs } from '@/lib/changelog';
import GiscusComments from '@/components/GiscusComments';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const changelogs = getAllChangelogs();
  return changelogs.map((changelog) => ({
    slug: changelog.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const changelog = getChangelogBySlug(slug);

  if (!changelog) {
    return { title: 'Not Found' };
  }

  return {
    title: `${changelog.title} — ShipLog`,
  };
}

export default async function ChangelogPage({ params }: PageProps) {
  const { slug } = await params;
  const changelog = getChangelogBySlug(slug);

  if (!changelog) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Back Link */}
        <Link
          href="/"
          className="text-sm text-[#666] hover:text-[#e5e5e5] transition-colors mb-8 inline-block"
        >
          ← Back to changelog
        </Link>

        {/* Header */}
        <header className="mb-8 pb-6 border-b border-[#333]">
          <span className="inline-block bg-[#1a1a1a] border border-[#333] px-3 py-1 rounded text-sm font-medium text-[#60a5fa] mb-3">
            {changelog.version}
          </span>
          <div className="text-sm text-[#666] mb-3">
            {new Date(changelog.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
          <h1 className="text-3xl font-semibold text-[#e5e5e5]">
            {changelog.title}
          </h1>
        </header>

        {/* Content */}
        <article
          className="prose prose-invert prose-zinc max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: changelog.content }}
        />

        {/* Comments */}
        <GiscusComments slug={slug} />
      </div>
    </div>
  );
}
