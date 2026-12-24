import React, { useRef, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Bow, Cherries, Heart, Sparkle, Star } from "../art.jsx";
import { NAME } from "../config.js";
import { asset } from "../util.js";
import Next from "../Next.jsx";

const PHOTOS = ["p1.jpg", "p3.jpg", "p4.jpg", "p5.jpg", "p2.jpg"];
const KINDS = {
  bow: [Bow, {}, 1.6],
  bowp: [Bow, { main: "#E58BA5", dark: "#B4547A", light: "#F8B9CB" }, 1.6],
  cherries: [Cherries, {}, 1],
  star: [Star, {}, 1],
  starb: [Star, { a: "#AFB5D3", b: "#7F88B8" }, 1],
  heart: [Heart, {}, 1],
  sparkle: [Sparkle, { color: "#C9A36B" }, 1],
};
const FW = 0.82; // frame width / height
const PH = { l: 0.05, t: 0.05, w: 0.9, h: 0.74 }; // photo box as fractions of the frame

const Art = ({ kind, className }) => {
  const [C, props] = KINDS[kind];
  return <C className={className} {...props} />;
};

function svgImage(kind) {
  const [C, props] = KINDS[kind];
  let m = renderToStaticMarkup(<C {...props} />);
  const vb = m.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
  m = m.replace("<svg", `<svg xmlns="http://www.w3.org/2000/svg" width="${vb[2] * 4}" height="${vb[3] * 4}"`);
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(m);
  });
}
const loadImg = (src) =>
  new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });

export default function StudioPage() {
  const [photo, setPhoto] = useState(PHOTOS[0]);
  const [items, setItems] = useState([]);
  const [sel, setSel] = useState(null);
  const [busy, setBusy] = useState(false);
  const frame = useRef(null);
  const drag = useRef(null);
  const uid = useRef(1);

  const add = (kind) => {
    const id = uid.current++;
    const n = items.length;
    setItems((a) => [...a, { id, kind, x: 0.25 + ((n * 0.13) % 0.5), y: 0.2 + ((n * 0.11) % 0.45), s: 0.22, r: ((n * 17) % 30) - 15 }]);
    setSel(id);
  };
  const upd = (id, f) => setItems((a) => a.map((it) => (it.id === id ? { ...it, ...f(it) } : it)));
  const down = (e, it) => {
    e.stopPropagation();
    setSel(it.id);
    const r = frame.current.getBoundingClientRect();
    drag.current = { id: it.id, r, ox: (e.clientX - r.left) / r.width - it.x, oy: (e.clientY - r.top) / r.height - it.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const x = Math.min(1, Math.max(0, (e.clientX - d.r.left) / d.r.width - d.ox));
    const y = Math.min(1, Math.max(0, (e.clientY - d.r.top) / d.r.height - d.oy));
    upd(d.id, () => ({ x, y }));
  };
  const up = () => (drag.current = null);

  const save = async () => {
    setBusy(true);
    setSel(null);
    try {
      await document.fonts.load('60px "Pinyon Script"');
      const W = 960;
      const H = Math.round(W / FW);
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const g = c.getContext("2d");
      g.fillStyle = "#F7F0E6";
      g.fillRect(0, 0, W, H);
      const pw = PH.w * W, ph = PH.h * H, px = PH.l * W, py = PH.t * H;
      const im = await loadImg(asset(photo));
      const sc = Math.max(pw / im.width, ph / im.height);
      g.save();
      g.beginPath();
      g.rect(px, py, pw, ph);
      g.clip();
      g.drawImage(im, px + (pw - im.width * sc) / 2, py + (ph - im.height * sc) * 0.3, im.width * sc, im.height * sc);
      g.restore();
      g.fillStyle = "#8E1B2E";
      g.textAlign = "center";
      g.font = `${Math.round(W * 0.085)}px "Pinyon Script", cursive`;
      g.fillText(`Happy Birthday, ${NAME}`, W / 2, py + ph + (H - py - ph) * 0.62);
      const cache = {};
      for (const it of items) {
        cache[it.kind] = cache[it.kind] || (await svgImage(it.kind));
        const si = cache[it.kind];
        const w = it.s * W;
        const h = (w * si.height) / si.width;
        g.save();
        g.translate(it.x * W, it.y * H);
        g.rotate((it.r * Math.PI) / 180);
        g.drawImage(si, -w / 2, -h / 2, w, h);
        g.restore();
      }
      const a = document.createElement("a");
      a.download = `${NAME}-polaroid.png`;
      a.href = c.toDataURL("image/png");
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error(err);
    }
    setBusy(false);
  };

  const cur = items.find((i) => i.id === sel);

  return (
    <main className="page page-studio">
      <Sparkle className="deco tw" color="#C9A36B" style={{ top: 96, left: "8%", width: 22 }} />
      <header className="head">
        <p className="eyebrow">make it yours</p>
        <h1 className="script title">Polaroid studio</h1>
        <p className="sub-it">pick a photo, add stickers, drag them around</p>
      </header>

      <div className="pickers">
        {PHOTOS.map((p) => (
          <button key={p} className={p === photo ? "on" : ""} onClick={() => setPhoto(p)} aria-label="Choose photo">
            <img src={asset(p)} alt="" />
          </button>
        ))}
      </div>

      <div className="studio-shadow">
        <div className="studio-frame" ref={frame} onPointerDown={() => setSel(null)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <div className="studio-photo" style={{ left: `${PH.l * 100}%`, top: `${PH.t * 100}%`, width: `${PH.w * 100}%`, height: `${PH.h * 100}%` }}>
            <img src={asset(photo)} alt="" draggable="false" />
          </div>
          <p className="script studio-cap">Happy Birthday, {NAME}</p>
          {items.map((it) => (
            <div
              key={it.id}
              className={`stk ${sel === it.id ? "sel" : ""}`}
              style={{ left: `${it.x * 100}%`, top: `${it.y * 100}%`, width: `${it.s * 100}%`, transform: `translate(-50%,-50%) rotate(${it.r}deg)` }}
              onPointerDown={(e) => down(e, it)}
            >
              <Art kind={it.kind} />
            </div>
          ))}
        </div>
      </div>

      <div className="tray">
        {Object.keys(KINDS).map((k) => (
          <button key={k} onClick={() => add(k)} aria-label={`Add ${k}`}>
            <Art kind={k} />
          </button>
        ))}
      </div>

      <div className="ctrls">
        <button disabled={!cur} onClick={() => upd(sel, (i) => ({ s: Math.max(0.08, i.s - 0.04) }))}>smaller</button>
        <button disabled={!cur} onClick={() => upd(sel, (i) => ({ s: Math.min(0.7, i.s + 0.04) }))}>bigger</button>
        <button disabled={!cur} onClick={() => upd(sel, (i) => ({ r: i.r + 15 }))}>rotate</button>
        <button disabled={!cur} onClick={() => { setItems((a) => a.filter((i) => i.id !== sel)); setSel(null); }}>remove</button>
      </div>

      <button className="btn" onClick={save} disabled={busy}>{busy ? "saving…" : "save my polaroid"}</button>
      <Next to="finale" label="one last thing" />
    </main>
  );
}
