import { ImageResponse } from "next/og"

export const alt = "Vectorize: developer-first AI gateway"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -3 }}>Vectorize</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#a1a1aa" }}>
          Developer-first AI gateway
        </div>
        <div style={{ fontSize: 30, marginTop: 64, color: "#71717a" }}>www.vectorize.in</div>
      </div>
    ),
    size,
  )
}
