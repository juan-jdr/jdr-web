import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/config/site";

export const alt = site.seo.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const { hero } = site;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#F9BB0A",
          color: "#0A0A0A",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 680 }}>
          <div style={{ fontSize: 32, display: "flex" }}>{hero.eyebrow}</div>
          <div style={{ fontSize: 84, lineHeight: 1.05, display: "flex", flexWrap: "wrap" }}>
            <span>{hero.title}&nbsp;</span>
            <span style={{ fontWeight: 800 }}>{hero.titleBold}</span>
          </div>
          <div style={{ fontSize: 34, display: "flex" }}>{site.name}</div>
        </div>
        <img src={logoSrc} width={320} height={320} alt="" />
      </div>
    ),
    size
  );
}
