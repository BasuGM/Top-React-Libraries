import refs from "./data/references.json" with { type: "json" };
import sources from "./data/sources.json" with { type: "json" };
const queue = [
  ...new Set([
    ...Object.values(refs).flat().filter(Boolean),
    ...Object.values(sources).map((s) => s.url),
  ]),
];
console.log(queue.length, "links");
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const url = queue.shift();
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
        if (!res.ok) console.log(res.status, url);
        await res.body?.cancel();
      } catch (e) {
        console.log(e.message, url);
      }
    }
  }),
);
