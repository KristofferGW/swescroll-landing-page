import { APP_STORE_URL, SUPPORT_EMAIL } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-navy-700">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Tinywave AB</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-accent">
            {SUPPORT_EMAIL}
          </a>
          <a href="/privacy" className="hover:text-accent">
            Privacy
          </a>
          <a href={APP_STORE_URL} className="hover:text-accent">
            App Store
          </a>
        </nav>
      </div>
    </footer>
  );
}
