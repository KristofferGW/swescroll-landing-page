"use client";

import { useEffect } from "react";

/** Shared by the route-level and root-level error boundaries. */
export default function ErrorScreen({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <h1 className="font-display text-4xl font-bold md:text-5xl">
        Something went wrong.
      </h1>
      <p className="mt-4 text-lg text-muted">
        It&apos;s on our end. Trying again usually sorts it out.
      </p>
      <p className="mt-8">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-2xl bg-action px-8 py-4 text-lg font-bold text-ink-dark shadow-[0_5px_0_0_var(--color-action-edge)] transition duration-75 hover:brightness-105 active:translate-y-[4px] active:brightness-90 active:shadow-[0_1px_0_0_var(--color-action-edge)]"
        >
          Try again
        </button>
      </p>
    </main>
  );
}
