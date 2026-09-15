import { ImageResponse } from "next/og";

export const alt = "9 Ways to Learn Swedish Fast (Without Moving to Sweden)";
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
          Learn Swedish fast
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 1.08,
          }}
        >
          9 Ways to Learn Swedish Fast
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 38,
            color: "#9AA7C7",
            maxWidth: 950,
          }}
        >
          Real speaking ability in about 90 minutes a day — no move to
          Stockholm needed.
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
