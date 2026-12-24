/* ============================================================
   ✎  EDIT THIS FILE to personalise the site.
   Photos and videos live in  public/media/  (reference them by file name).
   ============================================================ */

export const NAME = "Aahna";
export const FROM = "Your friend"; // how you sign the letter

// shown after the candles are blown out
export const WISH = "may every wish you made tonight come true";

// ---------- the letter (one string per paragraph) ----------
export const LETTER_GREETING = `Dear ${NAME},`;
export const LETTER = [
  "Dear Aahnaaaa! 💗🎀",
  "Happiest Birthday to my favourite mastikhor girl!! 🥳❤️",
  "First of all, I just want to say how lucky I am to have a person like you in my life. You're honestly one of those people who can turn even the most ordinary moments into the most special memories,",

"Your mastikhor nature, your never-ending energy for masti, your beautiful smile and the way you make everyone around you feel happy — that's what makes you SO special! 😂💗",

"I don't think you realise how much your presence matters. You have this magical way of making everything feel lighter and happier. Whether it's random conversations, silly jokes, unexpected laughter or just your adorable way of being yourself, you make every little moment worth remembering.",
  ,"You know what? When I think about my college journey, you're one of the first people who comes to my mind because you were literally my FIRST friend in college! And I think that's something I'll always cherish.",
  "From being classmates to changing divisions, finding new people, becoming part of a big girls' group, and eventually having our own little circles, we've honestly seen quite a few phases of friendship. 😂",
  "Things have changed with time, our groups have changed, our routines have changed, and sometimes we don't get to spend as much time together as we used to. But I'm genuinely glad that even after all these ups and downs, we're still in touch.",
  "And honestly, I love how whenever we meet, you somehow manage to bring all the latest gossip with you! 😂 Girl, your updates are something else! Don't you dare stop sharing them because I'm always ready for the next episode. 🤣",
  "But jokes apart, I really hope you know that I still value our friendship. Sometimes I genuinely wonder if things are okay between us or if there's anything that bothers you. Just like I once shared my feelings with you, I want you to always feel comfortable sharing yours with me too. If there's ever anything, I hope we can talk about it openly rather than keeping things in our minds",

"I don't expect everything to be like it was in the beginning because friendships change and people have different circles, but I do hope we never lose that comfort and bond we share",
"Keep smiling, keep spreading happiness, keep sharing gossip and PLEASE never stop being the crazy Aahna we know! 😂💗",
"Once again, happiest birthday, Aahna! Love you loads. Stay this crazy, beautiful and wonderful girl forever! 💗"
];
export const LETTER_CLOSING = "With all my love,";

// ---------- memories (gallery) ----------
// type: "photo" | "video"      frame: "polaroid" | "scallop" | "arch"
// videos need a poster image (a still frame shown before playing)
export const MEMORIES = [
  { type: "photo", src: "p3.jpg", caption: "pink walls & paper roses", frame: "scallop" },
  { type: "video", src: "v1.mp4", poster: "v1.jpg", caption: "caught on camera", frame: "polaroid" },
  { type: "photo", src: "p5.jpg", caption: "the look", frame: "arch" },
  { type: "photo", src: "p1.jpg", caption: "that smile", frame: "polaroid" },
  { type: "video", src: "v3.mp4", poster: "v3.jpg", caption: "good company", frame: "scallop" },
  { type: "photo", src: "p2.jpg", caption: "a quiet afternoon", frame: "polaroid" },
  { type: "photo", src: "p4.jpg", caption: "getting ready", frame: "arch" },
  { type: "video", src: "v2.mp4", poster: "v2.jpg", caption: "the usual", frame: "polaroid" },
  { type: "photo", src: "p6.jpg", caption: "video call chaos", frame: "scallop" },
  { type: "photo", src: "p7.jpg", caption: "cat mode", frame: "polaroid" },
];

// ---------- heart game ----------
export const HEART_TARGET = 20;
export const SECRET_TITLE = "a little secret, just for you";
export const SECRET_TEXT =
  "You turn ordinary days into memories worth keeping. Thank you for being exactly who you are.";
export const SECRET_PHOTO = "p4.jpg";

// ---------- balloon notes (one per balloon, add or remove freely) ----------
export const BALLOONS = [
  "You make ordinary days feel a little lighter.",
  "Thank you for always showing up, in the big moments and the small ones.",
  "Some of my favourite memories have you in them.",
  "You are allowed to take up space. You deserve every bit of it.",
  "I hope you know how much you are loved, even on the quiet days.",
  "May this year be as kind to you as you are to everyone else.",
];

// ---------- final page ----------
export const FINALE_PHOTO = "p5.jpg";
export const FINALE_TEXT =
  "Thank you for being you. I hope this year gives you everything you have been quietly hoping for. Happy birthday, Aahna.";
