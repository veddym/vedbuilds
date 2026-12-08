import { ImageResponse } from "next/og";

// Home-screen icon for iPhones/iPads (they don't accept SVG icons)
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 20%, #2a1656 0%, #07040f 90%)",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 24 24">
          <path d="M12 2c.4 4.6 2.4 7.6 8 10-5.6 2.4-7.6 5.4-8 10-.4-4.6-2.4-7.6-8-10 5.6-2.4 7.6-5.4 8-10z" fill="#ddd3ff" />
        </svg>
      </div>
    ),
    size,
  );
}
