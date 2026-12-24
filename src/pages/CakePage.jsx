import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Cake, Bow, Cherries, Star, Sparkle, Petals } from "../art.jsx";
import { NAME, WISH } from "../config.js";

export default function CakePage({ go }) {
  const [lit, setLit] = useState(true);
  const [mic, setMic] = useState("idle"); // idle | on | denied
  const micRef = useRef(null);

  const stopMic = () => {
    if (micRef.current) {
      micRef.current.stop();
      micRef.current = null;
    }
  };
  const blow = useCallback(() => setLit(false), []);
  useEffect(() => () => stopMic(), []);
  useEffect(() => {
    if (lit) return;
    stopMic();
    const t = setTimeout(() => go("home"), 5600);
    return () => clearTimeout(t);
  }, [lit, go]);

  async function listen() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      let raf;
      let hits = 0;
      let alive = true;
      const tick = () => {
        if (!alive) return;
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (const v of buf) {
          const d = (v - 128) / 128;
          sum += d * d;
        }
        const rms = Math.sqrt(sum / buf.length);
        hits = rms > 0.12 ? hits + 1 : Math.max(0, hits - 1);
        if (hits > 6) return blow();
        raf = requestAnimationFrame(tick);
      };
      micRef.current = {
        stop: () => {
          alive = false;
          cancelAnimationFrame(raf);
          stream.getTracks().forEach((t) => t.stop());
          ctx.close();
        },
      };
      setMic("on");
      tick();
    } catch (e) {
      setMic("denied");
    }
  }

  return (
    <main className="page page-cake">
      <Bow className="deco bob" style={{ top: 10, left: "2%", width: 64, transform: "rotate(-14deg)" }} />
      <Bow className="deco bob d2" main="#E58BA5" dark="#B4547A" light="#F8B9CB" style={{ top: 12, right: "2%", width: 56, transform: "rotate(12deg)" }} />
      <Sparkle className="deco tw" color="#C9A36B" style={{ top: "26%", left: "8%", width: 26 }} />
      <Sparkle className="deco tw d2" color="#C9A36B" style={{ top: "34%", right: "9%", width: 20 }} />
      <Star className="deco bob d3" style={{ top: "48%", left: "3%", width: 52 }} />
      <Star className="deco bob" a="#AFB5D3" b="#7F88B8" style={{ top: "55%", right: "3%", width: 46 }} />

      <header className="cake-head">
        <p className="eyebrow">happy birthday</p>
        <h1 className="script name">{NAME}</h1>
        <p className="sub-it">{lit ? "make a wish, then blow out the candles" : WISH}</p>
      </header>

      <div className="cake-wrap">
        <Cake lit={lit} onClick={blow} />
      </div>

      <div className="table" aria-hidden="true" />
      <Cherries className="deco" style={{ bottom: "calc(min(25svh, 200px) - 20px)", left: "5%", width: 62, transform: "rotate(-10deg)", zIndex: 3 }} />
      <Bow className="deco" style={{ bottom: "calc(min(25svh, 200px) - 16px)", right: "6%", width: 76, transform: "rotate(8deg)", zIndex: 3 }} />

      <div className="cake-actions">
        {lit ? (
          <>
            <button className="btn" onClick={blow}>blow out the candles</button>
            {mic === "idle" && (
              <button className="link" onClick={listen}>or blow into your microphone</button>
            )}
            {mic === "on" && <p className="hint">listening… go on, blow</p>}
            {mic === "denied" && <p className="hint">no microphone, just tap the button</p>}
          </>
        ) : (
          <button className="btn" onClick={() => go("home")}>open your surprise</button>
        )}
      </div>
      {!lit && createPortal(<Petals seed={4} n={54} />, document.body)}
    </main>
  );
}
