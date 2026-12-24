import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Bow, Heart, Petals, Sparkle } from "../art.jsx";
import { HEART_TARGET, SECRET_PHOTO, SECRET_TEXT, SECRET_TITLE } from "../config.js";
import { asset } from "../util.js";

// [main, light, dark]
const COLORS = [
  ["#B3122B", "#F26A7E", "#6B0818"],
  ["#D9577A", "#F8A8BE", "#8E2347"],
  ["#F3C9D5", "#FFFFFF", "#D98BA6"],
  ["#8E1B2E", "#C23C55", "#5A0E1D"],
  ["#AFB5D3", "#E4E7F5", "#6F78A8"],
  ["#E58BA5", "#FFD6E0", "#B4547A"],
];

export default function HeartsPage({ go }) {
  const [hearts, setHearts] = useState([]);
  const [sparks, setSparks] = useState([]);
  const [count, setCount] = useState(0);
  const [won, setWon] = useState(false);
  const [round, setRound] = useState(0);
  const countRef = useRef(0);
  const idRef = useRef(0);
  const arena = useRef(null);

  useEffect(() => {
    if (won) return;
    const make = () => {
      const c = COLORS[Math.floor(Math.random() * COLORS.length)];
      return {
        id: idRef.current++,
        left: 3 + Math.random() * 82,
        size: 44 + Math.random() * 26,
        dur: 5.2 + Math.random() * 3.2,
        sway: 8 + Math.random() * 20,
        rot: (Math.random() - 0.5) * 36,
        c,
      };
    };
    const spawn = () => setHearts((h) => (h.length > 15 ? h : [...h, make()]));
    spawn();
    const t = setInterval(spawn, 520);
    return () => clearInterval(t);
  }, [won, round]);

  function catchHeart(h, e) {
    if (won) return;
    setHearts((x) => x.filter((y) => y.id !== h.id));
    const r = arena.current.getBoundingClientRect();
    const sid = idRef.current++;
    setSparks((s) => [...s, { id: sid, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setSparks((s) => s.filter((y) => y.id !== sid)), 800);
    countRef.current += 1;
    setCount(countRef.current);
    if (countRef.current >= HEART_TARGET) setTimeout(() => setWon(true), 450);
  }

  function again() {
    countRef.current = 0;
    setCount(0);
    setHearts([]);
    setSparks([]);
    setWon(false);
    setRound((r) => r + 1);
  }

  return (
    <main className="page page-hearts">
      <Bow className="deco bob" main="#F3C9D5" dark="#D98BA6" light="#FFFFFF" style={{ top: 12, left: "5%", width: 64, transform: "rotate(-12deg)", opacity: 0.9 }} />
      <Sparkle className="deco tw" color="#E9C58F" style={{ top: 80, right: "10%", width: 22 }} />
      <header className="head">
        <p className="eyebrow">a little game</p>
        <h1 className="script title">Catch my hearts</h1>
        <p className="sub-it">collect {HEART_TARGET} hearts to unlock a secret</p>
        <p className="count">
          {count}<span>/{HEART_TARGET}</span> hearts
        </p>
        <div className="bar"><i style={{ width: `${(count / HEART_TARGET) * 100}%` }} /></div>
      </header>

      <div className="arena" ref={arena}>
        {hearts.map((h) => (
          <button
            key={h.id}
            className="fh"
            aria-label="catch heart"
            style={{ "--l": `${h.left}%`, "--s": `${h.size}px`, "--d": `${h.dur}s`, "--sway": `${h.sway}px`, "--rot": `${h.rot}deg` }}
            onPointerDown={(e) => catchHeart(h, e)}
            onAnimationEnd={(e) => {
              if (e.animationName === "fall") setHearts((x) => x.filter((y) => y.id !== h.id));
            }}
          >
            <span className="sw"><Heart main={h.c[0]} light={h.c[1]} dark={h.c[2]} /></span>
          </button>
        ))}
        {sparks.map((s) => (
          <span key={s.id} className="spark" style={{ left: s.x, top: s.y }}>
            <b>+1</b>
          </span>
        ))}
        {count === 0 && <p className="start-hint">tap the hearts as they fall</p>}
      </div>

      {won && createPortal(
        <div className="secret">
          <Petals seed={9} n={60} />
          <article className="secret-card">
            <div className="pol-s">
              <span className="tape" />
              <img src={asset(SECRET_PHOTO)} alt="" />
            </div>
            <p className="eyebrow">secret unlocked</p>
            <h2 className="script">{SECRET_TITLE}</h2>
            <p className="secret-text">{SECRET_TEXT}</p>
            <div className="row">
              <button className="btn" onClick={() => go("studio")}>next: polaroid studio</button>
              <button className="link" onClick={again}>play again</button>
            </div>
          </article>
        </div>,
        document.body
      )}
    </main>
  );
}
