import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview shown when the site link is shared (LinkedIn, X, WhatsApp, Slack).
export default function OpengraphImage() {
  const [first, second] = site.heroTitle.replace(/_/g, "").split("\n");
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
          background: "#141414",
          color: "#f6f4ef",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              background: "#f6f4ef",
              color: "#141414",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            RM
          </div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.1, letterSpacing: -2 }}>
          <span>{first}</span>
          <span style={{ color: "#e4572e" }}>{second}</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a8a6a0" }}>
          {site.role} · {site.location}
        </div>
      </div>
    ),
    size,
  );
}
