/**
 * Génère toutes les déclinaisons du logo à partir du fichier fourni par le client
 * (assets/brand/logo-source.jpg, fond crème) :
 *  - calques « encre » (masque recolorable via currentColor) et « or » pour chaque variante ;
 *  - versions PNG prêtes à l'emploi (claire / foncée) ;
 *  - favicons, icônes PWA et image de partage Open Graph.
 *
 * Usage : npm run brand
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, "assets/brand/logo-source.jpg");
const brandDir = path.join(root, "public/brand");

const BG = [253, 246, 236];
const ESPRESSO = [36, 36, 36];
const IVORY = [243, 238, 230];

// Zones mesurées sur le fichier source.
const EMBLEM = { left: 259, top: 62, width: 507, height: 296 };
const WORDMARK = { left: 89, top: 358, width: 848, height: 222 };
const STACKED = { left: 89, top: 62, width: 848, height: 518 };

const { data, info } = await sharp(source).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

/** Sépare le dessin en deux calques RVBA : encre (gris foncé) et or, sur fond transparent. */
const ink = Buffer.alloc(W * H * 4);
const gold = Buffer.alloc(W * H * 4);
const clamp = (v) => Math.max(0, Math.min(1, v));

for (let i = 0, p = 0; i < W * H; i++, p += 3) {
  const v = [BG[0] - data[p], BG[1] - data[p + 1], BG[2] - data[p + 2]];
  const len = Math.hypot(...v);
  if (len < 8) continue;
  // La direction de l'écart au fond ne dépend pas de l'anticrénelage : l'or tire vers le jaune, l'encre est neutre.
  const isGold = (v[2] - v[0]) / len > 0.12;
  const o = i * 4;
  if (isGold) {
    const a = clamp((len - 8) / 70);
    for (let c = 0; c < 3; c++) gold[o + c] = Math.round(Math.max(0, Math.min(255, BG[c] - v[c] / a)));
    gold[o + 3] = Math.round(a * 255);
  } else {
    const a = clamp((len - 8) / 320);
    ink[o] = ESPRESSO[0];
    ink[o + 1] = ESPRESSO[1];
    ink[o + 2] = ESPRESSO[2];
    ink[o + 3] = Math.round(a * 255);
  }
}

const layer = (buf) => sharp(buf, { raw: { width: W, height: H, channels: 4 } });
const crop = (buf, rect) => layer(buf).extract(rect).png().toBuffer();
const blank = (width, height) => ({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } });

/** Variante horizontale : emblème à gauche, nom à droite, à hauteur égale. */
async function horizontal(buf) {
  const emblemWidth = Math.round((EMBLEM.width * WORDMARK.height) / EMBLEM.height);
  const gap = 4;
  const width = emblemWidth + gap + WORDMARK.width;
  const emblem = await layer(buf).extract(EMBLEM).resize({ height: WORDMARK.height }).png().toBuffer();
  const word = await crop(buf, WORDMARK);
  return sharp(blank(width, WORDMARK.height))
    .composite([
      { input: emblem, left: 0, top: 0 },
      { input: word, left: emblemWidth + gap, top: 0 },
    ])
    .png()
    .toBuffer();
}

const variants = {
  stacked: { ink: await crop(ink, STACKED), gold: await crop(gold, STACKED) },
  horizontal: { ink: await horizontal(ink), gold: await horizontal(gold) },
  mark: { ink: await crop(ink, EMBLEM), gold: await crop(gold, EMBLEM) },
};

/** Recolore un calque d'encre (garde l'alpha). */
const tint = (buf, [r, g, b]) => sharp(buf).ensureAlpha().linear([0, 0, 0], [r, g, b]).png().toBuffer();
const merge = async (inkBuf, goldBuf, color = ESPRESSO) =>
  sharp(await tint(inkBuf, color)).composite([{ input: goldBuf }]).png().toBuffer();

fs.mkdirSync(brandDir, { recursive: true });
for (const f of fs.readdirSync(brandDir)) if (f.startsWith("logo-") || f.startsWith("preview-")) fs.rmSync(path.join(brandDir, f));

const meta = {};
for (const [name, layers] of Object.entries(variants)) {
  const { width, height } = await sharp(layers.ink).metadata();
  meta[name] = { width, height };
  await sharp(layers.ink).png({ compressionLevel: 9 }).toFile(path.join(brandDir, `logo-${name}-ink.png`));
  await sharp(layers.gold).png({ compressionLevel: 9 }).toFile(path.join(brandDir, `logo-${name}-gold.png`));
  await sharp(await merge(layers.ink, layers.gold)).toFile(path.join(brandDir, `logo-${name}.png`));
  await sharp(await merge(layers.ink, layers.gold, IVORY)).toFile(path.join(brandDir, `logo-${name}-light.png`));
}

/** Icônes : emblème centré sur fond ivoire. */
const markColor = await merge(variants.mark.ink, variants.mark.gold);
async function icon(size, padding) {
  const inner = Math.round(size * (1 - padding * 2));
  const mark = await sharp(markColor).resize({ width: inner, height: inner, fit: "inside" }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: "#F8F7F4" } })
    .composite([{ input: mark, gravity: "center" }])
    .png()
    .toBuffer();
}
fs.rmSync(path.join(root, "src/app/icon.svg"), { force: true });
await sharp(await icon(96, 0.06)).toFile(path.join(root, "src/app/icon.png"));
await sharp(await icon(180, 0.12)).toFile(path.join(root, "src/app/apple-icon.png"));
await sharp(await icon(192, 0.12)).toFile(path.join(brandDir, "icon-192.png"));
await sharp(await icon(512, 0.12)).toFile(path.join(brandDir, "icon-512.png"));

/** Image de partage par défaut (1200×630). */
const ogLogo = await sharp(await merge(variants.stacked.ink, variants.stacked.gold)).resize({ height: 440 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: "#F8F7F4" } })
  .composite([{ input: ogLogo, gravity: "center" }])
  .flatten({ background: "#F8F7F4" })
  .jpeg({ quality: 90 })
  .toFile(path.join(brandDir, "og-default.jpg"));

const ts = `// Fichier généré par scripts/build-brand.mjs — ne pas modifier à la main.
export const logoAssets = {
${Object.entries(meta)
  .map(
    ([name, { width, height }]) =>
      `  ${name}: { width: ${width}, height: ${height}, ink: "/brand/logo-${name}-ink.png", gold: "/brand/logo-${name}-gold.png" },`,
  )
  .join("\n")}
} as const;
`;
fs.writeFileSync(path.join(root, "src/components/brand/logo-assets.ts"), ts);
console.log("Logo généré :", meta);
