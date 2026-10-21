import Link from "next/link";
import { APP_STORE_URL, PLAY_STORE_URL, SUPPORT_EMAIL } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-hairline">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 text-sm text-muted">
        {/* Content links sit above the legal row so the two don't read as one list */}
        <nav
          aria-label="Reading"
          className="mb-6 flex flex-wrap gap-x-6 gap-y-2 border-b border-hairline pb-6"
        >
          <Link href="/learn-swedish-fast" className="text-ink hover:text-glow">
            How to learn Swedish fast
          </Link>
          <Link
            href="/swedish-language-statistics"
            className="text-ink hover:text-glow"
          >
            Swedish language statistics 2026
          </Link>
          <Link href="/citizenship-test" className="text-ink hover:text-glow">
            Swedish citizenship test quiz
          </Link>
          <Link
            href="/subway-noise-poll"
            className="text-ink hover:text-glow"
          >
            The subway noise poll
          </Link>
        </nav>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Tinywave AB</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-glow">
              {SUPPORT_EMAIL}
            </a>
            <Link href="/privacy" className="hover:text-glow">
              Privacy
            </Link>
            <a href={APP_STORE_URL} className="hover:text-glow">
              App Store
            </a>
            <a href={PLAY_STORE_URL} className="hover:text-glow">
              Google Play
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
