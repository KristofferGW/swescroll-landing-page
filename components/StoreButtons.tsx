"use client";

import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/config";
import { capture } from "./Analytics";

type Variant = "primary" | "secondary";

/**
 * The app's chunky button, rebuilt in CSS: a yellow face sitting on a darker
 * edge of itself, which sinks onto that edge under the finger (see
 * DuoButtonStyle in ../swescroll/App/DesignSystem.swift). Radius 16 like the
 * app, not a pill.
 */
const CLASS: Record<Variant, string> = {
  primary:
    "inline-block rounded-2xl bg-action px-8 py-4 text-lg font-bold text-ink-dark shadow-[0_5px_0_0_var(--color-action-edge)] transition duration-75 hover:brightness-105 active:translate-y-[4px] active:brightness-90 active:shadow-[0_1px_0_0_var(--color-action-edge)]",
  secondary:
    "inline-block rounded-2xl border border-hairline bg-raised px-6 py-3 font-semibold text-ink shadow-[0_3px_0_0_var(--color-raised-edge)] transition duration-75 hover:text-glow active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--color-raised-edge)]",
};

function StoreLink({
  href,
  event,
  variant,
  location,
  children,
}: {
  href: string;
  event: string;
  variant: Variant;
  location: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={CLASS[variant]}
      onClick={() => capture(event, { location })}
    >
      {children}
    </a>
  );
}

export default function AppStoreButton({
  variant = "primary",
  location,
  children,
}: {
  variant?: Variant;
  location: string;
  children: React.ReactNode;
}) {
  return (
    <StoreLink
      href={APP_STORE_URL}
      event="app_store_click"
      variant={variant}
      location={location}
    >
      {children}
    </StoreLink>
  );
}

export function PlayStoreButton({
  variant = "primary",
  location,
  children,
}: {
  variant?: Variant;
  location: string;
  children: React.ReactNode;
}) {
  return (
    <StoreLink
      href={PLAY_STORE_URL}
      event="play_store_click"
      variant={variant}
      location={location}
    >
      {children}
    </StoreLink>
  );
}

/**
 * Both stores side by side, for the article pages and desktop visitors —
 * anywhere the user agent doesn't tell us which one to lead with. A span
 * rather than a div because the articles place these inside a paragraph.
 */
export function StoreButtonPair({
  variant = "primary",
  location,
}: {
  variant?: Variant;
  location: string;
}) {
  return (
    <span className="flex flex-wrap items-center gap-4">
      <AppStoreButton variant={variant} location={location}>
        Download on the App&nbsp;Store
      </AppStoreButton>
      <PlayStoreButton variant={variant} location={location}>
        Get it on Google&nbsp;Play
      </PlayStoreButton>
    </span>
  );
}
