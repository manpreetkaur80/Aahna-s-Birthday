import Next from "../Next.jsx";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Bow, Cherries, ScallopBG, Sparkle, Star } from "../art.jsx";
import { MEMORIES } from "../config.js";
import { asset } from "../util.js";

function Frame({ item, i, onOpen }) {
  const isVideo = item.type === "video";
  const media = (
    <button className="media" onClick={() => onOpen(i)} aria-label={`${isVideo ? "Play" : "Open"}: ${item.caption}`}>
      <img src={asset(isVideo ? item.poster : item.src)} alt={item.caption} loading="lazy" />
      {isVideo && (
        <span className="play">
          <span className="play-btn">
            <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
          <em>video</em>
        </span>
      )}
    </button>
  );
  const rot = `${(((i * 37) % 7) - 3) * 0.7}deg`;
  const cap = <figcaption>{item.caption}</figcaption>;

  if (item.frame === "scallop")
    return (
      <figure className="fr fr-scallop" style={{ "--rot": rot }}>
        <ScallopBG />
        <Bow className="fr-bow" main={i % 2 ? "#8E1B2E" : "#E58BA5"} dark={i % 2 ? "#5A0E1D" : "#B4547A"} light={i % 2 ? "#C23C55" : "#F8B9CB"} />
        {media}
        {cap}
      </figure>
    );
  if (item.frame === "arch")
    return (
      <figure className="fr fr-arch" style={{ "--rot": rot }}>
        {media}
        {cap}
      </figure>
    );
  return (
    <figure className="fr fr-pol" style={{ "--rot": rot }}>
      <span className="tape" />
      {media}
      {cap}
    </figure>
  );
}

function Lightbox({ items, index, setIndex, onClose }) {
  const it = items[index];
  const n = items.length;
  const next = () => setIndex((index + 1) % n);
  const prev = () => setIndex((index - 1 + n) % n);
  const x0 = useRef(null);

  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  });

  return createPortal(
    <div
      className="lb"
      onClick={onClose}
      onTouchStart={(e) => (x0.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (x0.current == null) return;
        const dx = e.changedTouches[0].clientX - x0.current;
        x0.current = null;
        if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
      }}
    >
      <div className="lb-in" onClick={(e) => e.stopPropagation()}>
        <button className="lb-x" onClick={onClose} aria-label="Close">✕</button>
        {it.type === "video" ? (
          <video key={index} className="lb-media" src={asset(it.src)} poster={asset(it.poster)} controls autoPlay playsInline />
        ) : (
          <img key={index} className="lb-media" src={asset(it.src)} alt={it.caption} />
        )}
        <p className="lb-cap">{it.caption}</p>
        <div className="lb-nav">
          <button onClick={prev} aria-label="Previous">‹</button>
          <span>{index + 1} / {n}</span>
          <button onClick={next} aria-label="Next">›</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function MemoriesPage() {
  const [open, setOpen] = useState(null);
  return (
    <main className="page page-memories">
      <Bow className="deco bob" style={{ top: 12, right: "5%", width: 70, transform: "rotate(10deg)" }} />
      <Sparkle className="deco tw" color="#C9A36B" style={{ top: 90, left: "9%", width: 22 }} />
      <header className="head">
        <p className="eyebrow">moodboard</p>
        <h1 className="script title">Memories</h1>
        <p className="sub-it">a few favourite moments, tap any to open</p>
      </header>
      <section className="mason">
        {MEMORIES.map((m, i) => (
          <React.Fragment key={m.src}>
            <div className="cell"><Frame item={m} i={i} onOpen={setOpen} /></div>
            {i === 2 && <div className="cell"><div className="fr fr-deco"><Cherries style={{ width: 84 }} /></div></div>}
            {i === 6 && <div className="cell"><div className="fr fr-deco"><Star a="#AFB5D3" b="#7F88B8" style={{ width: 70 }} /></div></div>}
          </React.Fragment>
        ))}
      </section>
      <Next to="notes" label="little notes" />
      {open !== null && <Lightbox items={MEMORIES} index={open} setIndex={setOpen} onClose={() => setOpen(null)} />}
    </main>
  );
}
