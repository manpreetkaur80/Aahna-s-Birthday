import React from "react";
import { Balloon, Bow, Cherries, Star, Sparkle, Envelope, LaceHeart, Heart } from "../art.jsx";
import { NAME } from "../config.js";
import { asset } from "../util.js";

export default function HomePage() {
  return (
    <main className="page page-home">
      <Bow className="deco bob" style={{ top: 14, left: "4%", width: 74, transform: "rotate(-12deg)" }} />
      <Star className="deco bob d2" style={{ top: 70, right: "7%", width: 50 }} />
      <Sparkle className="deco tw" color="#C9A36B" style={{ top: 160, left: "12%", width: 22 }} />
      <Sparkle className="deco tw d2" color="#C9A36B" style={{ top: 120, right: "22%", width: 18 }} />

      <header className="home-head">
        <p className="eyebrow">happy birthday</p>
        <h1 className="script name">{NAME}</h1>
        <p className="sub-it">a little corner of the internet, made just for you</p>
      </header>

      <section className="tiles">
        <a className="tile t-letter" href="#/letter">
          <span className="tape" />
          <Envelope className="env-home" />
          <Cherries className="deco" style={{ right: -14, bottom: 30, width: 58, transform: "rotate(14deg)" }} />
          <span className="tag">a letter</span>
        </a>

        <a className="tile t-mem" href="#/memories">
          <div className="stack">
            <div className="pol p3"><img src={asset("p1.jpg")} alt="" /></div>
            <div className="pol p2"><img src={asset("p4.jpg")} alt="" /></div>
            <div className="pol p1"><span className="tape" /><img src={asset("p3.jpg")} alt="" /></div>
          </div>
          <Bow className="deco" main="#E58BA5" dark="#B4547A" light="#F8B9CB" style={{ left: -16, top: -10, width: 70, transform: "rotate(-18deg)", zIndex: 5 }} />
          <span className="tag">our memories</span>
        </a>

        <a className="tile t-notes" href="#/notes">
          <div className="bunch">
            <Balloon className="b1" />
            <Balloon className="b2" main="#E58BA5" light="#FFD0DC" dark="#B4547A" />
            <Balloon className="b3" main="#AFB5D3" light="#E9ECF8" dark="#7F88B8" />
          </div>
          <span className="tag">little notes</span>
        </a>

        <a className="tile t-game" href="#/hearts">
          <LaceHeart className="lace">
            <div>
              <Heart className="mini-heart" />
              <p className="script lace-t">play</p>
            </div>
          </LaceHeart>
          <Star className="deco bob" a="#F3C9D5" b="#D98BA6" style={{ left: -8, bottom: 36, width: 46 }} />
          <span className="tag">catch my hearts</span>
        </a>

        <a className="tile t-surprise" href="#/studio">
          <div className="pol-mini">
            <img src={asset("p5.jpg")} alt="" />
            <Bow className="pm-bow" />
            <Star className="pm-star" a="#AFB5D3" b="#7F88B8" />
          </div>
          <span className="tag">polaroid studio</span>
        </a>
      </section>

      <p className="script home-sign">with love</p>
    </main>
  );
}
