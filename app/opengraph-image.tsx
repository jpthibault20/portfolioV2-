import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Thibault Jeanpierre — Développeur système embarqué & Full-Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(900px 500px at 15% 0%, rgba(168, 120, 255, 0.35), transparent 60%), radial-gradient(700px 500px at 110% 10%, rgba(90, 180, 255, 0.3), transparent 55%)",
          color: "#ededed",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background:
                "linear-gradient(135deg, #b98bff 0%, #5ab4ff 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
              color: "#0a0a0a",
            }}
          >
            TJ
          </div>
          <div style={{ fontSize: 22, color: "#a5a5b2" }}>
            thibault-jeanpierre · portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 600, lineHeight: 1.05 }}>
            Thibault Jeanpierre
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 500,
              color: "#c9c9d4",
              maxWidth: 960,
              lineHeight: 1.2,
            }}
          >
            Développeur système embarqué & Full-Stack — du firmware C aux SaaS
            Next.js.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            alignItems: "center",
            fontSize: 22,
            color: "#a5a5b2",
          }}
        >
          <div>Next.js</div>
          <div>·</div>
          <div>TypeScript</div>
          <div>·</div>
          <div>React Native</div>
          <div>·</div>
          <div>Supabase</div>
          <div>·</div>
          <div>C / Embedded</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
