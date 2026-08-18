import { ImageResponse } from "next/og";
import { lockedAppFor } from "@/lib/sources";

export const alt =
  "Swescroll — Lock your apps. Learn Swedish. Earn your scroll.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage({
  params,
}: {
  params: Promise<{ source: string }>;
}) {
  const { source } = await params;
  const lockedApp = lockedAppFor(source);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #030A1A 0%, #051233 100%)",
          color: "#F4F6FB",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#FFCC00",
          }}
        >
          Lock your apps. Learn Swedish. Earn your scroll.
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 1.05,
          }}
        >
          {`${lockedApp} is locked.`}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 40,
            color: "#9AA7C7",
            maxWidth: 900,
          }}
        >
          You were going to scroll anyway. Now it pays in Swedish.
        </div>
        <div
          style={{
            marginTop: 56,
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#FFCC00",
              color: "#030A1A",
              borderRadius: 999,
              padding: "18px 40px",
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            Swescroll
          </div>
          <div style={{ fontSize: 30, color: "#9AA7C7" }}>
            8,400+ words · A1 to C2 · iPhone
          </div>
        </div>
      </div>
    ),
    size,
  );
}
