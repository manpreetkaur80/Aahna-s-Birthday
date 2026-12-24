import React, { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Balloon, Bow, Sparkle, Star } from "../art.jsx";
import { BALLOONS } from "../config.js";
import { tornClip } from "../util.js";
import Next from "../Next.jsx";

// [main, light, dark]
const PALS = [
  ["#8E1B2E", "#C23C55", "#5A0E1D"],
  ["#E58BA5", "#FFD0DC", "#B4547A"],
  ["#F3C9D5", "#FFFFFF", "#D9A0B4"],
  ["#AFB5D3", "#E9ECF8", "#7F88B8"],
  ["#F6DDB8", "#FFFFFF", "#D2AE78"],
  ["#6B1741", "#A8456F", "#420C29"],
];

export default function NotesPage() {
  const [read, setRead] = useState([]);
  const [open, setOpen] = useState(null);
  const [popping, setPopping] = useState(null);
  const clip = useMemo(() => tornClip(8, 26), []);

  const tap = (i) => {
    if (popping !== null) return;
    if (read.includes(i)) return setOpen(i);
    setPopping(i);
    setTimeout(() => {
      setPopping(null);
      setRead((r) => (r.includes(i) ? r : [...r, i]));
      setOpen(i);
    }, 380);
  };

  return (
    <main className="page page-notes">
      <Bow className="deco bob" style={{ top: 12, left: "4%", width: 66, transform: "rotate(-12deg)" }} />
      <Star className="deco bob d2" style={{ top: 80, right: "6%", width: 44 }} />
      <Sparkle className="deco tw" color="#C9A36B" style={{ top: 150, left: "12%", width: 20 }} />
      <header className="head">
        <p className="eyebrow">little notes</p>
        <h1 className="script title">Balloons</h1>
        <p className="sub-it">pop each balloon to read what's inside</p>
        <p className="found">{read.length} of {BALLOONS.length} notes found</p>
      </header>

      <section className="sky">
        {BALLOONS.map((_, i) => {
          const c = PALS[i % PALS.length];
          return (
            <button
              key={i}
              className={`bal ${read.includes(i) ? "read" : ""} ${popping === i ? "pop" : ""}`}
              style={{ "--i": i }}
              onClick={() => tap(i)}
              aria-label={read.includes(i) ? `Read note ${i + 1} again` : `Pop balloon ${i + 1}`}
            >
              <Balloon main={c[0]} light={c[1]} dark={c[2]} />
              {read.includes(i) && <span className="bal-n">{i + 1}</span>}
            </button>
          );
        })}
      </section>

      {read.length === BALLOONS.length && <p className="script done">you found them all</p>}
      <Next to="hearts" label="catch my hearts" />

      {open !== null &&
        createPortal(
          <div className="note-ov" onClick={() => setOpen(null)}>
            <div className="note-shadow" onClick={(e) => e.stopPropagation()}>
              <article className="note-card" style={{ clipPath: clip }}>
                <p className="eyebrow">note {open + 1} of {BALLOONS.length}</p>
                <p className="note-text">{BALLOONS[open]}</p>
                <button className="btn" onClick={() => setOpen(null)}>close</button>
              </article>
              <Bow className="note-bow" />
            </div>
          </div>,
          document.body
        )}
    </main>
  );
}
