import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Ảnh xem trước khi chia sẻ link lên mạng xã hội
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
          padding: 80,
          background: "#0b1120",
          color: "#e6edf6",
        }}
      >
        <div style={{ fontSize: 28, color: "#2dd4bf", marginBottom: 24 }}>{"$ whoami"}</div>
        <div style={{ fontSize: 72, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 36, color: "#2dd4bf", marginTop: 16 }}>{siteConfig.role}</div>
      </div>
    ),
    size,
  );
}
