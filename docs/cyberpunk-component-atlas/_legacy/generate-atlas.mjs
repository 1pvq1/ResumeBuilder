import fs from "node:fs";
import path from "node:path";

const W = 1600;
const H = 900;
const OUT_DIR = path.resolve(process.cwd(), "docs/cyberpunk-component-atlas");

const C = {
  bg: "#060a12",
  bgSoft: "#0a1320",
  panel: "#0d1625",
  panelStrong: "#122033",
  cyan: "#00dcff",
  blue: "#7ee8ff",
  magenta: "#ff4aad",
  yellow: "#d9ff3f",
  white: "#eaf7ff",
  muted: "#7ea7c7",
  border: "#23344f",
  borderStrong: "#31577f",
};

const attrs = (pairs) =>
  Object.entries(pairs)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `${key}="${String(value)}"`)
    .join(" ");

const el = (tag, options = {}, content = "") =>
  content
    ? `<${tag} ${attrs(options)}>${content}</${tag}>`
    : `<${tag} ${attrs(options)} />`;

const rect = (x, y, width, height, options = {}) =>
  el("rect", { x, y, width, height, ...options });

const circle = (cx, cy, r, options = {}) => el("circle", { cx, cy, r, ...options });
const line = (x1, y1, x2, y2, options = {}) => el("line", { x1, y1, x2, y2, ...options });
const pathEl = (d, options = {}) => el("path", { d, ...options });

function bevelPath(x, y, width, height, bevel = 18) {
  const x2 = x + width;
  const y2 = y + height;
  return [
    `M ${x + bevel} ${y}`,
    `H ${x2 - bevel}`,
    `L ${x2} ${y + bevel}`,
    `V ${y2 - bevel}`,
    `L ${x2 - bevel} ${y2}`,
    `H ${x + bevel}`,
    `L ${x} ${y2 - bevel}`,
    `V ${y + bevel}`,
    "Z",
  ].join(" ");
}

function panel(x, y, width, height, accent = C.cyan, bevel = 18, extra = "") {
  const d = bevelPath(x, y, width, height, bevel);
  return [
    `<g>`,
    pathEl(d, {
      fill: "url(#panelFill)",
      stroke: C.border,
      "stroke-width": 1.4,
    }),
    pathEl(`M ${x + 12} ${y + 22} H ${x + 92}`, {
      stroke: accent,
      "stroke-width": 2,
      "stroke-linecap": "round",
      filter: "url(#glow)",
      opacity: 0.9,
    }),
    pathEl(`M ${x + width - 96} ${y + height - 18} H ${x + width - 18}`, {
      stroke: accent,
      "stroke-width": 2,
      "stroke-linecap": "round",
      filter: "url(#glow)",
      opacity: 0.72,
    }),
    rect(x + 12, y + 12, width - 24, height - 24, {
      fill: "none",
      stroke: accent,
      "stroke-width": 0.7,
      opacity: 0.22,
      rx: 8,
    }),
    extra,
    `</g>`,
  ].join("");
}

function slotBars(x, y, width, rows, tone = C.blue, gap = 12, barHeight = 10) {
  return rows
    .map((fraction, index) =>
      rect(x, y + index * (barHeight + gap), width * fraction, barHeight, {
        rx: 5,
        fill: tone,
        opacity: 0.8 - index * 0.12,
      })
    )
    .join("");
}

function dotRow(x, y, count, accent = C.cyan, gap = 16, active = -1) {
  return Array.from({ length: count }, (_, index) =>
    circle(x + index * gap, y, index === active ? 5.5 : 3.5, {
      fill: index === active ? accent : C.borderStrong,
      filter: index === active ? "url(#glow)" : undefined,
      opacity: index === active ? 1 : 0.9,
    })
  ).join("");
}

function chip(x, y, width, height, accent = C.cyan, level = 0.5) {
  return [
    rect(x, y, width, height, {
      rx: 10,
      fill: "rgba(8,20,34,0.75)",
      stroke: accent,
      "stroke-width": 1.4,
      opacity: 0.95,
    }),
    rect(x + 10, y + 8, width * level, 8, {
      rx: 4,
      fill: accent,
      opacity: 0.75,
    }),
  ].join("");
}

function iconTile(x, y, size, accent, glyph) {
  const inset = 18;
  return [
    panel(x, y, size, size, accent, 16),
    glyph(x + inset, y + inset, size - inset * 2, accent),
  ].join("");
}

function gearGlyph(x, y, size, accent) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  const inner = size * 0.2;
  const outer = size * 0.35;
  const spokes = Array.from({ length: 8 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 8;
    const x1 = cx + Math.cos(angle) * (inner + 8);
    const y1 = cy + Math.sin(angle) * (inner + 8);
    const x2 = cx + Math.cos(angle) * outer;
    const y2 = cy + Math.sin(angle) * outer;
    return line(x1, y1, x2, y2, {
      stroke: accent,
      "stroke-width": 6,
      "stroke-linecap": "round",
      filter: "url(#glow)",
    });
  }).join("");
  return [
    spokes,
    circle(cx, cy, outer + 6, {
      fill: "none",
      stroke: accent,
      "stroke-width": 4,
      opacity: 0.32,
    }),
    circle(cx, cy, inner, {
      fill: "none",
      stroke: accent,
      "stroke-width": 4,
      filter: "url(#glow)",
    }),
  ].join("");
}

function userGlyph(x, y, size, accent) {
  const cx = x + size / 2;
  return [
    circle(cx, y + size * 0.3, size * 0.16, {
      fill: "none",
      stroke: accent,
      "stroke-width": 4,
      filter: "url(#glow)",
    }),
    pathEl(
      [
        `M ${x + size * 0.22} ${y + size * 0.8}`,
        `Q ${cx} ${y + size * 0.48} ${x + size * 0.78} ${y + size * 0.8}`,
      ].join(" "),
      {
        fill: "none",
        stroke: accent,
        "stroke-width": 5,
        "stroke-linecap": "round",
        filter: "url(#glow)",
      }
    ),
  ].join("");
}

function mapGlyph(x, y, size, accent) {
  const left = x + size * 0.12;
  const top = y + size * 0.18;
  return [
    pathEl(
      [
        `M ${left} ${top + 6}`,
        `L ${left + size * 0.22} ${top - 6}`,
        `L ${left + size * 0.46} ${top + 16}`,
        `L ${left + size * 0.7} ${top - 4}`,
        `L ${left + size * 0.88} ${top + 12}`,
        `V ${top + size * 0.56}`,
        `L ${left + size * 0.66} ${top + size * 0.64}`,
        `L ${left + size * 0.42} ${top + size * 0.44}`,
        `L ${left + size * 0.18} ${top + size * 0.64}`,
        `L ${left} ${top + size * 0.56}`,
        "Z",
      ].join(" "),
      {
        fill: "none",
        stroke: accent,
        "stroke-width": 4,
        "stroke-linejoin": "round",
        filter: "url(#glow)",
      }
    ),
    circle(left + size * 0.46, top + size * 0.34, size * 0.08, {
      fill: accent,
      filter: "url(#glow)",
    }),
  ].join("");
}

function boxGlyph(x, y, size, accent) {
  return [
    pathEl(
      [
        `M ${x + size * 0.18} ${y + size * 0.28}`,
        `L ${x + size * 0.5} ${y + size * 0.16}`,
        `L ${x + size * 0.82} ${y + size * 0.28}`,
        `L ${x + size * 0.5} ${y + size * 0.42}`,
        "Z",
      ].join(" "),
      {
        fill: "none",
        stroke: accent,
        "stroke-width": 4,
        "stroke-linejoin": "round",
        filter: "url(#glow)",
      }
    ),
    pathEl(
      [
        `M ${x + size * 0.18} ${y + size * 0.3}`,
        `V ${y + size * 0.74}`,
        `L ${x + size * 0.5} ${y + size * 0.86}`,
        `L ${x + size * 0.82} ${y + size * 0.74}`,
        `V ${y + size * 0.3}`,
      ].join(" "),
      {
        fill: "none",
        stroke: accent,
        "stroke-width": 4,
        "stroke-linejoin": "round",
        filter: "url(#glow)",
      }
    ),
    line(x + size * 0.5, y + size * 0.42, x + size * 0.5, y + size * 0.86, {
      stroke: accent,
      "stroke-width": 4,
      filter: "url(#glow)",
    }),
  ].join("");
}

function warningGlyph(x, y, size, accent) {
  return [
    pathEl(
      [
        `M ${x + size * 0.5} ${y + size * 0.14}`,
        `L ${x + size * 0.86} ${y + size * 0.78}`,
        `H ${x + size * 0.14}`,
        "Z",
      ].join(" "),
      {
        fill: "none",
        stroke: accent,
        "stroke-width": 4,
        "stroke-linejoin": "round",
        filter: "url(#glowYellow)",
      }
    ),
    rect(x + size * 0.46, y + size * 0.34, size * 0.08, size * 0.22, {
      rx: 4,
      fill: accent,
      filter: "url(#glowYellow)",
    }),
    circle(x + size * 0.5, y + size * 0.68, size * 0.04, {
      fill: accent,
      filter: "url(#glowYellow)",
    }),
  ].join("");
}

function crosshairGlyph(x, y, size, accent) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  return [
    circle(cx, cy, size * 0.28, {
      fill: "none",
      stroke: accent,
      "stroke-width": 4,
      filter: "url(#glow)",
    }),
    circle(cx, cy, size * 0.08, {
      fill: accent,
      filter: "url(#glow)",
    }),
    line(cx, y + size * 0.14, cx, y + size * 0.3, {
      stroke: accent,
      "stroke-width": 4,
      "stroke-linecap": "round",
    }),
    line(cx, y + size * 0.7, cx, y + size * 0.86, {
      stroke: accent,
      "stroke-width": 4,
      "stroke-linecap": "round",
    }),
    line(x + size * 0.14, cy, x + size * 0.3, cy, {
      stroke: accent,
      "stroke-width": 4,
      "stroke-linecap": "round",
    }),
    line(x + size * 0.7, cy, x + size * 0.86, cy, {
      stroke: accent,
      "stroke-width": 4,
      "stroke-linecap": "round",
    }),
  ].join("");
}

function boltGlyph(x, y, size, accent) {
  return pathEl(
    [
      `M ${x + size * 0.56} ${y + size * 0.12}`,
      `L ${x + size * 0.3} ${y + size * 0.5}`,
      `H ${x + size * 0.5}`,
      `L ${x + size * 0.4} ${y + size * 0.88}`,
      `L ${x + size * 0.72} ${y + size * 0.42}`,
      `H ${x + size * 0.52}`,
      "Z",
    ].join(" "),
    {
      fill: "none",
      stroke: accent,
      "stroke-width": 4,
      "stroke-linejoin": "round",
      filter: "url(#glow)",
    }
  );
}

function navBar(x, y, width, height) {
  const segments = 6;
  const segmentWidth = (width - 60) / segments;
  const items = Array.from({ length: segments }, (_, index) => {
    const sx = x + 30 + index * segmentWidth;
    const accent = index === 2 ? C.magenta : C.cyan;
    return [
      rect(sx, y + 42, segmentWidth - 18, 16, {
        rx: 8,
        fill: index === 2 ? "url(#accentFill)" : C.panelStrong,
        stroke: index === 2 ? accent : C.borderStrong,
        "stroke-width": 1.1,
        opacity: index === 2 ? 0.92 : 0.88,
      }),
      dotRow(sx + 20, y + 80, 4, accent, 14, index === 2 ? 1 : -1),
    ].join("");
  }).join("");
  return panel(x, y, width, height, C.cyan, 20, items);
}

function segmentedNav(x, y, width, height) {
  const segments = 4;
  const gap = 16;
  const segWidth = (width - 54 - gap * (segments - 1)) / segments;
  const parts = Array.from({ length: segments }, (_, index) => {
    const sx = x + 26 + index * (segWidth + gap);
    const accent = index === 1 ? C.yellow : C.blue;
    return rect(sx, y + 36, segWidth, height - 72, {
      rx: 14,
      fill: index === 1 ? "url(#warnFill)" : "rgba(12,24,40,0.78)",
      stroke: accent,
      "stroke-width": 1.5,
      opacity: index === 1 ? 0.96 : 0.84,
      filter: index === 1 ? "url(#glowYellow)" : "url(#softGlow)",
    });
  }).join("");
  const marks = Array.from({ length: segments }, (_, index) =>
    slotBars(x + 48 + index * (segWidth + gap), y + 58, segWidth - 46, [0.56, 0.76, 0.38], C.white, 10, 8)
  ).join("");
  return panel(x, y, width, height, C.magenta, 18, parts + marks);
}

function sideRail(x, y, width, height) {
  const itemGap = 22;
  const itemSize = 66;
  const glyphs = [gearGlyph, userGlyph, mapGlyph, boxGlyph, crosshairGlyph];
  const items = glyphs
    .map((glyph, index) => {
      const iy = y + 36 + index * (itemSize + itemGap);
      const active = index === 2;
      return [
        rect(x + 34, iy, width - 68, itemSize, {
          rx: 16,
          fill: active ? "url(#accentFill)" : "rgba(12,24,40,0.8)",
          stroke: active ? C.cyan : C.borderStrong,
          "stroke-width": active ? 1.6 : 1.1,
          opacity: 0.95,
        }),
        glyph(x + width / 2 - 16, iy + 17, 32, active ? C.yellow : C.cyan),
      ].join("");
    })
    .join("");
  return panel(x, y, width, height, C.cyan, 20, items);
}

function buttonShowcase(x, y, width, height) {
  const button = (bx, by, bw, bh, accent, mode) => {
    const translate = mode === "pressed" ? 6 : 0;
    const fill =
      mode === "normal"
        ? "rgba(10,20,34,0.88)"
        : mode === "hover"
          ? "url(#accentFill)"
          : "url(#magentaFill)";
    return [
      pathEl(bevelPath(bx, by + translate, bw, bh, 14), {
        fill,
        stroke: accent,
        "stroke-width": mode === "hover" ? 2.2 : 1.5,
        filter: mode === "hover" ? "url(#glow)" : mode === "pressed" ? "url(#glowMagenta)" : undefined,
      }),
      rect(bx + 18, by + 18 + translate, bw * 0.44, 10, {
        rx: 5,
        fill: C.white,
        opacity: 0.85,
      }),
      rect(bx + 18, by + 36 + translate, bw * 0.22, 8, {
        rx: 4,
        fill: accent,
        opacity: 0.8,
      }),
      dotRow(bx + bw - 54, by + bh / 2 + translate, 3, accent, 10, mode === "pressed" ? 2 : 1),
    ].join("");
  };

  const content = [
    button(x + 34, y + 40, width - 68, 70, C.cyan, "normal"),
    button(x + 34, y + 132, width - 68, 70, C.cyan, "hover"),
    button(x + 34, y + 226, width - 68, 70, C.magenta, "pressed"),
  ].join("");

  return panel(x, y, width, height, C.cyan, 20, content);
}

function inputShowcase(x, y, width, height) {
  const field = (fx, fy, fw, fh, accent, fill, glow = false) =>
    [
      pathEl(bevelPath(fx, fy, fw, fh, 12), {
        fill,
        stroke: accent,
        "stroke-width": 1.4,
        filter: glow ? "url(#glow)" : undefined,
      }),
      rect(fx + 18, fy + 17, fw * 0.42, 9, {
        rx: 4,
        fill: C.blue,
        opacity: 0.42,
      }),
      rect(fx + fw - 52, fy + 14, 18, 18, {
        rx: 5,
        fill: accent,
        opacity: 0.9,
      }),
    ].join("");

  const multi = [
    pathEl(bevelPath(x + 28, y + 176, width - 56, 92, 12), {
      fill: "rgba(9,19,33,0.88)",
      stroke: C.borderStrong,
      "stroke-width": 1.4,
    }),
    slotBars(x + 48, y + 198, width - 120, [0.72, 0.62, 0.5], C.white, 12, 8),
  ].join("");

  return panel(
    x,
    y,
    width,
    height,
    C.magenta,
    18,
    [
      field(x + 28, y + 36, width - 56, 46, C.borderStrong, "rgba(9,19,33,0.88)"),
      field(x + 28, y + 98, width - 56, 46, C.cyan, "rgba(9,22,36,0.92)", true),
      field(x + 28, y + 160, width - 56, 46, C.yellow, "rgba(18,22,18,0.92)"),
      multi,
    ].join("")
  );
}

function toggleShowcase(x, y, width, height) {
  const toggle = (tx, ty, accent, on, hover = false) => [
    rect(tx, ty, 110, 48, {
      rx: 24,
      fill: on ? "url(#accentFill)" : "rgba(10,18,30,0.95)",
      stroke: on ? accent : C.borderStrong,
      "stroke-width": 1.6,
      filter: hover ? "url(#glow)" : undefined,
    }),
    circle(tx + (on ? 78 : 32), ty + 24, 17, {
      fill: on ? C.white : C.muted,
      filter: hover || on ? "url(#softGlow)" : undefined,
    }),
  ].join("");

  const parts = [
    toggle(x + 34, y + 56, C.cyan, false),
    toggle(x + 34, y + 130, C.cyan, true),
    toggle(x + 34, y + 204, C.yellow, true, true),
    rect(x + 176, y + 58, 82, 44, {
      rx: 14,
      fill: "rgba(10,18,30,0.9)",
      stroke: C.borderStrong,
      "stroke-width": 1.2,
    }),
    dotRow(x + 198, y + 80, 4, C.magenta, 14, 2),
    rect(x + 176, y + 132, 82, 44, {
      rx: 14,
      fill: "url(#magentaFill)",
      stroke: C.magenta,
      "stroke-width": 1.5,
      filter: "url(#glowMagenta)",
    }),
    dotRow(x + 198, y + 154, 4, C.white, 14, 1),
  ].join("");

  return panel(x, y, width, height, C.yellow, 18, parts);
}

function sliderShowcase(x, y, width, height) {
  const slider = (sx, sy, sw, accent, stops, knobX) => [
    rect(sx, sy, sw, 8, { rx: 4, fill: C.borderStrong, opacity: 0.7 }),
    rect(sx, sy, knobX, 8, { rx: 4, fill: accent, filter: "url(#glow)" }),
    circle(sx + knobX, sy + 4, 14, {
      fill: C.white,
      stroke: accent,
      "stroke-width": 3,
      filter: "url(#softGlow)",
    }),
    Array.from({ length: stops }, (_, index) =>
      circle(sx + (sw / (stops - 1)) * index, sy + 4, 2.8, {
        fill: accent,
        opacity: 0.7,
      })
    ).join(""),
  ].join("");

  const dual = [
    rect(x + 48, y + 170, width - 96, 10, { rx: 5, fill: C.borderStrong, opacity: 0.7 }),
    rect(x + 48, y + 170, width * 0.3, 10, { rx: 5, fill: C.cyan, filter: "url(#glow)" }),
    rect(x + 48 + width * 0.3, y + 170, width * 0.22, 10, {
      rx: 5,
      fill: C.magenta,
      filter: "url(#glowMagenta)",
    }),
    circle(x + 48 + width * 0.3, y + 175, 15, {
      fill: C.white,
      stroke: C.cyan,
      "stroke-width": 3,
    }),
    circle(x + 48 + width * 0.52, y + 175, 15, {
      fill: C.white,
      stroke: C.magenta,
      "stroke-width": 3,
    }),
  ].join("");

  return panel(
    x,
    y,
    width,
    height,
    C.cyan,
    22,
    [
      slider(x + 48, y + 62, width - 96, C.cyan, 5, width * 0.44),
      slider(x + 48, y + 116, width - 96, C.yellow, 9, width * 0.62),
      dual,
      rect(x + width - 180, y + 46, 106, 52, {
        rx: 14,
        fill: "rgba(11,20,34,0.82)",
        stroke: C.borderStrong,
        "stroke-width": 1.2,
      }),
      dotRow(x + width - 152, y + 73, 5, C.cyan, 14, 3),
    ].join("")
  );
}

function iconGrid(x, y, width, height) {
  const glyphs = [
    { fn: gearGlyph, accent: C.cyan },
    { fn: userGlyph, accent: C.magenta },
    { fn: mapGlyph, accent: C.cyan },
    { fn: boxGlyph, accent: C.yellow },
    { fn: warningGlyph, accent: C.yellow },
    { fn: crosshairGlyph, accent: C.cyan },
    { fn: boltGlyph, accent: C.magenta },
    { fn: gearGlyph, accent: C.cyan },
    { fn: userGlyph, accent: C.blue },
  ];
  const tileSize = 102;
  const cols = 3;
  const gapX = 22;
  const gapY = 20;
  const startX = x + 34;
  const startY = y + 42;
  const tiles = glyphs
    .map(({ fn, accent }, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      return iconTile(
        startX + col * (tileSize + gapX),
        startY + row * (tileSize + gapY),
        tileSize,
        accent,
        fn
      );
    })
    .join("");

  const sideCluster = [
    panel(x + width - 254, y + 42, 200, 132, C.magenta, 16, ""),
    dotRow(x + width - 214, y + 108, 8, C.magenta, 16, 4),
    rect(x + width - 216, y + 70, 124, 12, { rx: 6, fill: C.white, opacity: 0.84 }),
    rect(x + width - 216, y + 88, 74, 10, { rx: 5, fill: C.magenta, opacity: 0.8 }),
    panel(x + width - 254, y + 196, 200, 140, C.cyan, 16, ""),
    slotBars(x + width - 216, y + 228, 124, [0.78, 0.56, 0.88, 0.42], C.blue, 12, 8),
  ].join("");

  return panel(x, y, width, height, C.cyan, 20, tiles + sideCluster);
}

function avatars(x, y, width, height) {
  const avatarFrame = (ax, ay, aw, ah, accent, shape) => {
    const frame =
      shape === "circle"
        ? circle(ax + aw / 2, ay + ah / 2, Math.min(aw, ah) * 0.34, {
            fill: "rgba(11,24,39,0.82)",
            stroke: accent,
            "stroke-width": 3,
            filter: "url(#glow)",
          })
        : shape === "hex"
          ? pathEl(
              [
                `M ${ax + aw * 0.28} ${ay + 18}`,
                `H ${ax + aw * 0.72}`,
                `L ${ax + aw - 18} ${ay + ah * 0.5}`,
                `L ${ax + aw * 0.72} ${ay + ah - 18}`,
                `H ${ax + aw * 0.28}`,
                `L ${ax + 18} ${ay + ah * 0.5}`,
                "Z",
              ].join(" "),
              {
                fill: "rgba(11,24,39,0.82)",
                stroke: accent,
                "stroke-width": 3,
                filter: "url(#glow)",
              }
            )
          : pathEl(bevelPath(ax + 10, ay + 10, aw - 20, ah - 20, 24), {
              fill: "rgba(11,24,39,0.82)",
              stroke: accent,
              "stroke-width": 3,
              filter: "url(#glowMagenta)",
            });

    const silhouette = [
      circle(ax + aw / 2, ay + ah * 0.4, 26, {
        fill: accent,
        opacity: 0.75,
        filter: "url(#softGlow)",
      }),
      pathEl(
        [
          `M ${ax + aw * 0.28} ${ay + ah * 0.76}`,
          `Q ${ax + aw / 2} ${ay + ah * 0.5} ${ax + aw * 0.72} ${ay + ah * 0.76}`,
        ].join(" "),
        {
          fill: "none",
          stroke: accent,
          "stroke-width": 7,
          "stroke-linecap": "round",
          filter: "url(#softGlow)",
          opacity: 0.9,
        }
      ),
      dotRow(ax + aw / 2 - 18, ay + ah - 38, 3, C.white, 18, 1),
    ].join("");

    return panel(ax, ay, aw, ah, accent, 18, frame + silhouette);
  };

  return panel(
    x,
    y,
    width,
    height,
    C.magenta,
    20,
    [
      avatarFrame(x + 28, y + 34, 160, 128, C.cyan, "circle"),
      avatarFrame(x + 206, y + 34, 160, 128, C.yellow, "hex"),
      avatarFrame(x + 384, y + 34, 160, 128, C.magenta, "clip"),
      panel(x + 28, y + 186, width - 56, 136, C.blue, 16, ""),
      slotBars(x + 54, y + 220, 160, [0.76, 0.58], C.white, 12, 10),
      slotBars(x + 260, y + 220, 120, [0.44, 0.72, 0.36], C.magenta, 12, 10),
      dotRow(x + width - 192, y + 252, 7, C.cyan, 16, 4),
      circle(x + width - 162, y + 252, 24, {
        fill: C.yellow,
        opacity: 0.82,
        filter: "url(#glowYellow)",
      }),
    ].join("")
  );
}

function tagSet(x, y, width, height) {
  const tag = (tx, ty, tw, th, accent, fill = "rgba(11,24,39,0.84)") =>
    [
      pathEl(bevelPath(tx, ty, tw, th, 12), {
        fill,
        stroke: accent,
        "stroke-width": 1.5,
        filter: accent === C.yellow ? "url(#glowYellow)" : "url(#softGlow)",
      }),
      rect(tx + 14, ty + 10, tw * 0.38, 8, {
        rx: 4,
        fill: C.white,
        opacity: 0.78,
      }),
      circle(tx + tw - 18, ty + th / 2, 4, {
        fill: accent,
        filter: accent === C.yellow ? "url(#glowYellow)" : "url(#softGlow)",
      }),
    ].join("");

  const cluster = [
    tag(x + 28, y + 40, 170, 42, C.cyan),
    tag(x + 216, y + 40, 184, 42, C.magenta),
    tag(x + 420, y + 40, 170, 42, C.yellow, "rgba(24,24,16,0.92)"),
    tag(x + 28, y + 98, 128, 34, C.blue),
    tag(x + 170, y + 98, 138, 34, C.cyan),
    tag(x + 322, y + 98, 142, 34, C.magenta),
    tag(x + 478, y + 98, 112, 34, C.yellow, "rgba(24,24,16,0.92)"),
    panel(x + 28, y + 156, width - 56, 112, C.magenta, 14, ""),
    dotRow(x + 68, y + 212, 10, C.magenta, 16, 3),
    slotBars(x + 260, y + 188, 160, [0.86, 0.58, 0.72], C.white, 12, 8),
  ].join("");

  return panel(x, y, width, height, C.magenta, 18, cluster);
}

function progressSet(x, y, width, height) {
  const radial = (cx, cy, r, accent, pct) => {
    const circumference = 2 * Math.PI * r;
    const dash = circumference * pct;
    return [
      circle(cx, cy, r, {
        fill: "none",
        stroke: C.borderStrong,
        "stroke-width": 10,
        opacity: 0.65,
      }),
      circle(cx, cy, r, {
        fill: "none",
        stroke: accent,
        "stroke-width": 10,
        "stroke-dasharray": `${dash} ${circumference - dash}`,
        "stroke-linecap": "round",
        transform: `rotate(-90 ${cx} ${cy})`,
        filter: accent === C.yellow ? "url(#glowYellow)" : "url(#glow)",
      }),
      circle(cx, cy, 5, {
        fill: accent,
        filter: accent === C.yellow ? "url(#glowYellow)" : "url(#glow)",
      }),
    ].join("");
  };

  const bars = [
    sliderProgress(x + 42, y + 50, width - 84, 18, C.cyan, 0.74),
    sliderProgress(x + 42, y + 92, width - 84, 14, C.magenta, 0.52, true),
    sliderProgress(x + 42, y + 132, width - 84, 8, C.yellow, 0.88),
    radial(x + 126, y + 224, 46, C.cyan, 0.68),
    radial(x + 252, y + 224, 46, C.magenta, 0.45),
    radial(x + 378, y + 224, 46, C.yellow, 0.82),
    panel(x + width - 232, y + 168, 182, 112, C.cyan, 14, ""),
    dotRow(x + width - 194, y + 224, 8, C.cyan, 16, 5),
    rect(x + width - 194, y + 196, 120, 10, { rx: 5, fill: C.white, opacity: 0.8 }),
  ].join("");

  return panel(x, y, width, height, C.cyan, 18, bars);
}

function sliderProgress(x, y, width, height, accent, pct, segmented = false) {
  const segmentCount = segmented ? 9 : 1;
  const segmentGap = segmented ? 8 : 0;
  const segmentWidth = segmented ? (width - segmentGap * (segmentCount - 1)) / segmentCount : width;
  const segments = Array.from({ length: segmentCount }, (_, index) => {
    const sx = x + index * (segmentWidth + segmentGap);
    const active = segmented ? index < Math.round(segmentCount * pct) : true;
    return rect(sx, y, segmentWidth, height, {
      rx: height / 2,
      fill: segmented ? (active ? accent : C.borderStrong) : C.borderStrong,
      opacity: segmented ? (active ? 0.96 : 0.5) : 0.8,
      filter: segmented && active ? "url(#softGlow)" : undefined,
    });
  }).join("");
  const activeWidth = segmented ? 0 : width * pct;
  return [
    rect(x, y, width, height, {
      rx: height / 2,
      fill: C.borderStrong,
      opacity: 0.5,
    }),
    segmented
      ? segments
      : rect(x, y, activeWidth, height, {
          rx: height / 2,
          fill: accent,
          filter: accent === C.yellow ? "url(#glowYellow)" : "url(#softGlow)",
        }),
  ].join("");
}

function infoCard(x, y, width, height) {
  return panel(
    x,
    y,
    width,
    height,
    C.cyan,
    20,
    [
      rect(x + 28, y + 28, width * 0.34, 126, {
        rx: 18,
        fill: "rgba(18,34,52,0.95)",
        stroke: C.cyan,
        "stroke-width": 1.2,
      }),
      circle(x + 118, y + 90, 38, {
        fill: C.cyan,
        opacity: 0.18,
        stroke: C.cyan,
        "stroke-width": 2,
        filter: "url(#glow)",
      }),
      slotBars(x + 196, y + 52, width * 0.34, [0.62, 0.84, 0.46], C.white, 16, 10),
      chip(x + 34, y + 176, 150, 40, C.magenta, 0.58),
      chip(x + 198, y + 176, 168, 40, C.cyan, 0.72),
      chip(x + 380, y + 176, 128, 40, C.yellow, 0.36),
      rect(x + width - 168, y + 34, 108, 108, {
        rx: 16,
        fill: "rgba(15,29,45,0.88)",
        stroke: C.magenta,
        "stroke-width": 1.4,
      }),
      dotRow(x + width - 146, y + 84, 6, C.magenta, 14, 3),
    ].join("")
  );
}

function profileCard(x, y, width, height) {
  return panel(
    x,
    y,
    width,
    height,
    C.magenta,
    20,
    [
      pathEl(bevelPath(x + 38, y + 34, 188, 188, 28), {
        fill: "rgba(16,28,44,0.9)",
        stroke: C.magenta,
        "stroke-width": 2.2,
        filter: "url(#glowMagenta)",
      }),
      circle(x + 132, y + 104, 38, {
        fill: C.magenta,
        opacity: 0.2,
        stroke: C.magenta,
        "stroke-width": 2,
      }),
      pathEl(
        [`M ${x + 88} ${y + 162}`, `Q ${x + 132} ${y + 112} ${x + 176} ${y + 162}`].join(" "),
        {
          fill: "none",
          stroke: C.magenta,
          "stroke-width": 8,
          "stroke-linecap": "round",
        }
      ),
      slotBars(x + 268, y + 50, width - 334, [0.76, 0.6, 0.84, 0.52], C.white, 14, 10),
      chip(x + 268, y + 168, 150, 42, C.cyan, 0.44),
      chip(x + 434, y + 168, 158, 42, C.yellow, 0.62),
      chip(x + 608, y + 168, 128, 42, C.magenta, 0.54),
      rect(x + width - 160, y + 34, 94, 188, {
        rx: 18,
        fill: "rgba(12,24,38,0.86)",
        stroke: C.cyan,
        "stroke-width": 1.2,
      }),
      dotRow(x + width - 128, y + 72, 4, C.cyan, 16, 2),
      slotBars(x + width - 138, y + 110, 54, [0.72, 0.48, 0.9], C.cyan, 12, 8),
    ].join("")
  );
}

function timelineWide(x, y, width, height) {
  const startX = x + 72;
  const endX = x + width - 72;
  const cy = y + 82;
  const nodes = [0.06, 0.32, 0.58, 0.84];
  const points = nodes.map((pct) => startX + (endX - startX) * pct);
  const lineBase = line(startX, cy, endX, cy, {
    stroke: C.borderStrong,
    "stroke-width": 3,
    "stroke-linecap": "round",
  });
  const glowLine = line(startX, cy, points[2], cy, {
    stroke: C.cyan,
    "stroke-width": 3,
    "stroke-linecap": "round",
    filter: "url(#glow)",
  });
  const marks = points
    .map((px, index) => [
      circle(px, cy, index === 1 ? 15 : 12, {
        fill: index === 1 ? C.magenta : C.bgSoft,
        stroke: index === 1 ? C.magenta : C.cyan,
        "stroke-width": 3,
        filter: index === 1 ? "url(#glowMagenta)" : "url(#softGlow)",
      }),
      slotBars(px - 34, cy + 34, 82, [0.72, 0.48], index === 1 ? C.magenta : C.white, 10, 8),
    ].join(""))
    .join("");
  return panel(x, y, width, height, C.cyan, 20, lineBase + glowLine + marks);
}

function timelineVertical(x, y, width, height) {
  const cx = x + 86;
  const top = y + 50;
  const bottom = y + height - 52;
  const nodeYs = [0.08, 0.34, 0.6, 0.84].map((pct) => top + (bottom - top) * pct);
  const axis = line(cx, top, cx, bottom, {
    stroke: C.borderStrong,
    "stroke-width": 3,
    "stroke-linecap": "round",
  });
  const active = line(cx, top, cx, nodeYs[2], {
    stroke: C.magenta,
    "stroke-width": 3,
    "stroke-linecap": "round",
    filter: "url(#glowMagenta)",
  });
  const entries = nodeYs
    .map((py, index) => [
      circle(cx, py, index === 2 ? 14 : 11, {
        fill: index === 2 ? C.yellow : C.bgSoft,
        stroke: index === 2 ? C.yellow : C.cyan,
        "stroke-width": 3,
        filter: index === 2 ? "url(#glowYellow)" : "url(#softGlow)",
      }),
      slotBars(cx + 38, py - 18, width - 160, [0.72, 0.44], C.white, 10, 8),
      rect(cx + 38, py + 18, (width - 160) * 0.64, 6, {
        rx: 3,
        fill: index === 2 ? C.yellow : C.cyan,
        opacity: 0.66,
      }),
    ].join(""))
    .join("");
  return panel(x, y, width, height, C.magenta, 20, axis + active + entries);
}

function notifications(x, y, width, height) {
  const popup = (px, py, pw, ph, accent, icon) =>
    [
      pathEl(bevelPath(px, py, pw, ph, 16), {
        fill: accent === C.yellow ? "rgba(24,24,16,0.92)" : "rgba(12,23,38,0.9)",
        stroke: accent,
        "stroke-width": 1.8,
        filter:
          accent === C.yellow
            ? "url(#glowYellow)"
            : accent === C.magenta
              ? "url(#glowMagenta)"
              : "url(#softGlow)",
      }),
      rect(px + 22, py + 18, 46, 46, {
        rx: 12,
        fill: "rgba(10,18,30,0.92)",
        stroke: accent,
        "stroke-width": 1.2,
      }),
      icon(px + 31, py + 27, 28, accent),
      slotBars(px + 84, py + 24, pw - 128, [0.76, 0.58, 0.34], C.white, 10, 8),
      dotRow(px + pw - 52, py + ph - 24, 3, accent, 10, 1),
    ].join("");

  return panel(
    x,
    y,
    width,
    height,
    C.yellow,
    20,
    [
      popup(x + 28, y + 34, 236, 122, C.cyan, crosshairGlyph),
      popup(x + 286, y + 34, 236, 122, C.magenta, boltGlyph),
      popup(x + 544, y + 34, 236, 122, C.yellow, warningGlyph),
      popup(x + 802, y + 34, 236, 122, C.cyan, gearGlyph),
    ].join("")
  );
}

function defs() {
  return [
    `<defs>`,
    `<linearGradient id="panelFill" x1="0%" y1="0%" x2="100%" y2="100%">`,
    `<stop offset="0%" stop-color="${C.panelStrong}" />`,
    `<stop offset="100%" stop-color="${C.panel}" />`,
    `</linearGradient>`,
    `<linearGradient id="accentFill" x1="0%" y1="0%" x2="100%" y2="0%">`,
    `<stop offset="0%" stop-color="${C.cyan}" stop-opacity="0.35" />`,
    `<stop offset="100%" stop-color="${C.magenta}" stop-opacity="0.22" />`,
    `</linearGradient>`,
    `<linearGradient id="magentaFill" x1="0%" y1="0%" x2="100%" y2="0%">`,
    `<stop offset="0%" stop-color="${C.magenta}" stop-opacity="0.32" />`,
    `<stop offset="100%" stop-color="${C.cyan}" stop-opacity="0.14" />`,
    `</linearGradient>`,
    `<linearGradient id="warnFill" x1="0%" y1="0%" x2="100%" y2="0%">`,
    `<stop offset="0%" stop-color="${C.yellow}" stop-opacity="0.3" />`,
    `<stop offset="100%" stop-color="${C.magenta}" stop-opacity="0.12" />`,
    `</linearGradient>`,
    `<filter id="glow" x="-50%" y="-50%" width="200%" height="200%">`,
    `<feGaussianBlur stdDeviation="4" result="blur" />`,
    `<feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>`,
    `</filter>`,
    `<filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">`,
    `<feGaussianBlur stdDeviation="2.4" result="blur" />`,
    `<feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>`,
    `</filter>`,
    `<filter id="glowMagenta" x="-50%" y="-50%" width="200%" height="200%">`,
    `<feGaussianBlur stdDeviation="5" result="blur" />`,
    `<feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 0.45 0 0 0  0 0 1 0 0  0 0 0 1 0" />`,
    `<feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>`,
    `</filter>`,
    `<filter id="glowYellow" x="-50%" y="-50%" width="200%" height="200%">`,
    `<feGaussianBlur stdDeviation="5" result="blur" />`,
    `<feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 0.25 0 0  0 0 0 1 0" />`,
    `<feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>`,
    `</filter>`,
    `</defs>`,
  ].join("");
}

function background() {
  const verticals = Array.from({ length: 22 }, (_, index) =>
    line(70 + index * 68, 48, 70 + index * 68, H - 48, {
      stroke: C.cyan,
      "stroke-width": 1,
      opacity: index % 3 === 0 ? 0.08 : 0.04,
    })
  ).join("");
  const horizontals = Array.from({ length: 12 }, (_, index) =>
    line(48, 70 + index * 64, W - 48, 70 + index * 64, {
      stroke: C.cyan,
      "stroke-width": 1,
      opacity: index % 2 === 0 ? 0.05 : 0.03,
    })
  ).join("");
  const accents = [
    circle(220, 136, 120, { fill: C.cyan, opacity: 0.05, filter: "url(#glow)" }),
    circle(1360, 164, 140, { fill: C.magenta, opacity: 0.04, filter: "url(#glowMagenta)" }),
    circle(1320, 736, 160, { fill: C.cyan, opacity: 0.03, filter: "url(#glow)" }),
  ].join("");
  return [
    rect(0, 0, W, H, { fill: C.bg }),
    rect(24, 24, W - 48, H - 48, {
      fill: "none",
      stroke: C.borderStrong,
      "stroke-width": 1.2,
      rx: 20,
      opacity: 0.8,
    }),
    accents,
    verticals,
    horizontals,
  ].join("");
}

function pageTemplate(body) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">`,
    defs(),
    background(),
    body,
    `</svg>`,
  ].join("");
}

function pageOne() {
  return pageTemplate(
    [
      navBar(86, 86, 980, 122),
      segmentedNav(1098, 86, 416, 122),
      sideRail(86, 242, 154, 574),
      buttonShowcase(270, 242, 446, 344),
      inputShowcase(748, 242, 432, 344),
      toggleShowcase(1212, 242, 302, 280),
      sliderShowcase(270, 620, 1244, 196),
    ].join("")
  );
}

function pageTwo() {
  return pageTemplate(
    [
      iconGrid(86, 86, 846, 366),
      avatars(964, 86, 550, 366),
      tagSet(86, 484, 644, 330),
      progressSet(762, 484, 752, 330),
    ].join("")
  );
}

function pageThree() {
  return pageTemplate(
    [
      infoCard(86, 86, 664, 266),
      profileCard(784, 86, 730, 266),
      timelineWide(86, 392, 1044, 174),
      timelineVertical(1162, 392, 352, 422),
      notifications(86, 606, 1044, 208),
    ].join("")
  );
}

function previewHtml(files) {
  const tiles = files
    .map(
      (file) => `
        <figure class="tile">
          <img src="./${file}" alt="" />
        </figure>
      `
    )
    .join("");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Cyberpunk UI Component Atlas</title>
    <style>
      :root {
        color-scheme: dark;
        background: #060a12;
      }
      * {
        box-sizing: border-box;
      }
      body {
        margin: 0;
        min-height: 100vh;
        padding: 24px;
        display: grid;
        gap: 20px;
        background:
          radial-gradient(circle at top left, rgba(0, 220, 255, 0.08), transparent 30%),
          radial-gradient(circle at top right, rgba(255, 74, 173, 0.08), transparent 30%),
          #060a12;
      }
      .tile {
        margin: 0;
        border: 1px solid rgba(126, 167, 199, 0.28);
        border-radius: 22px;
        overflow: hidden;
        background: #0a1320;
        box-shadow: 0 22px 56px rgba(0, 0, 0, 0.38);
      }
      img {
        display: block;
        width: 100%;
        height: auto;
      }
    </style>
  </head>
  <body>
    ${tiles}
  </body>
</html>`;
}

function singlePageHtml(fileName) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Cyberpunk Atlas Plate</title>
    <style>
      :root {
        color-scheme: dark;
      }
      html, body {
        margin: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #060a12;
      }
      body {
        display: grid;
        place-items: center;
      }
      img {
        display: block;
        width: 1600px;
        height: 900px;
        object-fit: contain;
      }
    </style>
  </head>
  <body>
    <img src="./${fileName}" alt="" />
  </body>
</html>`;
}

function write(fileName, contents) {
  fs.writeFileSync(path.join(OUT_DIR, fileName), contents, "utf8");
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const pages = [
  ["cyberpunk-ui-atlas-page-1.svg", pageOne()],
  ["cyberpunk-ui-atlas-page-2.svg", pageTwo()],
  ["cyberpunk-ui-atlas-page-3.svg", pageThree()],
];

for (const [fileName, contents] of pages) {
  write(fileName, contents);
}

write(
  "index.html",
  previewHtml(pages.map(([fileName]) => fileName))
);

pages.forEach(([fileName], index) => {
  write(`page-${index + 1}.html`, singlePageHtml(fileName));
});
