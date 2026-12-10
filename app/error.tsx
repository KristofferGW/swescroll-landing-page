"use client";

import ErrorScreen from "@/components/ErrorScreen";

export default function Error(props: { error: unknown; retry: () => void }) {
  return <ErrorScreen {...props} />;
}
