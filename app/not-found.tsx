import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-semibold text-[#e5e5e5] mb-4">404</h1>
      <p className="text-[#a3a3a3] mb-8">This changelog entry doesn&apos;t exist.</p>
      <Link
        href="/"
        className="text-[#60a5fa] hover:underline"
      >
        ← Back to changelog
      </Link>
    </div>
  );
}
