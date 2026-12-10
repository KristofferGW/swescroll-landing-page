"use client";

import ErrorScreen from "@/components/ErrorScreen";
import "./globals.css";

// Replaces the root layout when the layout itself throws, so it brings its
// own document and styles.
export default function GlobalError(props: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <title>Something went wrong — Swescroll</title>
        <ErrorScreen {...props} />
      </body>
    </html>
  );
}
