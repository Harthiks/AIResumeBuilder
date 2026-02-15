"use client";

import Link from "next/link";

export default function ProofFooter() {
  return (
    <footer className="border-t border-muted bg-bg px-4 py-2">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>KodNest Premium Build System — Project 3</span>
        <Link href="/rb/proof" className="text-accent hover:opacity-80">
          Proof & submission →
        </Link>
      </div>
    </footer>
  );
}
