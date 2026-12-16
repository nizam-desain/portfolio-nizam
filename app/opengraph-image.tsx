import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Nizam Zahrani — Business & functional analysis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/portrait-hero.jpg"));
  const src = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#F7F6F3", color: "#15181D" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 3, textTransform: "uppercase", color: "#4D535C" }}>
            <span>Portfolio</span>
            <span>Cikarang, Indonesia</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -3 }}>Nizam Zahrani</div>
            <div style={{ fontSize: 40, lineHeight: 1.2, color: "#4D535C", marginTop: 16 }}>Business Analysis &amp; Information Systems</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #DAD8D2", paddingTop: 20 }}>
            <div style={{ fontSize: 22, color: "#4D535C", marginTop: 6 }}>HRIS Intern, People &amp; Culture, Mattel Indonesia · President University</div>
          </div>
        </div>
        <div style={{ display: "flex", width: 340, height: "100%" }}>
          <img src={src} alt="" width={340} height={630} style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
        </div>
      </div>
    ),
    size,
  );
}
