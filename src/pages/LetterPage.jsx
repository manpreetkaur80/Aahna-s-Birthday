import Next from "../Next.jsx";
import React, { useMemo, useState } from "react";
import { Bow, Cherries, Envelope, Paperclip, Star } from "../art.jsx";
import { FROM, LETTER, LETTER_CLOSING, LETTER_GREETING } from "../config.js";
import { tornClip } from "../util.js";

export default function LetterPage() {
  const [stage, setStage] = useState("closed"); // closed -> opening -> leaving -> read
  const clip = useMemo(() => tornClip(5), []);

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setTimeout(() => setStage("leaving"), 2000);
    setTimeout(() => setStage("read"), 2600);
  };

  return (
    <main className="page page-letter">
      {stage !== "read" && (
        <section className={`env-stage ${stage}`}>
          <p className="eyebrow">for you</p>
          <h1 className="script title">A letter</h1>
          <Envelope open={stage !== "closed"} peek={stage !== "closed"} onClick={open} className="env-big" />
          {stage === "closed" && <p className="tap">tap the envelope to open</p>}
        </section>
      )}

      {stage === "read" && (
        <article className="sheet-wrap">
          <div className="sheet-shadow">
            <div className="sheet" style={{ clipPath: clip }}>
              <h2 className="script greet" style={{ "--i": 0 }}>{LETTER_GREETING}</h2>
              {LETTER.map((p, i) => (
                <p key={i} style={{ "--i": i + 1 }}>{p}</p>
              ))}
              <p className="closing" style={{ "--i": LETTER.length + 1 }}>{LETTER_CLOSING}</p>
              <p className="script sign" style={{ "--i": LETTER.length + 2 }}>{FROM}</p>
            </div>
          </div>
          <Paperclip className="clip" />
          <span className="washi" />
          <Bow className="deco" style={{ left: -6, bottom: -20, width: 92, transform: "rotate(-10deg)", zIndex: 4 }} />
          <Cherries className="deco" style={{ right: 4, bottom: -30, width: 76, transform: "rotate(12deg)", zIndex: 4 }} />
          <Star className="deco bob" a="#F3C9D5" b="#D98BA6" style={{ right: -6, top: 120, width: 50, zIndex: 4 }} />
          <Next to="memories" label="our memories" />
        </article>
      )}
    </main>
  );
}
