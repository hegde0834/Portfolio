import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Terminal } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary px-4">
      <Helmet>
        <title>404 — Page Not Found | Akshay Hegde</title>
      </Helmet>

      <div className="glass-card max-w-md w-full rounded-3xl p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-primary/15 text-accent-secondary">
          <Terminal className="h-7 w-7" />
        </div>
        <p className="font-mono text-sm font-semibold text-accent-secondary">ERROR 404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-text-primary">Page Not Found</h1>
        <p className="mt-3 text-sm text-text-secondary">
          The route you requested doesn&apos;t exist. Let&apos;s get you back to the portfolio.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
