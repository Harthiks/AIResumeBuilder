import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h1 className="font-heading mb-6 text-3xl font-semibold tracking-wide text-ink sm:text-4xl">
        Build a Resume That Gets Read.
      </h1>
      <p className="mb-10 text-muted">
        Create a clear, ATS-friendly resume with premium typography and structure.
      </p>
      <Link
        href="/builder"
        className="inline-block rounded bg-accent px-6 py-3 text-sm font-medium text-bg hover:opacity-90"
      >
        Start Building
      </Link>
    </main>
  );
}
