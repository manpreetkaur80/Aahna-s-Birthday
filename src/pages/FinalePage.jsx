import React from "react";
import { createPortal } from "react-dom";
import { Bow, Cherries, Petals, Sparkle, Star } from "../art.jsx";
import { FINALE_PHOTO, FINALE_TEXT, FROM, NAME } from "../config.js";
import { asset } from "../util.js";

export default function FinalePage({ go }) {
  return (
    <main className="page page-finale">
      <Sparkle className="deco tw" color="#E9C58F" style={{ top: 60, left: "10%", width: 24 }} />
      <Sparkle className="deco tw d2" color="#E9C58F" style={{ top: 130, right: "9%", width: 18 }} />
      <Sparkle className="deco tw" color="#E9C58F" style={{ top: "46%", left: "5%", width: 16 }} />
      <Star className="deco bob" a="#F3C9D5" b="#D98BA6" style={{ top: 40, right: "6%", width: 46 }} />

      <header className="head">
        <p className="eyebrow">with all my love</p>
        <h1 className="script fin-big">Happy Birthday</h1>
        <h2 className="script fin-name">{NAME}</h2>
      </header>

      <figure className="fin-photo">
        <img src={asset(FINALE_PHOTO)} alt="" />
        <Bow className="fin-bow" />
        <Cherries className="fin-cherries" />
        <Star className="fin-star bob" a="#AFB5D3" b="#7F88B8" />
      </figure>

      <p className="fin-text">{FINALE_TEXT}</p>
      <p className="script fin-sign">{FROM}</p>

      <div className="fin-actions">
        <button className="btn gold" onClick={() => go("cake")}>blow the candles again</button>
        <a className="link" href="#/home">back to the beginning</a>
      </div>
      {createPortal(<Petals seed={31} n={70} />, document.body)}
    </main>
  );
}
