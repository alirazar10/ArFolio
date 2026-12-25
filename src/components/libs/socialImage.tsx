import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { YARN, groundOf, projectRug, toSvg } from "@/utils/weave";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };

/** The picture shown when a page is shared on social networks and in chats. */
export async function socialImage(
  title: string,
  caption: string,
  slug = ""
): Promise<ImageResponse> {
  const font = await readFile(join(process.cwd(), "src/assets/fonts/Lalezar-Regular.ttf"));
  const rug = `data:image/svg+xml;base64,${Buffer.from(toSvg(projectRug(slug, 80, 90))).toString("base64")}`;

  // Lalezar letters are about half as wide as they are tall.
  const longest = Math.max(...title.split(" ").map((word) => word.length));
  const fontSize = Math.min(title.length > 30 ? 74 : title.length > 20 ? 88 : 124, Math.floor(528 / (longest * 0.56)));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: YARN[groundOf(slug)],
          color: YARN.wool,
          fontFamily: "Lalezar",
        }}
      >
        <div
          style={{
            width: 640,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 48px 48px 64px",
          }}
        >
          <div style={{ display: "flex", fontSize, lineHeight: 0.98 }}>{title}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 32, lineHeight: 1.25 }}>
            <span>{caption}</span>
            <span style={{ color: YARN.saffron }}>imali.dev</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a PNG, not a page */}
        <img src={rug} alt="" width={560} height={630} />
      </div>
    ),
    { ...SOCIAL_IMAGE_SIZE, fonts: [{ name: "Lalezar", data: font, weight: 400 }] }
  );
}
