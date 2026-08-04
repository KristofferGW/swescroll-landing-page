"use client";

import { APP_STORE_URL } from "@/lib/config";
import { capture } from "./Analytics";

export default function AppStoreButton({
  variant = "primary",
  location,
  children,
}: {
  variant?: "primary" | "secondary";
  location: string;
  children: React.ReactNode;
}) {
  const className =
    variant === "primary"
      ? "inline-block rounded-full bg-accent px-8 py-4 font-display text-lg font-extrabold text-navy-950 shadow-lg shadow-accent/20 transition hover:brightness-105 active:scale-[0.98]"
      : "inline-block rounded-full border border-muted/40 px-6 py-3 font-semibold text-ink transition hover:border-accent hover:text-accent";

  return (
    <a
      href={APP_STORE_URL}
      className={className}
      onClick={() => capture("app_store_click", { location })}
    >
      {children}
    </a>
  );
}
