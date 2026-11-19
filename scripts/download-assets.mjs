// Downloads all assets from ashfordandco.framer.website into public/
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

const FU = "https://framerusercontent.com/images/";
const assets = [
  ["images/about-portrait.webp", FU + "cSv8WfGGa2BZRu6MAJKE3N39GA.webp"],
  ["images/listing-1.webp", FU + "N03GFQuGkoPsLDcLEbxRIUSnWWc.webp"],
  ["images/listing-2.webp", FU + "TOpmbW3mMPeuCdiSbCmPDyzO8I.webp"],
  ["images/listing-3.webp", FU + "Ck79vmbJj6KnENya4VHZpuZEGc.webp"],
  ["images/service-buy.jpg", FU + "FxWkFqMS9m5vbsTESghOCyUko.jpg"],
  ["images/service-rent.jpg", FU + "tAPo5K4ADPdMswdiyheIdri0wR0.jpg"],
  ["images/service-sell.jpg", FU + "IorTjwnpCktIhsM4CntkJuXBc.jpg"],
  ["images/vision-1.png", FU + "m3wKIr1fJzH2nJDlg2HiphHXA2Q.png"],
  ["images/vision-2.png", FU + "AXy6BydQykBiecPigRMwFDTuJM.png"],
  ["images/vision-3.webp", FU + "VS2e8pJXi7fo5fUW9CzIm00XuIs.webp"],
  ["images/perspective-bg.webp", FU + "PdivMo7OlzGYxaVYxVyRWuyMw.webp"],
  ["images/gallery-1.webp", FU + "JEIynePa5vZ213CM888aa6UKFs.webp"],
  ["images/gallery-2.jpg", FU + "l2LfszYuiVqMJi1st91eEdn5XwY.jpg"],
  ["images/gallery-3.webp", FU + "92I5bWMB9Kc3QkgN1pO5Nxa1Q.webp"],
  ["images/gallery-4.jpg", FU + "HnSKzpmtu0TiQDp4zoVBVeWLhQ.jpg"],
  ["images/testimonial-1.webp", FU + "qjVgnq3Gi1ZLtN8ZikC3I8FpCc.webp"],
  ["images/testimonial-2.webp", FU + "IXLtdpW7toGkoXgWB9dgqXfuuDA.webp"],
  ["images/testimonial-3.webp", FU + "TdlXIL2BL937Noq9U84ZWBY.webp"],
  ["images/offplan-1.webp", FU + "pC7QwjtwDXYKjEgxCcG00KaGQeg.webp"],
  ["images/offplan-2.webp", FU + "QEluW8NCFJ46dr8jFx6IOlagsE.webp"],
  ["images/offplan-3.webp", FU + "LuIMfIdC16Z2ODQrt7irldw0lM.webp"],
  ["images/partner-1.png", FU + "EqeyOfz1Cq50aHWGWWby9fgk.png"],
  ["images/partner-2.png", FU + "4HZO8IgoMTwajepEXsRY6q08Y.png"],
  ["images/partner-3.png", FU + "HCc6G7XQrjOL2wu9zq0qmsJum4.png"],
  ["images/partner-4.png", FU + "MDazCKektrT7Cigo4dcxxHM6w.png"],
  ["images/sell-bg.jpg", FU + "0dVSCTPn2uUHsnITQ8SqjjIOgU.jpg"],
  ["images/blog-1.png", FU + "iyWPfoujjFci1pxrLym7QP5L7s.png"],
  ["images/blog-2.webp", FU + "Rxy43BQXjxcnfk2YalrVdd0U.webp"],
  ["images/blog-3.webp", FU + "6dpfAOYd1iTEEZszMc68ev3RKs.webp"],
  ["images/footer-architecture.webp", FU + "gTJ8NFCKYPpoXWoC6B3k8V4m3Y.webp"],
  ["images/video-poster.webp", FU + "KTtnylV8NCxon50xFwPUE7Mo.webp"],
  ["videos/hero.mp4", "https://estatehubvideo.b-cdn.net/rttt.mp4"],
  ["videos/showcase.mp4", "https://estatehubvideo.b-cdn.net/rtt.mp4"],
  ["seo/favicon.png", FU + "mLsAG4h2wRsh536x6YDigG5kww.png"],
  ["seo/apple-touch-icon.png", FU + "35PXHBPr235tNl0QvKB6zfJCc0.png"],
  ["seo/og-image.webp", FU + "gHm09O6ktKA92ATvXPUnSTfOvlU.webp"],
];

const root = join(process.cwd(), "public");
async function dl([path, url]) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const out = join(root, path);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, buf);
  console.log(`ok ${path} ${(buf.length / 1024).toFixed(0)}kB`);
}
for (let i = 0; i < assets.length; i += 4) {
  const r = await Promise.allSettled(assets.slice(i, i + 4).map(dl));
  r.filter((x) => x.status === "rejected").forEach((x) => console.error("FAIL", x.reason.message));
}
