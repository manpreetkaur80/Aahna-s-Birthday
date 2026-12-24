import React from "react";

export default function Next({ to, label, dark }) {
  return (
    <div className="next-wrap">
      <a className={`next ${dark ? "dark" : ""}`} href={"#/" + to}>
        <span>next</span> {label} <i>→</i>
      </a>
    </div>
  );
}
