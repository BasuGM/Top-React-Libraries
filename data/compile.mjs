import fs from "node:fs";
import catalog from "./catalog.json" with { type: "json" };
const { libraries } = catalog;
import questions from "./questions.json" with { type: "json" };
import sources from "./sources.json" with { type: "json" };
const lines = (f) =>
  fs
    .readFileSync(new URL(f + ".txt", import.meta.url), "utf8")
    .trim()
    .split("\n");
let prompts = lines("prompts"),
  guides = {};
const extra = {
  3: [
    "query keys",
    "useQuery({queryKey:['issues',id],queryFn:()=>fetchIssues(id)})",
  ],
  12: ["runtime schemas", "z.string().email().safeParse(input)"],
  58: ["declarative scenes", "<Canvas><mesh><boxGeometry /></mesh></Canvas>"],
};
lines("notes").forEach((line, i) => {
  let { slug, rank } = libraries[i],
    [topic, answer, q2, a2, q3, a3, code] = line.split("|");
  if (line === "-") [topic, code] = extra[rank];
  else
    questions[slug] = [
      { question: prompts[i], answer },
      { question: q2, answer: a2 },
      { question: q3, answer: a3 },
    ];
  const [summary, limit] = lines("use")[i].split("|");
  guides[slug] = { summary, limit, topic, code: code.replaceAll("\\x60", "`") };
});
for (const [rank, url] of Object.entries({
  1: "nextjs.org/docs",
  3: "tanstack.com/query/latest/docs/framework/react/overview",
  4: "reactrouter.com/",
  6: "testing-library.com/docs/react-testing-library/intro/",
  8: "react-redux.js.org/",
  19: "testing-library.com/docs/user-event/intro/",
  30: "date-fns.org/docs/Getting-Started",
  33: "motion.dev/docs/react",
  35: "lodash.com/docs/",
  36: "github.com/react-hook-form/resolvers",
  37: "socket.io/docs/v4/client-api/",
  38: "react.i18next.com/",
  39: "docs.sentry.io/platforms/javascript/guides/react/",
  40: "sass-lang.com/documentation/",
  44: "react-select.com/home",
  53: "nextjs.org/docs/app/guides/package-bundling",
  54: "emotion.sh/docs/introduction",
  58: "r3f.docs.pmnd.rs/",
  64: "react-spectrum.adobe.com/react-aria/",
  69: "stately.ai/docs/",
  78: "react-dnd.github.io/react-dnd/",
  90: "vanilla-extract.style/documentation/getting-started/",
  32: "www.radix-ui.com/primitives/docs/overview/introduction",
  86: "urql.dev/docs/",
  92: "tanstack.com/form/latest/docs/overview",
  100: "nivo.rocks/",
}))
  sources[libraries[rank - 1].slug].url = "https://" + url;
for (const [name, data] of Object.entries({ questions, guides, sources }))
  fs.writeFileSync(
    new URL(name + ".json", import.meta.url),
    JSON.stringify(data, null, 2),
  );
