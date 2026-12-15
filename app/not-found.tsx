import Link from 'next/link';
import { LogoMark } from '../components/Logo';

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-ink px-5 pb-20 pt-40 text-center text-white">
      <div>
        <LogoMark className="mx-auto h-20" tone="light" />
        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Error 404</p>
        <h1 className="mt-3 text-5xl font-medium tracking-tight">This page took a wrong turn.</h1>
        <Link href="/" className="btn btn-gold mt-10">Back to home</Link>
      </div>
    </main>
  );
}
