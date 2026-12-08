import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-emerald/10 bg-sand/80 backdrop-blur-lg">
      <div className="container-page flex items-center justify-between py-3.5">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-serif text-base font-extrabold tracking-tight text-emerald sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M12 3 2 11.5h3V20h5.5v-5.5h3V20H19v-8.5h3L12 3Z" />
            </svg>
          </span>
          {SITE_NAME}
        </Link>
        <Link href="/signup" className="btn-primary">
          Join the community
        </Link>
      </div>
    </header>
  );
}
