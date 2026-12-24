import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };

/** The picture shown when a page is shared on social networks and in chats. */
export async function socialImage(
  title: string,
  caption: string,
  description?: string
): Promise<ImageResponse> {
  const font = await readFile(
    join(process.cwd(), "src/assets/fonts/ReadexPro-SemiBold.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#1c3188",
          color: "#f4f6fd",
          fontFamily: "Readex Pro",
        }}
      >
        <div style={{ fontSize: 84, lineHeight: 1.1, letterSpacing: -2, display: "flex" }}>
          {title}
        </div>
        {description && (
          <div style={{ display: "flex", fontSize: 34, lineHeight: 1.4, color: "#c9d2f3" }}>
            {description}
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div style={{ display: "flex", height: 20, gap: 6 }}>
            <div style={{ flex: 16, background: "#8ea5ff" }} />
            <div style={{ flex: 10, background: "#3fb8b4" }} />
            <div style={{ flex: 34, background: "#f2c14e" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32 }}>
            <span>{caption}</span>
            <span>imali.dev</span>
          </div>
        </div>
      </div>
    ),
    {
      ...SOCIAL_IMAGE_SIZE,
      fonts: [{ name: "Readex Pro", data: font, weight: 600 }],
    }
  );
}
