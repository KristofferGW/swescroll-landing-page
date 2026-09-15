import { ImageResponse } from "next/og";

export const alt =
  "Swedish Language Statistics 2026 — verified figures from primary sources";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          Updated for 2026
        </div>
        <div
          style={{
            marginTop: 36,
            display: "flex",
            flexDirection: "column",
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.08,
          }}
        >
          <div>Swedish Language</div>
          <div>Statistics 2026</div>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 38,
            color: "#9AA7C7",
            maxWidth: 980,
          }}
        >
          50+ figures on speakers, learners, SFI, immigration and English in
          Sweden — every one traced to its primary source.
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
          <div style={{ fontSize: 30, color: "#9AA7C7" }}>swescroll.com</div>
        </div>
      </div>
    ),
    size,
  );
}
