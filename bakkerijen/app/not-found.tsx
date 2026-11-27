import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Pagina niet gevonden", robots: { index: false, follow: true }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-5 py-20 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-ink/50">404</p>
        <h1 className="mt-2 font-display text-4xl">Deze pagina bestaat niet (meer)</h1>
        <p className="mt-4 text-lg text-ink/70">Misschien werd ze verplaatst. Op de homepage vindt u alles terug.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-7 py-3 font-bold text-white transition hover:opacity-80">
          Naar de homepage
        </Link>
      </div>
    </main>
  );
}
