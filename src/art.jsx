import React from "react";

/* ---------- little hand-drawn style stickers (all SVG, no images) ---------- */

export function Bow({ main = "#8E1B2E", dark = "#5A0E1D", light = "#C23C55", className, style }) {
  const id = "bw" + main.slice(1);
  return (
    <svg className={className} style={style} viewBox="0 0 160 100" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset=".5" stopColor={main} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <path d="M74 50C68 64 58 80 42 95L58 91L64 100C73 84 81 68 87 52Z" fill={dark} />
      <path d="M86 50C92 64 102 80 118 95L102 91L96 100C87 84 79 68 73 52Z" fill={dark} />
      <g id={id + "L"}>
        <path d="M78 46C68 20 34 4 15 18C0 30 6 64 32 68C52 70 70 56 78 49Z" fill={`url(#${id})`} />
        <path d="M71 46C58 31 34 21 21 28" stroke={light} strokeOpacity=".55" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M30 66C50 63 63 55 75 48" stroke={dark} strokeOpacity=".45" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(160 0) scale(-1 1)">
        <path d="M78 46C68 20 34 4 15 18C0 30 6 64 32 68C52 70 70 56 78 49Z" fill={`url(#${id})`} />
        <path d="M71 46C58 31 34 21 21 28" stroke={light} strokeOpacity=".55" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M30 66C50 63 63 55 75 48" stroke={dark} strokeOpacity=".45" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <rect x="67" y="33" width="26" height="28" rx="10" fill={`url(#${id})`} />
      <path d="M73 38C77 36 83 36 87 38" stroke={light} strokeOpacity=".7" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Cherries({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="chg" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#F26A7E" />
          <stop offset=".5" stopColor="#B3122B" />
          <stop offset="1" stopColor="#64051599" />
        </radialGradient>
      </defs>
      <path d="M60 10C52 32 40 56 32 80" stroke="#4E6B30" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M60 10C67 36 80 60 88 84" stroke="#4E6B30" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M60 10C74 -1 94 5 100 20C84 26 67 22 60 10Z" fill="#668F3E" />
      <path d="M62 11C74 10 86 14 96 20" stroke="#4E6B30" strokeWidth="1.5" fill="none" />
      <circle cx="32" cy="92" r="24" fill="url(#chg)" />
      <circle cx="88" cy="96" r="24" fill="url(#chg)" />
      <ellipse cx="23" cy="83" rx="6" ry="4" fill="#fff" opacity=".55" transform="rotate(-30 23 83)" />
      <ellipse cx="79" cy="87" rx="6" ry="4" fill="#fff" opacity=".55" transform="rotate(-30 79 87)" />
    </svg>
  );
}

export function Star({ a = "#F3C9D5", b = "#D98BA6", className, style }) {
  const id = "st" + a.slice(1) + b.slice(1);
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 19 : 44;
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${50 + r * Math.cos(ang)},${52 + r * Math.sin(ang)}`;
  }).join(" ");
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".35" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <polygon points={pts} fill={`url(#${id})`} stroke={`url(#${id})`} strokeWidth="9" strokeLinejoin="round" />
      <polygon points={pts} fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" strokeLinejoin="round" transform="translate(50 52) scale(.78) translate(-50 -52)" />
    </svg>
  );
}

export function Sparkle({ color = "#fff", className, style }) {
  return (
    <svg className={className} style={style} viewBox="-50 -50 100 100" aria-hidden="true">
      <path d="M0-50C4-14 14-4 50 0 14 4 4 14 0 50-4 14-14 4-50 0-14-4-4-14 0-50Z" fill={color} />
    </svg>
  );
}

export const HEART_D = "M50 90C8 60 2 28 26 16C40 9 50 19 50 28C50 19 60 9 74 16C98 28 92 60 50 90Z";

export function Heart({ main = "#B3122B", light = "#F26A7E", dark = "#6B0818", className, style }) {
  const id = "ht" + main.slice(1) + light.slice(1);
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx=".35" cy=".28" r=".9">
          <stop offset="0" stopColor={light} />
          <stop offset=".55" stopColor={main} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <path d={HEART_D} fill={`url(#${id})`} />
      <ellipse cx="30" cy="32" rx="9" ry="5" fill="#fff" opacity=".5" transform="rotate(-35 30 32)" />
    </svg>
  );
}

export function WaxSeal({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#F6A9B8" />
          <stop offset=".6" stopColor="#E27D94" />
          <stop offset="1" stopColor="#B84F68" />
        </radialGradient>
      </defs>
      <path
        d="M50 4c8 0 11 6 18 7s13 2 16 9 3 12 7 18 6 10 2 17-8 10-9 17-8 12-15 14-12 1-19 5-13 3-19-1-12-3-18-5-12-9-14-16-4-12-7-18-6-10-2-17 8-10 9-18 8-12 15-14 12-1 19-5z"
        fill="url(#wax)"
      />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2" />
      <path d={HEART_D} transform="translate(25 27) scale(.5)" fill="#C9627B" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
    </svg>
  );
}

export function Paperclip({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 90 120" aria-hidden="true">
      <defs>
        <linearGradient id="clipg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9a9aa3" />
          <stop offset=".5" stopColor="#4d4d55" />
          <stop offset="1" stopColor="#8a8a93" />
        </linearGradient>
      </defs>
      <path d="M32 14v76a14 14 0 0 0 28 0V26a9 9 0 0 0-18 0v62" stroke="url(#clipg)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* heart shaped lace frame; children render in the middle */
export function LaceHeart({ children, className, style }) {
  const d = "M100 168C22 112 4 62 38 34C64 14 96 30 100 54C104 30 136 14 162 34C196 62 178 112 100 168Z";
  return (
    <div className={className} style={{ position: "relative", ...style }}>
      <svg viewBox="0 0 200 180" style={{ width: "100%", display: "block" }} aria-hidden="true">
        <path d={d} fill="none" stroke="#fffaf1" strokeWidth="13" strokeDasharray="0 11" strokeLinecap="round" />
        <path d={d} fill="#F7F0E6" stroke="#E9D8C4" strokeWidth="2.5" transform="translate(100 90) scale(.93) translate(-100 -90)" />
        <path d={d} fill="none" stroke="#C9A36B" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 4" transform="translate(100 90) scale(.84) translate(-100 -90)" />
      </svg>
      <div style={{ position: "absolute", inset: "22% 16% 20%", display: "grid", placeItems: "center", textAlign: "center" }}>{children}</div>
    </div>
  );
}

/* scalloped rectangle used as a frame behind photos */
export function scallopPath(w, h, nx, ny) {
  const rx = w / (2 * nx);
  const ry = h / (2 * ny);
  let d = "M0 0";
  for (let i = 0; i < nx; i++) d += ` a${rx} ${rx} 0 0 1 ${2 * rx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${ry} ${ry} 0 0 1 0 ${2 * ry}`;
  for (let i = 0; i < nx; i++) d += ` a${rx} ${rx} 0 0 1 ${-2 * rx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${ry} ${ry} 0 0 1 0 ${-2 * ry}`;
  return { d: d + "Z", rx, ry };
}

export function ScallopBG({ w = 300, h = 400, nx = 11, ny = 15, fill = "#F3C9D5", stroke = "#E3A9BA" }) {
  const { d, rx, ry } = scallopPath(w, h, nx, ny);
  return (
    <svg
      viewBox={`${-ry} ${-rx} ${w + 2 * ry} ${h + 2 * rx}`}
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      aria-hidden="true"
    >
      <path d={d} fill={fill} stroke={stroke} strokeWidth="2" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" transform={`translate(${w / 2} ${h / 2}) scale(.955) translate(${-w / 2} ${-h / 2})`} />
    </svg>
  );
}

/* ---------- the cake ---------- */
function dripPath(x0, x1, y, n, depths) {
  const r = (x1 - x0) / (2 * n);
  let d = `M${x0} ${y - 14} H${x1} V${y}`;
  for (let i = 0; i < n; i++) {
    const dep = depths[i % depths.length];
    d += ` a${r} ${r + dep} 0 0 1 ${-2 * r} 0`;
  }
  return d + "Z";
}

export function Cake({ lit, onClick }) {
  const candles = [136, 158, 180, 202, 224];
  return (
    <svg viewBox="0 0 360 430" className="cake-svg" onClick={onClick} role="img" aria-label="A birthday cake with candles">
      <defs>
        <linearGradient id="cakeA" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#EFD9C4" />
          <stop offset=".35" stopColor="#FFFAF1" />
          <stop offset=".75" stopColor="#FBF1E3" />
          <stop offset="1" stopColor="#E8CFB8" />
        </linearGradient>
        <linearGradient id="frost" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8D5DF" />
          <stop offset="1" stopColor="#EFB3C4" />
        </linearGradient>
        <linearGradient id="ribbonG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A5273D" />
          <stop offset="1" stopColor="#6E1124" />
        </linearGradient>
        <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#EBD9CB" />
        </linearGradient>
        <linearGradient id="candleA" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F3C9D5" />
          <stop offset=".5" stopColor="#FFF6EC" />
          <stop offset="1" stopColor="#E7B2C2" />
        </linearGradient>
        <radialGradient id="flameG" cx=".5" cy=".75" r=".7">
          <stop offset="0" stopColor="#FFF6C8" />
          <stop offset=".5" stopColor="#FFC85A" />
          <stop offset="1" stopColor="#F28A2E" />
        </radialGradient>
        <radialGradient id="glowG" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#FFD98A" stopOpacity=".75" />
          <stop offset="1" stopColor="#FFD98A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cherryG" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#F26A7E" />
          <stop offset=".5" stopColor="#B3122B" />
          <stop offset="1" stopColor="#640515" />
        </radialGradient>
      </defs>

      {/* stand */}
      <ellipse cx="180" cy="414" rx="150" ry="11" fill="#3E2624" opacity=".14" />
      <path d="M160 386C164 396 160 404 150 408H210C200 404 196 396 200 386Z" fill="url(#plate)" stroke="#E6CFC0" />
      <ellipse cx="180" cy="409" rx="62" ry="6" fill="url(#plate)" stroke="#E6CFC0" />
      <ellipse cx="180" cy="376" rx="170" ry="15" fill="url(#plate)" stroke="#E6CFC0" />
      <ellipse cx="180" cy="372" rx="160" ry="11" fill="#FFFDF8" stroke="#F3C9D5" strokeWidth="2" />

      {/* bottom tier */}
      <rect x="46" y="266" width="268" height="108" rx="16" fill="url(#cakeA)" />
      <path d={dripPath(46, 314, 290, 12, [6, 16, 4, 12, 8, 18])} fill="url(#frost)" />
      <rect x="46" y="330" width="268" height="20" fill="url(#ribbonG)" />
      <rect x="46" y="333" width="268" height="1.5" fill="#E9C58F" opacity=".8" />
      <rect x="46" y="345.5" width="268" height="1.5" fill="#E9C58F" opacity=".8" />
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={60 + i * 16.4} cy={366} r="4.6" fill="#FFFAF1" stroke="#EBD3BF" strokeWidth=".8" />
      ))}

      {/* top tier */}
      <rect x="92" y="186" width="176" height="86" rx="14" fill="url(#cakeA)" />
      <path d={dripPath(92, 268, 208, 9, [5, 14, 4, 11, 7])} fill="url(#frost)" />
      <rect x="92" y="240" width="176" height="14" fill="url(#ribbonG)" />
      <rect x="92" y="242" width="176" height="1.2" fill="#E9C58F" opacity=".8" />
      <rect x="92" y="251" width="176" height="1.2" fill="#E9C58F" opacity=".8" />
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={104 + i * 15.2} cy={264} r="4" fill="#FFFAF1" stroke="#EBD3BF" strokeWidth=".8" />
      ))}

      {/* cherries on the top tier */}
      {[110, 250].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 186C${x + (i ? -4 : 4)} 176 ${x + (i ? -8 : 8)} 168 ${x + (i ? -10 : 10)} 164`} stroke="#4E6B30" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx={x} cy={192} r="11" fill="url(#cherryG)" />
          <ellipse cx={x - 4} cy={188} rx="3" ry="2" fill="#fff" opacity=".55" />
        </g>
      ))}

      {/* bow on the bottom tier */}
      <svg x="140" y="316" width="80" height="50" viewBox="0 0 160 100">
        <path d="M74 50C68 64 58 80 42 95L58 91L64 100C73 84 81 68 87 52Z" fill="#F3C9D5" />
        <path d="M86 50C92 64 102 80 118 95L102 91L96 100C87 84 79 68 73 52Z" fill="#F3C9D5" />
        <path d="M78 46C68 20 34 4 15 18C0 30 6 64 32 68C52 70 70 56 78 49Z" fill="#F8D5DF" stroke="#E7A9BC" strokeWidth="2" />
        <g transform="translate(160 0) scale(-1 1)">
          <path d="M78 46C68 20 34 4 15 18C0 30 6 64 32 68C52 70 70 56 78 49Z" fill="#F8D5DF" stroke="#E7A9BC" strokeWidth="2" />
        </g>
        <rect x="67" y="33" width="26" height="28" rx="10" fill="#F3C9D5" stroke="#E7A9BC" strokeWidth="2" />
      </svg>

      {/* candles */}
      {candles.map((x, i) => (
        <g key={x}>
          <rect x={x - 4.5} y="140" width="9" height="48" rx="2.5" fill="url(#candleA)" />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M${x - 4.5} ${150 + k * 11}l9 -6`} stroke="#B3122B" strokeOpacity=".65" strokeWidth="2.2" />
          ))}
          <line x1={x} y1="140" x2={x} y2="133" stroke="#4a3434" strokeWidth="1.6" strokeLinecap="round" />
          <g className={`flame ${lit ? "on" : "off"}`} style={{ transformOrigin: `${x}px 134px`, animationDelay: `${i * 0.13}s` }}>
            <circle cx={x} cy="122" r="17" fill="url(#glowG)" />
            <path d={`M${x} 104C${x + 7} 113 ${x + 8} 122 ${x} 134C${x - 8} 122 ${x - 7} 113 ${x} 104Z`} fill="url(#flameG)" />
            <path d={`M${x} 116C${x + 3} 121 ${x + 3} 126 ${x} 131C${x - 3} 126 ${x - 3} 121 ${x} 116Z`} fill="#FFFBEA" opacity=".9" />
          </g>
          <path
            className={`smoke ${lit ? "" : "go"}`}
            style={{ animationDelay: `${i * 0.12}s` }}
            d={`M${x} 130C${x - 7} 118 ${x + 7} 108 ${x} 94S${x - 5} 76 ${x + 2} 66`}
            stroke="#8b7070"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

/* tiny envelope used by the home menu and the letter page */
export function Envelope({ open = false, peek = false, children, onClick, className = "" }) {
  return (
    <div className={`env ${open ? "open" : ""} ${peek ? "peek" : ""} ${className}`} onClick={onClick}>
      <div className="env-back" />
      <div className="env-paper">{children}</div>
      <div className="env-front">
        <i className="l" />
        <i className="r" />
        <i className="b" />
      </div>
      <div className="env-flap" />
      <WaxSeal className="env-seal" />
    </div>
  );
}

/* falling petals / confetti burst */
export function Petals({ n = 46, seed = 1 }) {
  const cols = ["#F3C9D5", "#E58BA5", "#F7F0E6", "#8E1B2E", "#AFB5D3", "#FFEDD5", "#C9A36B"];
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <span
          key={i}
          style={{
            "--dx": `${(rnd() - 0.5) * 120}vw`,
            "--dy": `${40 + rnd() * 70}vh`,
            "--r": `${rnd() * 720 - 360}deg`,
            "--d": `${2.6 + rnd() * 2.2}s`,
            "--dl": `${rnd() * 0.5}s`,
            width: 8 + rnd() * 9,
            height: 11 + rnd() * 10,
            background: cols[i % cols.length],
          }}
        />
      ))}
    </div>
  );
}

export function Balloon({ main = "#8E1B2E", light = "#C23C55", dark = "#5A0E1D", className, style }) {
  const id = "bl" + main.slice(1) + light.slice(1);
  return (
    <svg className={className} style={style} viewBox="0 0 100 170" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx=".35" cy=".28" r=".85">
          <stop offset="0" stopColor={light} />
          <stop offset=".55" stopColor={main} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <path d="M50 118C46 132 56 142 50 154S46 164 50 168" stroke="#8b7a76" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M50 6C78 6 94 30 94 56C94 86 70 108 50 114C30 108 6 86 6 56C6 30 22 6 50 6Z" fill={`url(#${id})`} />
      <path d="M50 112L43 124H57Z" fill={dark} />
      <ellipse cx="32" cy="34" rx="9" ry="16" fill="#fff" opacity=".42" transform="rotate(24 32 34)" />
    </svg>
  );
}

