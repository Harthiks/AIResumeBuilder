import Link from "next/link";

export default function ProofPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="font-heading mb-6 text-2xl font-semibold tracking-wide text-ink">
        Proof
      </h1>
      <p className="mb-6 text-muted">
        Placeholder for artifacts and submission proof. No scoring or export yet.
      </p>
      <Link
        href="/builder"
        className="text-sm font-medium text-accent hover:opacity-80"
      >
        ← Back to Builder
      </Link>
    </main>
  );
}
