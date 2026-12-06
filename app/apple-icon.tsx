import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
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
          backgroundColor: "#FFFFFF",
          borderRadius: "42px",
        }}
      >
        <svg
          width="138"
          height="138"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.5 5.8 C5.3 13 5.4 20 5.6 27.2"
            stroke="#0A0A0A"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path
            d="M5.5 6.4 C12.5 5.8 19.5 5.7 26.2 6.2 C26.4 13.2 26.3 20.2 26.1 27.2"
            stroke="#0A0A0A"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.6 25.4 C12.5 25.8 19.5 25.7 26.1 25.3"
            stroke="#0A0A0A"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path
            d="M10.4 11.8 C14 11.4 18 11.4 21.6 11.7"
            stroke="#0A0A0A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M16 11.6 C15.9 15.2 15.9 18.8 16 21.8"
            stroke="#0A0A0A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
