import { getAllChangelogs } from '@/lib/changelog';
import Link from 'next/link';

export default function Home() {
  const changelogs = getAllChangelogs();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <header className="mb-12 pb-6 border-b border-[#333]">
          <div className="text-sm text-[#888] uppercase tracking-wider mb-2">
            MyApp
          </div>
          <h1 className="text-3xl font-semibold text-[#e5e5e5]">Changelog</h1>
        </header>

        {/* Changelog List */}
        <div className="space-y-8">
          {changelogs.length === 0 ? (
            <div className="text-center py-20 text-[#666]">
              No changelogs yet.
            </div>
          ) : (
            changelogs.map((changelog) => (
              <article
                key={changelog.slug}
                className="group border-b border-[#222] pb-8 last:border-b-0"
              >
                {/* Version Badge */}
                <span className="inline-block bg-[#1a1a1a] border border-[#333] px-3 py-1 rounded text-sm font-medium text-[#60a5fa] mb-3">
                  {changelog.version}
                </span>

                {/* Date */}
                <div className="text-sm text-[#666] mb-4">
                  {new Date(changelog.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>

                {/* Title */}
                <h2 className="text-xl font-medium text-[#e5e5e5] mb-4">
                  <Link
                    href={`/changelog/${changelog.slug}`}
                    className="hover:text-[#60a5fa] transition-colors"
                  >
                    {changelog.title}
                  </Link>
                </h2>

                {/* Excerpt */}
                <p className="text-[#a3a3a3] leading-relaxed mb-4">
                  {changelog.excerpt}
                </p>

                {/* Read More */}
                <Link
                  href={`/changelog/${changelog.slug}`}
                  className="text-sm text-[#60a5fa] hover:underline"
                >
                  Read more →
                </Link>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
