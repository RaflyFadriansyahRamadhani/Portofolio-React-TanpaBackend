import { useId } from "react";

// Mega Mendung (the Cirebon cloud) drawn as vector paths, not a stock pattern.
//
// The motif is built the way it is painted: a cloud silhouette, then nested
// parallel contour lines that follow that silhouette inwards, seven blue
// gradations stepping across them, a pair of spiral "eyes" inside the cloud,
// and a thin gold line closing the outermost contour. Nothing is a raster and
// nothing is a scaled copy of a filled shape, so the lines stay parallel and
// crisp at any size.

const CLOUD =
  "M8,76 C6,52 20,34 40,32 C56,30 64,34 68,26 C72,14 88,10 100,16 C110,21 112,32 104,40 " +
  "C98,46 90,48 82,48 C90,42 98,34 104,30 C110,18 124,12 136,18 C146,23 148,34 140,42 " +
  "C148,46 158,50 168,56 C176,61 182,64 184,68 C176,77 164,80 152,77 C142,74 133,80 122,84 " +
  "C110,88 96,82 84,84 C70,87 54,90 40,88 C24,86 10,82 8,76 Z";

const BOX = { w: 202, h: 106 };

// The band alternates direction, so the cloud is also kept as a mirrored path
// (mirrored in the path data itself, which keeps clip paths and transforms
// simple and avoids relying on negative-scale groups inside a pattern).
function mirrorPath(d, width) {
  let flip = true;
  return d.replace(/-?\d+(?:\.\d+)?/g, (n) => {
    const v = parseFloat(n);
    if (flip) {
      flip = false;
      return (width - v).toFixed(1);
    }
    flip = true;
    return n;
  });
}

const CLOUD_M = mirrorPath(CLOUD, BOX.w);

// The two curls inside the cloud, drawn as open spirals. Nested copies of the
// same spiral give the concentric rings that read as the cloud's "eyes".
const EYES = [
  { cx: 68, cy: 60, r: 23, turns: 1.25, rot: Math.PI * 0.95, dir: 1 },
  { cx: 128, cy: 55, r: 20, turns: 1.25, rot: Math.PI * 0.95, dir: 1 },
];

function spiralPath({ cx, cy, r, turns, rot, dir }, inset) {
  const steps = 56;
  const pts = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const a = rot + dir * t * turns * Math.PI * 2;
    const rr = Math.max(0.6, 1.6 + (r - inset - 1.6) * t);
    pts.push(
      `${i ? "L" : "M"}${(cx + rr * Math.cos(a)).toFixed(1)},${(
        cy +
        rr * Math.sin(a)
      ).toFixed(1)}`
    );
  }
  return pts.join(" ");
}

// One cloud: contour rings + spiral eyes + gold rim, clipped to the silhouette.
function Cloud({
  clipId,
  d = CLOUD,
  lines = 6,
  step = 4.8,
  weight = 2.1,
  gold = true,
  goldWeight = 1.7,
}) {
  const rings = [];
  for (let k = lines - 1; k >= 0; k -= 1) {
    const inset = k * step;
    const tone = Math.round(((lines - 1 - k) * 6) / (lines - 1));
    rings.push(
      <path
        key={`line-${k}`}
        d={d}
        fill="none"
        stroke={`var(--batik-${tone})`}
        strokeWidth={2 * (inset + weight)}
        strokeLinejoin="round"
      />
    );
    if (inset > 0) {
      rings.push(
        <path
          key={`gap-${k}`}
          d={d}
          fill="none"
          stroke="var(--batik-gap)"
          strokeWidth={2 * inset}
          strokeLinejoin="round"
        />
      );
    }
  }

  const eyeRings = [];
  EYES.forEach((eye, i) => {
    eyeRings.push(
      <circle
        key={`eye-bg-${i}`}
        cx={eye.cx}
        cy={eye.cy}
        r={eye.r + 1.9}
        fill="var(--batik-gap)"
      />
    );
    [0, 1, 2].forEach((n) => {
      const inset = n * 6.5;
      if (eye.r - inset < 3) return;
      eyeRings.push(
        <path
          key={`eye-${i}-${n}`}
          d={spiralPath(eye, inset)}
          fill="none"
          stroke={`var(--batik-${Math.min(6, 4 + n)})`}
          strokeWidth={weight * 0.85}
          strokeLinecap="round"
        />
      );
    });
  });

  return (
    <>
      <clipPath id={clipId}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        {rings}
        {eyeRings}
      </g>
      {gold && (
        <path
          d={d}
          fill="none"
          stroke="var(--batik-gold)"
          strokeWidth={goldWeight}
          strokeLinejoin="round"
        />
      )}
    </>
  );
}

// Efek timbul (emboss). Motif digambar tiga kali: dua salinan berupa siluet
// penuh yang digeser sedikit ke arah berlawanan, satu berwarna terang di sisi
// yang kena cahaya dan satu gelap di sisi bayangan, lalu motif aslinya
// menutup di atasnya. Yang kelihatan cuma sepotong tipis di tepi tiap awan,
// tapi itu yang bikin motifnya terasa terangkat dari halaman.
//
// Semuanya path SVG biasa: tanpa filter, tanpa blend mode, tanpa animasi
// tambahan. Justru itu yang bikin aman di Safari dan iPhone, karena tidak
// bergantung pada fitur yang bisa diam-diam tidak jalan di WebKit.
const GESER_TIMBUL = 2.4;

function Timbul({ clipId, ...props }) {
  const d = props.d || CLOUD;
  const geser = (x, y) => `translate(${x * GESER_TIMBUL} ${y * GESER_TIMBUL})`;
  return (
    <>
      {/* Bayangan di luar tepi, ke arah kanan bawah */}
      <path d={d} fill="var(--batik-timbul-gelap)" transform={geser(1, 1)} />
      {/* Cahaya di luar tepi, ke arah kiri atas */}
      <path d={d} fill="var(--batik-timbul-terang)" transform={geser(-1, -1)} />
      <Cloud clipId={clipId} {...props} />
      {/* Garis tipis di dalam tepi: sisi yang menjauh dari cahaya jadi gelap,
          sisi yang menghadap cahaya jadi terang. Ini yang bikin motifnya
          kebaca sebagai relief, bukan cuma punya bayangan. */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d={d}
          fill="none"
          stroke="var(--batik-timbul-gelap)"
          strokeWidth="3.2"
          strokeLinejoin="round"
          transform={geser(1, 1)}
        />
        <path
          d={d}
          fill="none"
          stroke="var(--batik-timbul-terang)"
          strokeWidth="2.2"
          strokeLinejoin="round"
          transform={geser(-1, -1)}
        />
      </g>
    </>
  );
}

// Pita motif bisa digeser ke kiri terus-menerus. Ubinnya disusun dua kali
// selebar satu putaran, lalu jalurnya digeser tepat satu putaran oleh CSS,
// jadi ujung dan pangkalnya bertemu tanpa sambungan kelihatan.
//
// Digeser lewat CSS transform, bukan SMIL <animateTransform> pada
// patternTransform: Safari (termasuk semua browser di iPhone) tidak
// memutar animasi patternTransform, jadi pitanya diam di sana.
const LEBAR_UBIN_STRIP = 216;
const UBIN_PER_PUTARAN = 12;
const PUTARAN_PIKSEL = LEBAR_UBIN_STRIP * UBIN_PER_PUTARAN;

export default function BatikMotif({
  id,
  variant = "band",
  className = "",
  style,
  drift = false,
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const base = id || `batik-${variant}`;
  const cid = (n) => `${base}-${uid}-${n}`;

  // A thin batik rule used between sections, in place of a plain hairline.
  if (variant === "divider") {
    return (
      <svg aria-hidden="true" className={className} style={style}>
        <defs>
          <pattern id={base} width="236" height="64" patternUnits="userSpaceOnUse">
            <g transform="translate(8 5) scale(0.6)">
              <Timbul clipId={cid(0)} lines={4} step={8} weight={3} gold={false} />
            </g>
            <g transform="translate(236 5) scale(0.6)">
              <Timbul clipId={cid(1)} d={CLOUD_M} lines={4} step={8} weight={3} gold={false} />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${base})`} />
      </svg>
    );
  }

  // The stronger border strips: one row of full clouds, gold rim included.
  if (variant === "strip" || variant === "stripFoot") {
    const ubin = Array.from({ length: UBIN_PER_PUTARAN * 2 }, (_, i) => i);
    return (
      <svg aria-hidden="true" className={className} style={style}>
        <g
          className={drift ? "batik-geser" : undefined}
          style={drift ? { "--batik-putaran": `${PUTARAN_PIKSEL}px` } : undefined}
        >
          {ubin.map((i) => (
            <g
              key={i}
              transform={`translate(${i * LEBAR_UBIN_STRIP + 8} 4) scale(0.88)`}
            >
              <Timbul clipId={cid(i)} d={i % 2 ? CLOUD_M : CLOUD} />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  // The page ground: large sparse clouds, quiet enough to read as texture.
  if (variant === "field") {
    return (
      <svg aria-hidden="true" className={className} style={style}>
        <defs>
          <pattern id={base} width="1080" height="760" patternUnits="userSpaceOnUse">
            <g transform="translate(20 40) scale(2.3)">
              <Timbul clipId={cid(0)} gold={false} />
            </g>
            <g transform="translate(1060 300) scale(2.1)">
              <Timbul clipId={cid(1)} d={CLOUD_M} gold={false} />
            </g>
            <g transform="translate(210 560) scale(2.2)">
              <Timbul clipId={cid(2)} gold={false} />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${base})`} />
      </svg>
    );
  }

  // A single cluster anchored to a corner of the hero.
  if (variant === "hero") {
    return (
      <svg
        aria-hidden="true"
        className={className}
        viewBox="0 0 560 340"
        preserveAspectRatio="xMaxYMax slice"
        style={style}
      >
        <defs>
          <clipPath id={cid(9)}>
            <rect width="560" height="340" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${cid(9)})`}>
          <g transform="translate(30 40) scale(1.9)">
            <Timbul clipId={cid(0)} />
          </g>
          <g transform="translate(330 -20) scale(1.35)">
            <Timbul clipId={cid(1)} />
          </g>
          <g transform="translate(180 190) scale(1.6)">
            <Timbul clipId={cid(2)} />
          </g>
        </g>
      </svg>
    );
  }

  // Generic band fallback.
  return (
    <svg aria-hidden="true" className={className} style={style}>
      <defs>
        <pattern id={base} width="330" height="200" patternUnits="userSpaceOnUse">
          <g transform="translate(0 10) scale(0.9)">
            <Cloud clipId={cid(0)} />
          </g>
          <g transform="translate(330 110) scale(0.9)">
            <Cloud clipId={cid(1)} d={CLOUD_M} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${base})`} />
    </svg>
  );
}
