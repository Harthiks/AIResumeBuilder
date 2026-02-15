"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MAIN_PATHS = ["/", "/builder", "/preview", "/proof"] as const;

export default function AppNav() {
  const pathname = usePathname();
  const isMainApp = pathname === "/" || pathname?.startsWith("/builder") || pathname?.startsWith("/preview") || pathname === "/proof";
  if (!isMainApp) return null;

  return (
    <header className="no-print sticky top-0 z-50 border-b border-muted bg-bg">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-heading text-lg font-semibold tracking-wide text-ink">
          AI Resume Builder
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/builder"
            className={`text-sm font-medium ${pathname === "/builder" ? "text-accent" : "text-muted hover:text-ink"}`}
          >
            Builder
          </Link>
          <Link
            href="/preview"
            className={`text-sm font-medium ${pathname === "/preview" ? "text-accent" : "text-muted hover:text-ink"}`}
          >
            Preview
          </Link>
          <Link
            href="/proof"
            className={`text-sm font-medium ${pathname === "/proof" ? "text-accent" : "text-muted hover:text-ink"}`}
          >
            Proof
          </Link>
        </div>
      </nav>
    </header>
  );
}
