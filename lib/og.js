import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Branded 1200x630 share image used for Open Graph and Twitter cards. */
export function ogImage({ eyebrow = "PAY PER SHOWN APPOINTMENT", title }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: "70px 80px", background: "linear-gradient(135deg, #12161D 0%, #0D1015 60%, #1A1A14 100%)", color: "#F4F1EA",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#C6A667" }}>{eyebrow}</div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 58 : 68, fontWeight: 800, lineHeight: 1.1, maxWidth: 1040 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 28 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 13, border: "2px solid #C6A667", alignItems: "center", justifyContent: "center", color: "#E6CE9E", fontSize: 26, fontWeight: 800, marginRight: 18 }}>IA</div>
            <span>InstantAppointment</span><span style={{ color: "#C6A667", marginLeft: 6 }}>AI</span>
          </div>
          <div style={{ display: "flex", color: "#A8A397", fontSize: 24 }}>instantappointment-ai.com</div>
        </div>
      </div>
    ),
    ogSize
  );
}
