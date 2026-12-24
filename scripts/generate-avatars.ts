import fs from "node:fs";
import path from "node:path";
import { SEED_PROFILES, type SeedProfile } from "../src/db/seed-data";

const OUTPUT_DIR = path.join(process.cwd(), "public", "avatars");

function renderHairBack(style: SeedProfile["avatarStyle"]): string {
  const { hair, hairStyle } = style;
  switch (hairStyle) {
    case "long":
      return `<path d="M126 168 C120 100, 280 100, 274 168 L286 300 C272 315, 250 302, 248 286 L246 196 L154 196 L152 286 C150 302, 128 315, 114 300 Z" fill="${hair}" stroke="#141418" stroke-width="5" stroke-linejoin="round"/>`;
    case "wavy":
      return `<path d="M122 175 C118 96, 282 96, 278 175 C286 212, 272 246, 282 284 C264 300, 246 286, 248 264 L244 192 L156 192 L152 264 C154 286, 136 300, 118 284 C128 246, 114 212, 122 175 Z" fill="${hair}" stroke="#141418" stroke-width="5" stroke-linejoin="round"/>`;
    case "bob":
      return `<path d="M126 172 C122 98, 278 98, 274 172 L278 246 C262 256, 248 248, 244 236 L242 186 L158 186 L156 236 C152 248, 138 256, 122 246 Z" fill="${hair}" stroke="#141418" stroke-width="5" stroke-linejoin="round"/>`;
    case "bun":
      return `<circle cx="200" cy="96" r="34" fill="${hair}" stroke="#141418" stroke-width="5"/>`;
    case "ponytail":
      return `<path d="M250 132 C292 128, 308 176, 294 242 C280 232, 272 204, 260 190 Z" fill="${hair}" stroke="#141418" stroke-width="5" stroke-linejoin="round"/>`;
    default:
      return "";
  }
}

function renderHairFront(style: SeedProfile["avatarStyle"]): string {
  const { hair, hairStyle } = style;
  switch (hairStyle) {
    case "curly":
      return `
        <circle cx="152" cy="148" r="24" fill="${hair}" stroke="#141418" stroke-width="4.5"/>
        <circle cx="180" cy="126" r="27" fill="${hair}" stroke="#141418" stroke-width="4.5"/>
        <circle cx="216" cy="124" r="28" fill="${hair}" stroke="#141418" stroke-width="4.5"/>
        <circle cx="246" cy="146" r="24" fill="${hair}" stroke="#141418" stroke-width="4.5"/>
        <circle cx="200" cy="134" r="26" fill="${hair}"/>
      `;
    case "parted":
      return `<path d="M138 176 C136 118, 262 110, 262 176 C248 156, 224 146, 198 150 C174 154, 152 162, 138 176 Z" fill="${hair}" stroke="#141418" stroke-width="5" stroke-linejoin="round"/>`;
    case "short":
      return `<path d="M140 174 C138 122, 168 108, 200 108 C236 108, 262 126, 260 174 C248 150, 226 144, 200 144 C174 144, 152 152, 140 174 Z" fill="${hair}" stroke="#141418" stroke-width="5" stroke-linejoin="round"/>`;
    case "bun":
    case "ponytail":
    case "long":
    case "wavy":
    case "bob":
      return `<path d="M136 176 C134 118, 266 118, 264 176 C246 150, 226 144, 200 146 C176 148, 154 154, 136 176 Z" fill="${hair}" stroke="#141418" stroke-width="5" stroke-linejoin="round"/>`;
  }
}

function renderMouth(expression: SeedProfile["avatarStyle"]["expression"]): string {
  switch (expression) {
    case "grin":
      return `<path d="M178 214 Q200 236 222 214 Z" fill="#FFFFFF" stroke="#141418" stroke-width="4.5" stroke-linejoin="round"/>`;
    case "warm":
      return `<path d="M182 216 Q200 228 218 216" fill="none" stroke="#141418" stroke-width="4.5" stroke-linecap="round"/>`;
    case "smile":
    default:
      return `<path d="M180 214 Q200 231 220 214" fill="none" stroke="#141418" stroke-width="4.5" stroke-linecap="round"/>`;
  }
}

function renderAvatarSvg(style: SeedProfile["avatarStyle"], initial: string, index: number): string {
  const decoX = index % 2 === 0 ? 58 : 342;
  const decoY = index % 3 === 0 ? 78 : 92;
  const deco2X = index % 2 === 0 ? 336 : 64;
  const deco2Y = 304;
  const shapeRot = (index * 17) % 360;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 420" width="400" height="420" role="img" aria-label="${initial}">
  <rect width="400" height="420" fill="${style.bg}"/>
  <circle cx="${decoX}" cy="${decoY}" r="22" fill="${style.accent}" stroke="#141418" stroke-width="4"/>
  <rect x="${deco2X - 18}" y="${deco2Y - 18}" width="36" height="36" rx="9" fill="#FFFFFF" fill-opacity="0.7" stroke="#141418" stroke-width="4" transform="rotate(${shapeRot} ${deco2X} ${deco2Y})"/>
  <circle cx="${index % 2 === 0 ? 320 : 80}" cy="160" r="9" fill="#141418" fill-opacity="0.14"/>
  <circle cx="${index % 2 === 0 ? 84 : 316}" cy="236" r="13" fill="${style.accent}" fill-opacity="0.55" stroke="#141418" stroke-width="3"/>

  <!-- Shoulders & Outfit -->
  <path d="M88 420 C94 316, 146 286, 200 286 C254 286, 306 316, 312 420 Z" fill="${style.outfit}" stroke="#141418" stroke-width="6" stroke-linejoin="round"/>
  <path d="M168 292 L200 326 L232 292" fill="none" stroke="#141418" stroke-width="4.5" stroke-linejoin="round" stroke-opacity="0.35"/>

  <!-- Neck -->
  <rect x="176" y="246" width="48" height="58" rx="18" fill="${style.skin}" stroke="#141418" stroke-width="5"/>

  <!-- Hair back -->
  ${renderHairBack(style)}

  <!-- Ears -->
  <circle cx="138" cy="190" r="16" fill="${style.skin}" stroke="#141418" stroke-width="5"/>
  <circle cx="262" cy="190" r="16" fill="${style.skin}" stroke="#141418" stroke-width="5"/>
  ${style.earrings ? `<circle cx="134" cy="208" r="6" fill="#FFE85C" stroke="#141418" stroke-width="3"/><circle cx="266" cy="208" r="6" fill="#FFE85C" stroke="#141418" stroke-width="3"/>` : ""}

  <!-- Head -->
  <rect x="140" y="122" width="120" height="134" rx="58" fill="${style.skin}" stroke="#141418" stroke-width="6"/>

  <!-- Hair front -->
  ${renderHairFront(style)}

  <!-- Blush -->
  <ellipse cx="164" cy="202" rx="11" ry="6" fill="#FF3D7F" fill-opacity="0.3"/>
  <ellipse cx="236" cy="202" rx="11" ry="6" fill="#FF3D7F" fill-opacity="0.3"/>

  <!-- Eyes & Brows -->
  <path d="M164 174 Q175 168 186 174" fill="none" stroke="#141418" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M214 174 Q225 168 236 174" fill="none" stroke="#141418" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="176" cy="188" r="6.5" fill="#141418"/>
  <circle cx="224" cy="188" r="6.5" fill="#141418"/>
  <circle cx="178.5" cy="185.5" r="2" fill="#FFFFFF"/>
  <circle cx="226.5" cy="185.5" r="2" fill="#FFFFFF"/>

  ${style.glasses ? `
  <rect x="155" y="175" width="38" height="28" rx="9" fill="none" stroke="#141418" stroke-width="4.5"/>
  <rect x="207" y="175" width="38" height="28" rx="9" fill="none" stroke="#141418" stroke-width="4.5"/>
  <line x1="193" y1="188" x2="207" y2="188" stroke="#141418" stroke-width="4.5"/>
  ` : ""}

  <!-- Nose -->
  <path d="M200 193 L197 204 Q200 207 204 205" fill="none" stroke="#141418" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Mouth -->
  ${renderMouth(style.expression)}
</svg>
`;
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

for (const [idx, profile] of SEED_PROFILES.entries()) {
  const svg = renderAvatarSvg(profile.avatarStyle, profile.name, idx);
  fs.writeFileSync(path.join(OUTPUT_DIR, `${profile.id}.svg`), svg, "utf8");
}

// Local portrait for the logged-in user on the "It's a match!" overlay.
const meSvg = renderAvatarSvg(
  {
    bg: "#E8DDFB",
    accent: "#FFE85C",
    skin: "#CF966E",
    hair: "#1B1620",
    hairStyle: "wavy",
    outfit: "#FF3D7F",
    glasses: false,
    earrings: false,
    expression: "grin",
  },
  "You",
  1
);
fs.writeFileSync(path.join(OUTPUT_DIR, "me.svg"), meSvg, "utf8");

console.log(`Generated ${SEED_PROFILES.length + 1} local SVG avatars in ${OUTPUT_DIR}`);
