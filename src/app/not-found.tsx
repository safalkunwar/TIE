import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="grid min-h-svh place-items-center bg-gradient-to-br from-sky-100 to-white p-6 text-center">
      <div className="max-w-lg">
        <Link href="/" className="font-display text-lg font-bold text-ocean">TIE Nepal</Link>
        <p className="mb-3 mt-10 text-xs font-bold tracking-widest text-ocean">404</p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-ocean-deep">We couldn’t find that page.</h1>
        <p className="mt-4 leading-relaxed text-slate-600">The link may have changed. Explore our latest study guides or go back to the homepage.</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
          <Link href="/#destinations" className="btn-primary">Study destinations <ArrowRight size={16} /></Link>
          <Link href="/" className="font-bold text-ocean">Home</Link>
        </div>
      </div>
    </main>
  );
}
