import { ImageResponse } from "next/og";

// Vertical 1000x1500 pin images for the "Learn Swedish Fast" article,
// generated at build time so Pinterest gets real PNGs at stable URLs.

export const PIN_SIZE = { width: 1000, height: 1500 };

const colors = {
  bg: "linear-gradient(160deg, #030A1A 0%, #0A1C46 55%, #051233 100%)",
  ink: "#F4F6FB",
  muted: "#9AA7C7",
  accent: "#FFCC00",
  card: "#0A1C46",
  border: "#12275A",
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 64px",
        background: colors.bg,
        color: colors.ink,
        fontFamily: "sans-serif",
      }}
    >
      {children}
    </div>
  );
}

function Brand() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div
        style={{
          display: "flex",
          background: colors.accent,
          color: "#030A1A",
          borderRadius: 999,
          padding: "14px 32px",
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        Swescroll
      </div>
      <div style={{ display: "flex", fontSize: 28, color: colors.muted }}>
        swescroll.com
      </div>
    </div>
  );
}

export function heroPin() {
  // Unlike the other pins this one skips Frame's space-between: the number
  // and headline sit in one optically centered block so the composition
  // holds up as a small Pinterest thumbnail.
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "64px",
          background: colors.bg,
          color: colors.ink,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: colors.accent,
            }}
          >
            Learn Swedish fast
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 8,
              fontSize: 340,
              fontWeight: 800,
              lineHeight: 0.95,
              color: colors.accent,
            }}
          >
            9
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 8,
              fontSize: 124,
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            Ways to Learn Swedish Fast
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              fontSize: 48,
              color: colors.muted,
              lineHeight: 1.3,
            }}
          >
            Without moving to Sweden — about 90 minutes a day.
          </div>
        </div>
        <Brand />
      </div>
    ),
    PIN_SIZE,
  );
}

function V2Row({
  swedish,
  note,
  wrong,
}: {
  swedish: string;
  note: string;
  wrong?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: colors.card,
        border: `3px solid ${wrong ? "#B3405A" : colors.border}`,
        borderRadius: 28,
        padding: "34px 40px",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 52,
          fontWeight: 800,
          color: wrong ? "#E58BA0" : colors.ink,
          textDecoration: wrong ? "line-through" : "none",
        }}
      >
        {swedish}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginTop: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            background: wrong ? "#B3405A" : colors.accent,
            color: wrong ? "#F4F6FB" : "#030A1A",
            borderRadius: 999,
            padding: "4px 18px",
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          {wrong ? "FEL" : "RÄTT"}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: wrong ? "#E58BA0" : colors.muted,
          }}
        >
          {note}
        </div>
      </div>
    </div>
  );
}

export function v2Pin() {
  return new ImageResponse(
    (
      <Frame>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: colors.accent,
            }}
          >
            Swedish word order
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            The V2 rule in one picture
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <V2Row
            swedish="Jag äter frukost idag."
            note="Subject first — the verb is second."
          />
          <V2Row
            swedish="Idag äter jag frukost."
            note="Time first — the verb is still second."
          />
          <V2Row
            swedish="Idag jag äter frukost."
            note="The English habit — verb third."
            wrong
          />
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 700,
              color: colors.ink,
              lineHeight: 1.35,
            }}
          >
            Whatever comes first, the verb comes second. Always.
          </div>
        </div>
        <Brand />
      </Frame>
    ),
    PIN_SIZE,
  );
}

function ScheduleBlock({
  time,
  title,
  items,
}: {
  time: string;
  title: string;
  items: string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: colors.card,
        border: `3px solid ${colors.border}`,
        borderRadius: 28,
        padding: "34px 40px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            display: "flex",
            background: colors.accent,
            color: "#030A1A",
            borderRadius: 999,
            padding: "8px 24px",
            fontSize: 30,
            fontWeight: 800,
          }}
        >
          {time}
        </div>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>
          {title}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 18,
          gap: 8,
        }}
      >
        {items.map((item) => (
          <div
            key={item}
            style={{ display: "flex", fontSize: 33, color: colors.muted }}
          >
            {`• ${item}`}
          </div>
        ))}
      </div>
    </div>
  );
}

export function schedulePin() {
  return new ImageResponse(
    (
      <Frame>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: colors.accent,
            }}
          >
            The daily plan
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            Swedish in 90 minutes a day
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <ScheduleBlock
            time="30 min"
            title="Morning"
            items={[
              "20 min vocabulary from the 1,000-word core",
              "10 min shadowing Klartext",
            ]}
          />
          <ScheduleBlock
            time="30 min"
            title="Dead time"
            items={[
              "Flashcards on your phone instead of scrolling",
              "Queues, commutes, coffee breaks",
            ]}
          />
          <ScheduleBlock
            time="30 min"
            title="Evening"
            items={[
              "SVT Play with Swedish subtitles",
              "One output task: speak or write",
            ]}
          />
        </div>
        <Brand />
      </Frame>
    ),
    PIN_SIZE,
  );
}

export function checklistPin() {
  const days = [
    "Day 1 — Set up flashcards, learn your first 25 words",
    "Day 2 — Add articles to every noun: en bil, ett hus",
    "Day 3 — Listen to one Klartext episode, twice",
    "Day 4 — Write 5 sentences with the V2 rule",
    "Day 5 — Switch one show to Swedish subtitles",
    "Day 6 — Learn 5 sentence frames by heart",
    "Day 7 — Book your first speaking session",
  ];
  return new ImageResponse(
    (
      <Frame>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: colors.accent,
            }}
          >
            Start today
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            Your first week of Swedish
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {days.map((day) => (
            <div
              key={day}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                background: colors.card,
                border: `3px solid ${colors.border}`,
                borderRadius: 22,
                padding: "22px 30px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 18,
                  height: 18,
                  flexShrink: 0,
                  borderRadius: 999,
                  background: colors.accent,
                }}
              />
              <div
                style={{
                  display: "flex",
                  fontSize: 31,
                  fontWeight: 600,
                  color: colors.ink,
                }}
              >
                {day}
              </div>
            </div>
          ))}
        </div>
        <Brand />
      </Frame>
    ),
    PIN_SIZE,
  );
}
