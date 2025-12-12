import { ImageResponse } from "next/og"

import { profile } from "@/data/profile"

export const runtime = "edge"

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#ffffff",
          padding: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "#0a0a0a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 26, height: 26, borderRadius: 999, background: "#ffffff" }} />
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#0a0a0a" }}>{profile.website}</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            border: "6px solid #0a0a0a",
            borderRadius: 28,
            padding: 48,
            boxShadow: "10px 10px 0px 0px rgba(0,0,0,1)",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.03em", color: "#0a0a0a" }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 16, fontSize: 28, fontWeight: 600, color: "#1a1a1a" }}>{profile.headline}</div>
          <div style={{ marginTop: 18, fontSize: 20, color: "#525252" }}>{profile.location}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}

