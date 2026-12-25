import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_CONTENT_TYPE = "image/png";

type FontWeight = 400 | 500 | 600 | 700;

type LoadedFont = {
  name: string;
  data: Buffer;
  style: "normal";
  weight: FontWeight;
};

let cachedFonts: Promise<LoadedFont[]> | null = null;

function loadOgFonts(): Promise<LoadedFont[]> {
  if (!cachedFonts) {
    const dir = join(process.cwd(), "src/assets/fonts");
    cachedFonts = Promise.all([
      readFile(join(dir, "Sora-Regular.ttf")),
      readFile(join(dir, "Sora-Medium.ttf")),
      readFile(join(dir, "Sora-SemiBold.ttf")),
      readFile(join(dir, "GeistMono-Medium.ttf")),
      readFile(join(dir, "Lora-Regular.ttf")),
      readFile(join(dir, "Lora-Bold.ttf")),
    ]).then(
      ([
        soraRegular,
        soraMedium,
        soraSemiBold,
        geistMonoMedium,
        loraRegular,
        loraBold,
      ]) => [
        {
          name: "Sora",
          data: soraRegular,
          style: "normal",
          weight: 400,
        },
        {
          name: "Sora",
          data: soraMedium,
          style: "normal",
          weight: 500,
        },
        {
          name: "Sora",
          data: soraSemiBold,
          style: "normal",
          weight: 600,
        },
        {
          name: "Geist Mono",
          data: geistMonoMedium,
          style: "normal",
          weight: 500,
        },
        {
          name: "Lora",
          data: loraRegular,
          style: "normal",
          weight: 400,
        },
        {
          name: "Lora",
          data: loraBold,
          style: "normal",
          weight: 700,
        },
      ],
    );
  }
  return cachedFonts;
}

function LikomaMarkSvg() {
  return (
    <svg width="44" height="44" viewBox="0 0 1024 1024" aria-hidden="true">
      <defs>
        <linearGradient id="og-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1B1E22" stopOpacity="0.12" />
          <stop offset="60%" stopColor="#1B1E22" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="1024" height="1024" rx="224" fill="#111418" />
      <rect x="124" y="164" width="522" height="696" rx="50" fill="#F4F1E8" />
      <rect
        x="196"
        y="467"
        width="373"
        height="90"
        rx="45"
        fill="url(#og-line)"
      />
      <circle cx="810" cy="512" r="77" fill="#F2C230" />
    </svg>
  );
}

export type SpecRowTone = "neutral" | "ok" | "ask";

export type SpecRow = {
  label: string;
  value: string;
  tone?: SpecRowTone;
};

function toneColor(tone: SpecRowTone = "neutral"): string {
  if (tone === "ok") {
    return "#17804a";
  }
  if (tone === "ask") {
    return "#9a6700";
  }
  return "#525862";
}

export function SpecListStage({
  heading,
  rows,
}: {
  heading: string;
  rows: SpecRow[];
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        paddingLeft: 32,
        borderLeft: "1px solid rgba(21, 23, 27, 0.14)",
      }}
    >
      <div
        style={{
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: "#15171b",
          marginBottom: 18,
        }}
      >
        {heading}
      </div>
      {rows.map((row, index) => (
        <div
          key={row.label}
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "baseline",
            justifyContent: "space-between",
            padding: "15px 0",
            borderTop: "1px solid rgba(21, 23, 27, 0.12)",
            borderBottom:
              index === rows.length - 1
                ? "1px solid rgba(21, 23, 27, 0.12)"
                : "none",
          }}
        >
          <span
            style={{
              fontSize: 16.5,
              fontWeight: 500,
              color: "#15171b",
            }}
          >
            {row.label}
          </span>
          <span
            style={{
              fontFamily: "Geist Mono",
              fontSize: 13.5,
              fontWeight: 500,
              color: toneColor(row.tone),
            }}
          >
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function HomeReaderStage() {
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 10,
          top: 4,
          width: 428,
          height: 534,
          backgroundColor: "#fbf8f1",
          color: "#1b1e22",
          borderRadius: 8,
          padding: "34px 36px",
          fontFamily: "Lora",
          display: "flex",
          flexDirection: "column",
          transform: "rotate(-1.6deg)",
          border: "1px solid rgba(21, 23, 27, 0.08)",
          boxShadow: "0 34px 70px -28px rgba(32, 26, 14, 0.30)",
        }}
      >
        <div
          style={{
            fontSize: 19,
            fontWeight: 700,
            color: "#15171b",
          }}
        >
          Office Lease Agreement
        </div>
        <div
          style={{
            fontFamily: "Sora",
            fontSize: 12,
            fontWeight: 400,
            color: "#6c727b",
            marginTop: 4,
            paddingBottom: 14,
            marginBottom: 18,
            borderBottom: "1px solid rgba(21, 23, 27, 0.10)",
          }}
        >
          Harbor Point Holdings and Lumen Studio Ltd
        </div>
        <div
          style={{
            fontSize: 14.5,
            fontWeight: 700,
            color: "#15171b",
            marginBottom: 10,
          }}
        >
          12. Term and Termination
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 14,
            lineHeight: 1.68,
            marginBottom: 12,
          }}
        >
          <span>12.1 Either party may terminate this Lease on the</span>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <span>third anniversary by giving </span>
            <span
              style={{
                backgroundColor: "rgba(242, 194, 48, 0.62)",
                padding: "0 4px",
                borderRadius: 2,
                marginLeft: 3,
              }}
            >
              not less than six months&apos;
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <span
              style={{
                backgroundColor: "rgba(242, 194, 48, 0.62)",
                padding: "0 4px",
                borderRadius: 2,
              }}
            >
              written notice
            </span>
            <span>.</span>
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: 99,
                backgroundColor: "#f2c230",
                boxShadow: "0 0 14px rgba(242, 194, 48, 0.85)",
                marginLeft: 7,
              }}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 14,
            lineHeight: 1.68,
            marginBottom: 14,
          }}
        >
          <span>12.2 The Landlord may terminate by notice if the</span>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <span>Rent remains unpaid for </span>
            <span
              style={{
                backgroundColor: "rgba(242, 194, 48, 0.62)",
                padding: "0 4px",
                borderRadius: 2,
                marginLeft: 3,
              }}
            >
              twenty-one days after
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <span
              style={{
                backgroundColor: "rgba(242, 194, 48, 0.62)",
                padding: "0 4px",
                borderRadius: 2,
              }}
            >
              becoming due
            </span>
            <span>.</span>
          </div>
        </div>
        <div
          style={{
            fontSize: 14.5,
            fontWeight: 700,
            color: "#15171b",
            marginBottom: 8,
          }}
        >
          13. Rent Review
        </div>
        <div
          style={{
            fontSize: 14,
            lineHeight: 1.65,
            color: "#4f555e",
          }}
        >
          The Rent is reviewed each year with CPI.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: -6,
          bottom: -4,
          width: 326,
          padding: "20px 22px",
          borderRadius: 16,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          border: "1px solid #ffffff",
          boxShadow: "0 24px 60px -18px rgba(28, 24, 14, 0.30)",
          display: "flex",
          flexDirection: "column",
          fontFamily: "Sora",
          color: "#15171b",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 12,
            marginBottom: 10,
            borderBottom: "1px solid rgba(125, 132, 145, 0.22)",
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 600 }}>Claude Code</span>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 7,
              fontSize: 12,
              color: "#454b54",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 99,
                backgroundColor: "#f2c230",
              }}
            />
            <span>Ready</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "baseline",
            padding: "4px 0",
            fontSize: 13,
          }}
        >
          <span
            style={{
              fontFamily: "Geist Mono",
              fontSize: 11.5,
              fontWeight: 500,
              color: "#17804a",
              width: 46,
            }}
          >
            read
          </span>
          <span>Outline, 9 pages</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "baseline",
            padding: "4px 0",
            fontSize: 13,
          }}
        >
          <span
            style={{
              fontFamily: "Geist Mono",
              fontSize: 11.5,
              fontWeight: 500,
              color: "#17804a",
              width: 46,
            }}
          >
            find
          </span>
          <span>2 notice clauses</span>
          <span
            style={{
              marginLeft: "auto",
              fontFamily: "Geist Mono",
              fontSize: 11.5,
              fontWeight: 500,
              color: "#1d5bc8",
            }}
          >
            p. 4
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "baseline",
            padding: "4px 0",
            fontSize: 13,
          }}
        >
          <span
            style={{
              fontFamily: "Geist Mono",
              fontSize: 11.5,
              fontWeight: 500,
              color: "#17804a",
              width: 46,
            }}
          >
            mark
          </span>
          <span>2 highlights approved</span>
        </div>
      </div>
    </div>
  );
}

export type EditorialCardOptions = {
  headlineLines: [string, string];
  showDot?: boolean;
  subtitle: string;
  footerUrl: string;
  footerNote: string;
  stage: ReactElement;
};

export async function renderEditorialOgImage({
  headlineLines,
  showDot = false,
  subtitle,
  footerUrl,
  footerNote,
  stage,
}: EditorialCardOptions): Promise<ImageResponse> {
  const fonts = await loadOgFonts();
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        width: 1200,
        height: 630,
        backgroundColor: "#f2eee5",
        color: "#15171b",
        fontFamily: "Sora",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -140,
          top: -220,
          width: 680,
          height: 680,
          borderRadius: 340,
          backgroundImage:
            "radial-gradient(circle, rgba(242, 194, 48, 0.44) 0%, rgba(242, 194, 48, 0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -120,
          top: 40,
          width: 620,
          height: 620,
          borderRadius: 310,
          backgroundImage:
            "radial-gradient(circle, rgba(125, 178, 255, 0.34) 0%, rgba(125, 178, 255, 0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 340,
          bottom: -240,
          width: 540,
          height: 540,
          borderRadius: 270,
          backgroundImage:
            "radial-gradient(circle, rgba(255, 170, 140, 0.28) 0%, rgba(255, 170, 140, 0) 70%)",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: 1200,
          height: 630,
          padding: "64px 64px 58px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 604,
            paddingRight: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 14,
            }}
          >
            <LikomaMarkSvg />
            <span
              style={{
                fontSize: 27,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#15171b",
              }}
            >
              Likoma
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 56,
                lineHeight: 1.06,
                fontWeight: 600,
                letterSpacing: "-0.04em",
                color: "#15171b",
              }}
            >
              <span>{headlineLines[0]}</span>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "flex-end",
                }}
              >
                <span>{headlineLines[1]}</span>
                {showDot ? (
                  <div
                    style={{
                      width: 13,
                      height: 13,
                      borderRadius: 99,
                      backgroundColor: "#f2c230",
                      boxShadow: "0 0 18px rgba(242, 194, 48, 0.8)",
                      marginLeft: 7,
                      marginBottom: 10,
                    }}
                  />
                ) : null}
              </div>
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 23,
                lineHeight: 1.42,
                fontWeight: 400,
                color: "#454b54",
                maxWidth: 530,
              }}
            >
              {subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 20,
              fontFamily: "Geist Mono",
              fontSize: 18,
              fontWeight: 500,
              color: "#626873",
            }}
          >
            <span style={{ color: "#15171b" }}>{footerUrl}</span>
            <div
              style={{
                width: 1,
                height: 16,
                backgroundColor: "rgba(98, 104, 115, 0.35)",
              }}
            />
            <span>{footerNote}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flex: 1,
            height: "100%",
          }}
        >
          {stage}
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts,
    },
  );
}
