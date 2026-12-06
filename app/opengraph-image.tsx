import { ImageResponse } from "next/og";

export const alt = "Taqiyuddin Dzaky — Software Developer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          color: "#0A0A0A",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "1px solid #E5E5E5",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <svg
              width="44"
              height="44"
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
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: "#0A0A0A",
                }}
              >
                Taqiyuddin Dzaky
              </span>
              <span
                style={{
                  fontSize: "15px",
                  color: "#737373",
                }}
              >
                @Takiza136 · Software Developer
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              border: "1.5px solid #171717",
              fontSize: "15px",
              fontWeight: 500,
              color: "#171717",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#171717",
              }}
            />
            <span>Available for opportunities</span>
          </div>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "58px",
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#0A0A0A",
            }}
          >
            I build clean web apps, AI developer tools, and applied ML systems.
          </div>
          <div
            style={{
              fontSize: "22px",
              lineHeight: 1.5,
              color: "#525252",
            }}
          >
            Final-year Information Systems student at Universitas Riau ·
            Government Support Intern at PT Telkom Indonesia
          </div>
        </div>

        {/* Footer strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E5E5",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
            }}
          >
            {["Next.js", "TypeScript", "React", "Laravel", "PyTorch"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "9999px",
                    border: "1px solid #D4D4D4",
                    fontSize: "15px",
                    color: "#262626",
                  }}
                >
                  {tag}
                </div>
              ),
            )}
          </div>
          <div
            style={{
              fontSize: "16px",
              color: "#737373",
            }}
          >
            web-portofolio-indol.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
