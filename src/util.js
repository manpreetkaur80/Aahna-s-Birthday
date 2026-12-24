// resolves a file in public/media/ (works with the relative base "./")
export const asset = (file) => `${import.meta.env.BASE_URL}media/${file}`;

// deterministic jagged "torn paper" outline
export function tornClip(seed = 3, n = 34) {
  let s = seed * 9973;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const top = [];
  const bot = [];
  for (let i = 0; i <= n; i++) top.push(`${((i / n) * 100).toFixed(2)}% ${(3 + r() * 7).toFixed(1)}px`);
  for (let i = n; i >= 0; i--) bot.push(`${((i / n) * 100).toFixed(2)}% calc(100% - ${(3 + r() * 7).toFixed(1)}px)`);
  return `polygon(${[...top, ...bot].join(",")})`;
}
