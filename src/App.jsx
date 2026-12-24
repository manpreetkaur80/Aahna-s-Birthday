import React, { useEffect, useState } from "react";
import CakePage from "./pages/CakePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import LetterPage from "./pages/LetterPage.jsx";
import MemoriesPage from "./pages/MemoriesPage.jsx";
import HeartsPage from "./pages/HeartsPage.jsx";
import NotesPage from "./pages/NotesPage.jsx";
import StudioPage from "./pages/StudioPage.jsx";
import FinalePage from "./pages/FinalePage.jsx";

const ROUTES = { cake: CakePage, home: HomePage, letter: LetterPage, memories: MemoriesPage, notes: NotesPage, hearts: HeartsPage, studio: StudioPage, finale: FinalePage };
const read = () => {
  const r = window.location.hash.replace(/^#\/?/, "") || "cake";
  return ROUTES[r] ? r : "cake";
};
export const go = (r) => {
  window.location.hash = "/" + r;
};

const I = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 11C10 6 4 5 3.5 9C3 13 9 14 12 11C15 14 21 13 20.5 9C20 5 14 6 12 11Z" />
      <path d="M12 12L8.5 20M12 12L15.5 20" />
    </svg>
  ),
  letter: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </svg>
  ),
  memories: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <rect x="4.5" y="3.5" width="15" height="17" rx="1.2" />
      <rect x="7" y="6" width="10" height="9" />
    </svg>
  ),
  hearts: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M12 20.5C4 15 2.5 9.5 6 7C8.5 5.3 11 6.8 12 9C13 6.8 15.5 5.3 18 7C21.5 9.5 20 15 12 20.5Z" />
    </svg>
  ),
  notes: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.8C16 2.8 18.3 6 18.3 9C18.3 12.4 15 14.6 12 15.2C9 14.6 5.7 12.4 5.7 9C5.7 6 8 2.8 12 2.8Z" />
      <path d="M12 15.2C11 17.5 13 19 12 21.5" />
    </svg>
  ),
  studio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4.5" y="3" width="15" height="18" rx="1.2" />
      <rect x="7" y="5.5" width="10" height="9" />
      <path d="M9 18h6" />
    </svg>
  ),
};
const NAV = [
  ["home", "home"],
  ["letter", "letter"],
  ["memories", "memories"],
  ["notes", "notes"],
  ["hearts", "hearts"],
  ["studio", "studio"],
];

export default function App() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const f = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  const Page = ROUTES[route];
  return (
    <>
      <Page key={route} go={go} />
      {route !== "cake" && route !== "finale" && (
        <nav className="nav" aria-label="Pages">
          {NAV.map(([r, label]) => (
            <a key={r} href={"#/" + r} className={route === r ? "on" : ""}>
              {I[r]}
              <span>{label}</span>
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
