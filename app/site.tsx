"use client";
import { useState, useEffect, lazy, Suspense } from "react";
import {
  Search,
  Bookmark,
  ArrowUpRight,
  ArrowRight,
  Menu,
  Layers,
  ChevronDown,
  Check,
  Link2,
} from "lucide-react";
import {
  Database,
  CloudDownload,
  PanelsTopLeft,
  Palette,
  ListChecks,
  Orbit,
  ChartSpline,
  Workflow,
  FlaskConical,
  Wrench,
} from "lucide-react";
const icons = [
  Database,
  CloudDownload,
  PanelsTopLeft,
  Palette,
  ListChecks,
  Orbit,
  ChartSpline,
  Workflow,
  FlaskConical,
  Wrench,
];
const gradients = [
  "linear-gradient(115deg,#932408,#d63d12)",
  "linear-gradient(115deg,#8e125f,#be226b)",
  "linear-gradient(115deg,#4c189d,#8031c9)",
  "linear-gradient(115deg,#0b339c,#1554db)",
];
import catalog from "../data/catalog.json";
const { libraries: libs, categories } = catalog;
import sources from "../data/sources.json";
import guides from "../data/guides.json";
import questions from "../data/questions.json";
import references from "../data/references.json";
const Demo = lazy(() => import("./demo"));
const cats: Record<string, string> = categories,
  docs: Record<string, { url: string; description?: string }> = sources,
  qs: Record<string, { question: string; answer: string }[]> = questions;
const tiers = ["", "Essential", "Important", "Specialized"],
  levels = ["Fundamental", "Intermediate", "Advanced"],
  base = process.env.NEXT_PUBLIC_BASE || "",
  url = (s = "") => base + "/" + (s ? s.replace(/(?=\?|#|$)/, "/") : "");
type L = (typeof libs)[number];
const all = libs.flatMap((l) =>
  (qs[l.slug] || []).map((q, i) => ({ ...q, l, i, id: l.slug + "-" + i })),
);
const guide = (l: L) => guides[l.slug as keyof typeof guides];
const scenarios = [
  "Keep shared state predictable. Choose Redux Toolkit for explicit actions and middleware, Zustand for a small external store, or Jotai for independently derived values.",
  "Coordinate remote data. Choose TanStack Query for server state, Apollo for normalized GraphQL entities or Axios for HTTP transport. A transport can sit underneath a cache.",
  "Choose how much design to own. Start with Material UI for themed components or Radix primitives for custom styling and behaviour.",
  "Choose when styles are generated. Use vanilla-extract for build-time CSS or styled-components for runtime interpolation. Utility mergers complement Tailwind.",
  "Keep form state separate from validation. Pair React Hook Form with Zod through a resolver or use Formik with Yup.",
  "Match animation to input. Motion handles declarative transitions, GSAP sequences timelines, and dnd kit coordinates sorting gestures.",
  "Match the renderer to the data. Recharts handles standard plots, visx supports bespoke SVG and Fiber renders Three.js scenes.",
  "Separate navigation from rendering. React Router handles URLs, TanStack Table models rows and a virtualizer limits mounted elements.",
  "Choose a testing boundary. Vitest runs unit tests, Testing Library exercises semantics and Playwright checks real browser journeys. Sentry captures production errors.",
  "Add focused capabilities. Choose date-fns for function composition or Day.js for chaining. Sonner and React Hot Toast handle transient feedback.",
];
const scenario = (c: string) => scenarios[Object.keys(cats).indexOf(c)];
const advice = [
  "Redux Toolkit fits teams that need named actions, middleware and predictable debugging. Zustand keeps a small store close to its consumers.",
  "React Hook Form works well with native inputs and focused subscriptions. Formik is a natural fit for an existing controlled form built around shared values.",
  "Zod works well when TypeScript input and output types drive the design. Yup fits validation pipelines built around casting and conditional rules.",
  "TanStack Query offers fine control over invalidation and mutation workflows. SWR keeps read-heavy screens concise with key-based revalidation.",
  "Jest suits projects with existing Jest transforms and mocks. Vitest can share Vite resolution and transforms with the application.",
  "Motion fits component-driven transitions. GSAP gives precise control over coordinated timelines across many targets.",
  "Material UI follows Material Design conventions. Mantine offers a different visual foundation and a broad set of companion hooks.",
  "React Window suits predictable rows and explicit windowing. Virtuoso handles dynamic feeds with less manual measurement.",
  "Playwright supports multi-context flows and multiple browser engines. Cypress offers an interactive command log and query retries for app-centric scenarios.",
  "Sonner provides an opinionated notification stack. React Hot Toast also exposes headless hooks for custom rendering.",
];
const pairs = [
  [2, 11],
  [5, 24],
  [12, 23],
  [3, 20],
  [10, 14],
  [33, 55],
  [13, 45],
  [26, 72],
  [15, 27],
  [76, 77],
];
const nav = {
  "top-100": "Top 100",
  categories: "Categories",
  interview: "Interview Prep",
  compare: "Compare",
};
type State = {
  marks: string[];
  grades: Record<string, number>;
  deck: string[];
  index: number;
  history: string[];
  grid: boolean;
  compare: string[];
};
const initial: State = {
  marks: [],
  grades: {},
  deck: [],
  index: 0,
  history: [],
  grid: false,
  compare: [],
};
function valid(n: State) {
  return (
    n &&
    typeof n.grid === "boolean" &&
    Array.isArray(n.deck) &&
    new Set(n.deck).size === n.deck.length &&
    n.deck.every((id) => all.some((q) => q.id === id)) &&
    n.index >= 0 &&
    n.index <= n.deck.length &&
    Number.isInteger(n.index) &&
    Array.isArray(n.history) &&
    n.history.every((x) => typeof x === "string") &&
    Array.isArray(n.compare) &&
    n.compare.length <= 4 &&
    n.compare.every((x) => libs.some((l) => l.slug === x)) &&
    Array.isArray(n.marks) &&
    n.marks.every(
      (id) => libs.some((l) => l.slug === id) || all.some((q) => q.id === id),
    ) &&
    n.grades &&
    Object.entries(n.grades).every(
      ([id, g]) => all.some((q) => q.id === id) && [1, 2, 3].includes(g),
    )
  );
}
const key = "trl-v1";
export default function Site({ route }: { route: string }) {
  const [page, slug] = route.split("/"),
    [s, set] = useState(initial),
    [params, P] = useState(""),
    [modal, M] = useState(""),
    [term, T] = useState(""),
    [warning, W] = useState(""),
    [open, O] = useState<string[]>([]),
    [hidden, H] = useState<string[]>([]),
    [shown, R] = useState(false),
    [pm, B] = useState("npm");
  const CategoryIcon = icons[Object.keys(cats).indexOf(slug)] || Layers;
  function update(p: Partial<State>) {
    const n = { ...s, ...p };
    set(n);
    try {
      localStorage.setItem(key, JSON.stringify(n));
    } catch {
      W("Storage unavailable. Changes are temporary.");
    }
  }
  useEffect(() => {
    function read() {
      P(location.search);
      if (location.hash) {
        const id = location.hash.slice(1);
        O([id]);
        requestAnimationFrame(() =>
          document.getElementById(id)?.scrollIntoView(),
        );
      }
    }
    read();
    try {
      const stored = JSON.parse(localStorage.getItem(key) || "null");
      set(valid(stored) ? stored : initial);
    } catch {
      W("Storage unavailable.");
    }
    function keys(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        M("Search");
      }
    }
    window.addEventListener("keydown", keys);
    window.addEventListener("hashchange", read);
    window.addEventListener("popstate", read);
    return () => {
      window.removeEventListener("keydown", keys);
      window.removeEventListener("hashchange", read);
      window.removeEventListener("popstate", read);
    };
  }, []);
  useEffect(() => {
    if (modal)
      (document.querySelector("dialog") as HTMLDialogElement)?.showModal();
  }, [modal]);
  const a = new URLSearchParams(params),
    get = (k: string) => a.get(k) || "";
  function filter(k: string, v: string) {
    if (v) a.set(k, v);
    else a.delete(k);
    history.pushState(null, "", location.pathname + "?" + a);
    P("?" + a);
  }
  function toggle(arr: string[], v: string) {
    return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
  }
  const link = (path: string, label: string, style = "pill") => (
    <a key={path} className={style} href={url(path)}>
      {label}
      <ArrowUpRight size={17} />
    </a>
  );
  const mark = (id: string) => (
    <button
      aria-label={"Bookmark " + id}
      aria-pressed={s.marks.includes(id)}
      onClick={() => update({ marks: toggle(s.marks, id) })}
    >
      <Bookmark
        size={18}
        fill={s.marks.includes(id) ? "currentColor" : "none"}
      />
    </button>
  );
  const tier = (l: L) => (
    <small data-tier={l.tier}>
      T{l.tier} · {tiers[l.tier]}
    </small>
  );
  const info = (l: L) => ({
      ...docs[l.slug],
      description: guide(l).summary,
    }),
    lib = (l: L) => "library/" + l.slug;
  const match = (l: L, t: string) =>
    [l.name, l.package, cats[l.category], info(l).description, guide(l).topic]
      .join(" ")
      .toLowerCase()
      .includes(t.toLowerCase());
  const subset = libs.filter(
    (l) =>
      (!slug || slug === l.category || slug === l.slug) &&
      (!get("tier") || +get("tier") === l.tier) &&
      (!get("category") || l.category === get("category")) &&
      (!get("package") || l.slug === get("package")),
  );
  const results = all.filter(
    (q) =>
      subset.includes(q.l) &&
      (match(q.l, get("q")) ||
        q.question.toLowerCase().includes(get("q").toLowerCase())) &&
      (!get("level") || get("level") === levels[q.i]) &&
      (!get("saved") || s.marks.includes(q.id)) &&
      (!get("status") ||
        get("status") ===
          ["Unseen", "Revision", "Revision", "Mastered"][s.grades[q.id] || 0]),
  );
  const ratings = ["Didn't know", "Partially knew", "Confident"];
  function answer(q: (typeof all)[number], practice = false) {
    return (
      <div className="answer">
        <p>{q.answer}</p>
        <a
          target="_blank"
          rel="noreferrer"
          href={
            (references as Record<string, (string | null)[]>)[q.l.rank]?.[
              q.i
            ] || info(q.l).url
          }
        >
          Official documentation ↗
        </a>
        <div className="bar">
          {ratings.map((r, i) => (
            <button
              key={r}
              className={s.grades[q.id] === i + 1 ? "pill" : "outline"}
              onClick={() => {
                update({
                  grades: { ...s.grades, [q.id]: i + 1 },
                  ...(practice
                    ? {
                        index: s.index + 1,
                        history:
                          s.index + 1 === s.deck.length
                            ? [
                                new Date().toLocaleString() +
                                  " · " +
                                  s.deck.length +
                                  " questions",
                                ...s.history,
                              ].slice(0, 10)
                            : s.history,
                      }
                    : {}),
                });
                R(false);
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    );
  }
  function card(q: (typeof all)[number]) {
    return (
      <div
        className="row question"
        key={q.id}
        id={page === "interview" ? q.id : undefined}
      >
        <div className="line">
          <button
            className="grow"
            aria-expanded={open.includes(q.id)}
            onClick={() => O(toggle(open, q.id))}
          >
            <span>
              <em>
                {q.l.name} · {levels[q.i]} {s.grades[q.id] === 3 ? "✓" : ""}
              </em>
              {q.question}
            </span>
            <ChevronDown />
          </button>
          {mark(q.id)}
          <a
            title="Open question link"
            aria-label="Question link"
            href={url("interview#" + q.id)}
          >
            <Link2 size={17} />
          </a>
        </div>
        {open.includes(q.id) && answer(q)}
      </div>
    );
  }
  function row(l: L) {
    return (
      <div className="row" key={l.slug}>
        <div className="line">
          <span>{l.rank}</span>
          <a className="grow" href={url(lib(l))}>
            <b className="logo">
              {l.name.replace(/[^A-Z]/g, "").slice(0, 2) || l.name.slice(0, 2)}
            </b>
            <span>
              {l.name}
              <em>{info(l).description}</em>
              <em>{cats[l.category]}</em>
            </span>
          </a>
          {tier(l)}
          <span>
            {all.filter((q) => q.l === l && s.grades[q.id] === 3).length}/3
          </span>
          {mark(l.slug)}
          <button
            aria-label={"Compare " + l.name}
            disabled={s.compare.length >= 4 && !s.compare.includes(l.slug)}
            onClick={() => update({ compare: toggle(s.compare, l.slug) })}
          >
            {s.compare.includes(l.slug) ? <Check /> : "＋"}
          </button>
          <button
            aria-label={"Questions " + l.name}
            aria-expanded={open.includes(l.slug)}
            onClick={() => O(toggle(open, l.slug))}
          >
            <ChevronDown />
          </button>
        </div>
        {open.includes(l.slug) && all.filter((q) => q.l === l).map(card)}
      </div>
    );
  }
  function select(k: string, title: string, items: Record<string, string>) {
    return (
      <select
        aria-label={title}
        value={get(k)}
        onChange={(e) => filter(k, e.target.value)}
      >
        <option value="">{title}</option>
        {Object.entries(items).map(([v, n]) => (
          <option key={v} value={v}>
            {n}
          </option>
        ))}
      </select>
    );
  }
  const options = (items: string[]) =>
    Object.fromEntries(items.map((x) => [x, x]));
  const controls = (
    <>
      <button className="menu" onClick={() => M("Filters")}>
        Filters
      </button>
      <div className="bar filters">
        <input
          type="search"
          placeholder="Search…"
          aria-label="Search results"
          value={get("q")}
          onChange={(e) => filter("q", e.target.value)}
        />
        {select("tier", "All tiers", {
          1: "Essential",
          2: "Important",
          3: "Specialized",
        })}
        {page !== "categories" && select("category", "All categories", cats)}
        {page === "interview" && (
          <>
            {select(
              "package",
              "All packages",
              Object.fromEntries(libs.map((l) => [l.slug, l.name])),
            )}
            {select("level", "Difficulty", options(levels))}
            {select(
              "status",
              "Mastery",
              options(["Unseen", "Revision", "Mastered"]),
            )}
            {select("saved", "All questions", { yes: "Bookmarked" })}
            <button onClick={() => filter("group", get("group") ? "" : "1")}>
              {get("group") ? "Flat view" : "Group by library"}
            </button>
            <button
              onClick={() =>
                O(
                  results.every((q) => open.includes(q.id))
                    ? []
                    : results.map((q) => q.id),
                )
              }
            >
              {results.length && results.every((q) => open.includes(q.id))
                ? "Hide answers"
                : "Show answers"}
            </button>
          </>
        )}
        <button onClick={() => location.assign(location.pathname)}>
          Reset filters
        </button>
      </div>
    </>
  );
  const library = libs.find((l) => l.slug === slug)!,
    visible = subset.filter((l) => match(l, get("q")));
  const comparisons = (
    <div className="tiles">
      {pairs.map(([i, j]) => (
        <a
          key={i}
          href={url(
            "compare?ids=" + [i, j].map((n) => libs[n - 1].slug).join(","),
          )}
        >
          {libs[i - 1].name} vs {libs[j - 1].name} ↗
        </a>
      ))}
    </div>
  );
  const chosen = (get("ids") ? get("ids").split(",") : s.compare)
    .slice(0, 4)
    .map((x) => libs.find((l) => l.slug === x))
    .filter((l): l is L => !!l);
  const pairIndex = pairs.findIndex(
    (pair) =>
      chosen.length === 2 &&
      pair.every((rank) => chosen.includes(libs[rank - 1])),
  );
  function details(l: L) {
    return (
      <>
        <h3>How it works</h3>
        <p>{qs[l.slug][0].answer}</p>
        <p>
          <strong>{qs[l.slug][1].question}</strong> {qs[l.slug][1].answer}
        </p>
        <pre>{guide(l).code}</pre>
        <h3>Production considerations</h3>
        <p>{guide(l).limit}</p>
      </>
    );
  }
  const revision = all.filter((q) => s.grades[q.id] > 0 && s.grades[q.id] < 3),
    current = all.find((q) => q.id === s.deck[s.index]);
  function start(pool: typeof all, n = pool.length) {
    if (!pool.length)
      return alert("No eligible questions yet. Try a different set.");
    const deck = pool.map((q) => q.id);
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    update({ deck: deck.slice(0, n), index: 0 });
    R(false);
  }
  const links = Object.entries(nav).map(([p, n]) => (
    <a aria-current={p === page ? "page" : undefined} key={p} href={url(p)}>
      {n}
    </a>
  ));
  return (
    <>
      <header>
        <div className="shell">
          <a aria-label="Top React Libraries" className="brand" href={url()}>
            <Layers size={30} strokeWidth={2.6} />
            <span>Top React Libraries</span>
          </a>
          <nav>{links}</nav>
          <button
            aria-label="Search ⌘ K"
            aria-keyshortcuts="Control+k Meta+k"
            onClick={() => {
              T("");
              M("Search");
            }}
          >
            <Search size={19} />
            <kbd>⌘ K</kbd>
          </button>
          <a aria-label="Bookmarks" href={url("progress#bookmarks")}>
            <Bookmark size={20} />
          </a>
          <a className="pill" href={url("practice")}>
            Practice <ArrowUpRight size={16} />
          </a>
          <button className="menu" aria-label="Menu" onClick={() => M("Menu")}>
            <Menu />
          </button>
        </div>
      </header>
      {modal && (
        <dialog
          aria-label={modal}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) e.currentTarget.close();
          }}
          onClose={() => M("")}
          onKeyDown={(e) => {
            const items = Array.from(
              e.currentTarget.querySelectorAll<HTMLElement>("input,a"),
            );
            let i = items.indexOf(document.activeElement as HTMLElement);
            if (e.key === "Enter" && i === 0) items[1]?.click();
            if (
              modal === "Search" &&
              (e.key === "ArrowDown" || e.key === "ArrowUp")
            ) {
              e.preventDefault();
              items[
                (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) %
                  items.length
              ]?.focus();
            }
          }}
        >
          <button
            style={{ float: "right" }}
            onClick={(e) => e.currentTarget.closest("dialog")?.close()}
          >
            Close
          </button>
          {modal === "Filters" ? (
            controls
          ) : modal === "Menu" ? (
            <>
              {links}
              {link("practice", "Practice")}
            </>
          ) : (
            <>
              <input
                autoFocus
                aria-label="Search libraries and questions"
                placeholder="Search libraries and questions"
                value={term}
                onChange={(e) => T(e.target.value)}
              />
              {libs
                .filter((l) => match(l, term))
                .map((l) => (
                  <a key={l.slug} href={url(lib(l))}>
                    {l.name}
                  </a>
                ))}
              {all
                .filter((q) =>
                  q.question.toLowerCase().includes(term.toLowerCase()),
                )
                .map((q) => (
                  <a key={q.id} href={url("interview#" + q.id)}>
                    {q.question}
                  </a>
                ))}
            </>
          )}
        </dialog>
      )}
      <main className="shell">
        {warning}
        {s.compare.length > 0 &&
          ["categories", "top-100"].includes(page) &&
          link("compare", "Compare (" + s.compare.length + ")")}
        {!page ? (
          <>
            <div className="hero">
              <h1 className="hero-title">Top React Libraries</h1>
              <p>
                Explore 100 libraries and practise 300 React interview
                questions.
              </p>
              <div className="bar">
                <a className="pill" href={url("top-100")}>
                  Explore Top 100 <ArrowRight size={18} />
                </a>
                {link("interview", "Start Interview Prep", "outline")}
              </div>
            </div>
            <div className="feature-grid">
              {[
                "Ranked libraries",
                "Categories",
                "Interview questions",
                "Importance tiers",
              ].map((label, i) => (
                <a
                  key={label}
                  href={url(
                    ["top-100", "categories", "interview", "methodology"][i],
                  )}
                >
                  <ArrowUpRight />
                  <strong>{[100, 10, 300, 3][i]}</strong>
                  {label}
                  <div className={"art a" + i}>
                    {Array.from({ length: [5, 9, 4, 3][i] }, (_, j) => (
                      <i key={j}>
                        {i === 0
                          ? ["{}", "⚛", "JS", "↗", "λ"][j]
                          : i === 2 && j === 3
                            ? "?"
                            : ""}
                      </i>
                    ))}
                  </div>
                </a>
              ))}
            </div>
            <section>
              <h2>Top 10 libraries</h2>
              {libs.slice(0, 10).map(row)}
              {link("top-100", "View all libraries")}
            </section>
            <section>
              <h2>Browse by category</h2>
              <div className="tiles">
                {Object.entries(cats).map(([k, v]) => (
                  <a key={k} href={url("categories/" + k)}>
                    {v} ↗
                  </a>
                ))}
              </div>
            </section>
            <section>
              <h2>Interview prep</h2>
              <div className="bar">
                {tiers
                  .slice(1)
                  .map((t, i) =>
                    link(
                      "interview?tier=" + (i + 1),
                      t + " · " + libs.filter((l) => l.tier === i + 1).length,
                      "outline",
                    ),
                  )}
              </div>
              <div className="distribution">
                {tiers.slice(1).map((t, i) => {
                  const count = libs.filter((l) => l.tier === i + 1).length;
                  return (
                    <a
                      key={t}
                      style={{ flex: count }}
                      data-tier={i + 1}
                      aria-label={count * 3 + " " + t + " questions"}
                      href={url("interview?tier=" + (i + 1))}
                    >
                      {count * 3}
                    </a>
                  );
                })}
              </div>
              <p>Questions by interview importance</p>
              {card(all[0])}
            </section>
            <h2>Compare libraries</h2>
            {comparisons}
          </>
        ) : (
          <>
            <h1>
              {cats[slug] ||
                library?.name ||
                (
                  {
                    ...nav,
                    progress: "Your progress",
                    practice: "Practice",
                    methodology: "Methodology",
                  } as Record<string, string>
                )[page]}
            </h1>
            {page === "top-100" && (
              <>
                {controls}
                <button onClick={() => update({ grid: !s.grid })}>
                  {s.grid ? "List" : "Grid"} view
                </button>
                <div className={s.grid ? "grid" : ""}>{visible.map(row)}</div>
              </>
            )}
            {page === "categories" && (
              <>
                {slug && (
                  <div
                    className="intro"
                    style={{
                      background:
                        gradients[Object.keys(cats).indexOf(slug) % 4],
                    }}
                  >
                    <CategoryIcon size={68} strokeWidth={1.4} />
                    <p>{scenario(slug)}</p>
                  </div>
                )}
                {!slug && (
                  <>
                    <p className="category-lead">
                      Choose a category to explore its libraries, examples and
                      interview questions.
                    </p>
                    <div
                      className="category-index"
                      role="navigation"
                      aria-label="Category guides"
                    >
                      {Object.entries(cats).map(([key, name], i) => {
                        const Icon = icons[i];
                        const group = libs.filter((l) => l.category === key);
                        return (
                          <a href={url("categories/" + key)} key={key}>
                            <span
                              style={{
                                background: gradients[i % gradients.length],
                              }}
                            >
                              <Icon size={22} aria-hidden />
                            </span>
                            <div>
                              <strong>{name}</strong>
                              <small>
                                {group.length} libraries ·{" "}
                                {group
                                  .slice(0, 2)
                                  .map((l) => l.name)
                                  .join(", ")}
                              </small>
                            </div>
                            <ArrowUpRight size={18} aria-hidden />
                          </a>
                        );
                      })}
                    </div>
                    <h2 className="collection-title">All libraries</h2>
                  </>
                )}
                {controls}
                {!slug && (
                  <div className="anchors">
                    <select
                      aria-label="Jump to category"
                      value=""
                      onChange={(e) => {
                        const key = e.target.value;
                        H(hidden.filter((id) => id !== key));
                        requestAnimationFrame(() =>
                          document.getElementById(key)?.scrollIntoView(),
                        );
                      }}
                    >
                      <option value="" disabled>
                        Jump to category
                      </option>
                      {Object.entries(cats).map(
                        ([k, v]) =>
                          visible.some((l) => l.category === k) && (
                            <option key={k} value={k}>
                              {v}
                            </option>
                          ),
                      )}
                    </select>
                    <button
                      onClick={() => H(hidden.length ? [] : Object.keys(cats))}
                    >
                      {hidden.length ? "Expand" : "Collapse"} all
                    </button>
                  </div>
                )}
                {Object.entries(cats).map(([k, v]) => {
                  let items = visible.filter((l) => l.category === k);
                  return items.length ? (
                    <section key={k} id={k}>
                      {!slug && (
                        <h3>
                          <button
                            aria-expanded={!hidden.includes(k)}
                            onClick={() => H(toggle(hidden, k))}
                          >
                            {v} ({items.length}) <ChevronDown />
                          </button>
                          {link("categories/" + k, "Study", "outline")}
                        </h3>
                      )}
                      {!hidden.includes(k) && items.map(row)}
                      {slug && (
                        <>
                          {link("practice?category=" + k, "Practice category")}
                          {results.map(card)}
                        </>
                      )}
                    </section>
                  ) : null;
                })}
              </>
            )}
            {["categories", "top-100"].includes(page) && !visible.length && (
              <p>No libraries match.</p>
            )}
            {page === "interview" && (
              <>
                {controls}
                <p>{results.length} questions</p>
                {get("group")
                  ? subset.map(
                      (l) =>
                        results.some((q) => q.l === l) && (
                          <section key={l.slug}>
                            <h3>{l.name}</h3>
                            {results.filter((q) => q.l === l).map(card)}
                          </section>
                        ),
                    )
                  : results.map(card)}
              </>
            )}
            {library && (
              <div className="docs">
                <aside>
                  {libs.map((l) => (
                    <a
                      aria-current={l === library ? "page" : undefined}
                      key={l.slug}
                      href={url(lib(l))}
                    >
                      {l.name}
                    </a>
                  ))}
                </aside>
                <article>
                  {cats[library.category]} / {library.package} {tier(library)}
                  {mark(slug)}
                  <p className="lead">{info(library).description}</p>
                  <details className="mobile-tree">
                    <summary>Browse this category</summary>
                    {libs
                      .filter((l) => l.category === library.category)
                      .map((l) => (
                        <a key={l.slug} href={url(lib(l))}>
                          {l.name}
                        </a>
                      ))}
                  </details>
                  <a href={info(library).url}>Official documentation ↗</a>
                  <p>
                    Package version{" "}
                    {sources[slug as keyof typeof sources].version} ·{" "}
                    <a href={library.npm}>npm ↗</a>
                  </p>
                  <h3 id="install">Installation</h3>
                  <div className="bar">
                    {["npm", "pnpm", "yarn"].map((x) => (
                      <button
                        aria-pressed={pm === x}
                        className={pm === x ? "pill" : "outline"}
                        key={x}
                        onClick={() => B(x)}
                      >
                        {x}
                      </button>
                    ))}
                  </div>
                  <pre>
                    {pm} {pm === "npm" ? "install" : "add"} {library.package}
                  </pre>
                  <button
                    onClick={async (e) => {
                      const btn = e.currentTarget;
                      try {
                        await navigator.clipboard.writeText(
                          pm +
                            (pm === "npm" ? " install " : " add ") +
                            library.package,
                        );
                        btn.textContent = "Copied";
                        setTimeout(() => (btn.textContent = "Copy"), 1400);
                      } catch {
                        alert("Select and copy the command above.");
                      }
                    }}
                  >
                    Copy
                  </button>
                  <p>Peer dependencies</p>
                  <code>
                    {Object.entries(
                      (
                        sources[slug as keyof typeof sources] as {
                          peers?: Record<string, string>;
                        }
                      ).peers || {},
                    )
                      .map(([k, v]) => k + " " + v)
                      .join(" · ") || "None listed"}
                  </code>
                  {details(library)}
                  <Suspense>
                    <Demo rank={library.rank} />
                  </Suspense>
                  <h3 id="questions">Interview questions</h3>
                  {results.map(card)}
                  <h3>Related tools</h3>
                  <p>{scenario(library.category)}</p>
                  {libs
                    .filter(
                      (l) => l.category === library.category && l !== library,
                    )
                    .map((l) => (
                      <a key={l.slug} href={url(lib(l))}>
                        {l.name} ·{" "}
                      </a>
                    ))}
                  <div className="bar">
                    {[libs[library.rank - 2], libs[library.rank]].map(
                      (l) => l && link(lib(l), l.name, "outline"),
                    )}
                  </div>
                </article>
                <aside>
                  <a href="#install">Installation</a>
                  <a href="#questions">Questions</a>
                </aside>
              </div>
            )}
            {page === "practice" &&
              (current ? (
                <>
                  <progress
                    aria-label="Session progress"
                    value={s.index}
                    max={s.deck.length}
                  />
                  <p>
                    {s.index + 1} / {s.deck.length} · {current.l.name}
                  </p>
                  <h3>{current.question}</h3>
                  {shown ? (
                    answer(current, true)
                  ) : (
                    <button className="pill" onClick={() => R(true)}>
                      Reveal answer
                    </button>
                  )}
                  <button
                    onClick={() => {
                      R(false);
                      update({ deck: [], index: 0 });
                    }}
                  >
                    End session
                  </button>
                </>
              ) : (
                <>
                  {s.deck.length > 0 && (
                    <h3>
                      {s.deck.filter((id) => s.grades[id] === 3).length} of{" "}
                      {s.deck.length} confident{" "}
                      <button
                        onClick={() =>
                          start(
                            all.filter(
                              (q) =>
                                s.deck.includes(q.id) && s.grades[q.id] !== 3,
                            ),
                          )
                        }
                      >
                        Retry missed
                      </button>
                    </h3>
                  )}
                  <p>
                    Choose a session. Reveal each answer, then rate your recall.
                  </p>
                  {select("category", "All categories", cats)}
                  <div className="modes">
                    {[
                      "Quick 10",
                      "Essential",
                      "Advanced",
                      "Category",
                      "Revision",
                      "Full",
                    ].map((x, i) => (
                      <button
                        className="mode"
                        disabled={i === 3 && !get("category")}
                        key={x}
                        onClick={() =>
                          start(
                            [
                              results,
                              results.filter((q) => q.l.tier === 1),
                              results.filter((q) => q.i === 2),
                              results,
                              revision,
                              all,
                            ][i],
                            i === 0 ? 10 : undefined,
                          )
                        }
                      >
                        <strong>{x}</strong>
                        <span>
                          {
                            [
                              "Ten random questions",
                              "Core concepts across T1",
                              "Production scenarios",
                              cats[get("category")] ||
                                "Choose a category first",
                              revision.length + " questions to revisit",
                              "All 300 questions",
                            ][i]
                          }
                        </span>
                        <ArrowUpRight />
                      </button>
                    ))}
                  </div>
                </>
              ))}
            {page === "compare" && (
              <>
                <select
                  aria-label="Compare libraries"
                  value=""
                  disabled={chosen.length >= 4}
                  onChange={(e) =>
                    filter(
                      "ids",
                      [...chosen.map((l) => l.slug), e.target.value].join(","),
                    )
                  }
                >
                  <option value="">Select 2–4 libraries</option>
                  {libs
                    .filter((l) => !chosen.includes(l))
                    .map((l) => (
                      <option value={l.slug} key={l.slug}>
                        {l.name}
                      </option>
                    ))}
                </select>
                {chosen.length >= 2 && (
                  <button
                    onClick={() =>
                      navigator.clipboard
                        .writeText(
                          location.origin +
                            url(
                              "compare?ids=" +
                                chosen.map((l) => l.slug).join(","),
                            ),
                        )
                        .then(() => alert("Comparison link copied"))
                    }
                  >
                    Copy comparison link
                  </button>
                )}
                {chosen.length > 0 && (
                  <div
                    className="comparison"
                    tabIndex={0}
                    role="region"
                    aria-label="Library comparison"
                  >
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">Library</th>
                          {chosen.map((l) => (
                            <th key={l.slug} scope="col">
                              <a href={url(lib(l))}>{l.name} ↗</a>
                              <button
                                aria-label={"Remove " + l.name}
                                onClick={() => {
                                  const ids = chosen
                                    .filter((x) => x !== l)
                                    .map((x) => x.slug);
                                  update({ compare: ids });
                                  filter("ids", ids.join(",") || ",");
                                }}
                              >
                                Remove
                              </button>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          "Purpose",
                          "Importance",
                          "How it works",
                          "API example",
                          "Constraints",
                          "Documentation",
                        ].map((label, i) => (
                          <tr key={label}>
                            <th scope="row">{label}</th>
                            {chosen.map((l) => (
                              <td key={l.slug}>
                                {
                                  [
                                    guide(l).summary,
                                    tier(l),
                                    qs[l.slug][0].answer,
                                    <pre key="api">{guide(l).code}</pre>,
                                    guide(l).limit,
                                    <a key="docs" href={info(l).url}>
                                      Official docs ↗
                                    </a>,
                                  ][i]
                                }
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {chosen.length >= 2 && (
                  <section>
                    <h3>Which should you use?</h3>
                    {pairIndex >= 0 ? (
                      <p>{advice[pairIndex]}</p>
                    ) : (
                      <>
                        {new Set(chosen.map((x) => x.category)).size > 1 && (
                          <p>
                            These packages address different parts of an
                            application. They can work together.
                          </p>
                        )}
                        {chosen.map((l) => (
                          <p key={l.slug}>
                            <strong>{l.name}</strong> · {guide(l).summary}{" "}
                            {guide(l).limit}
                          </p>
                        ))}
                      </>
                    )}
                  </section>
                )}
                <h3>Suggested comparisons</h3>
                {comparisons}
              </>
            )}
            {page === "progress" && (
              <>
                <p>Progress stays in this browser on this device.</p>
                {link("practice", current ? "Resume" : "Practice")}
                <h3>Mastery</h3>
                <p>
                  {all.filter((q) => s.grades[q.id] === 3).length} of 300
                  questions ·{" "}
                  {
                    libs.filter((l) =>
                      qs[l.slug].every(
                        (_, i) => s.grades[l.slug + "-" + i] === 3,
                      ),
                    ).length
                  }{" "}
                  of 100 libraries completed
                </p>
                {[...tiers.slice(1), ...Object.values(cats)].map((t) => {
                  const pool = all.filter(
                      (q) => tiers[q.l.tier] === t || cats[q.l.category] === t,
                    ),
                    n = pool.filter((q) => s.grades[q.id] === 3).length;
                  return (
                    <p className="meter" key={t}>
                      {t}{" "}
                      <progress aria-label={t} value={n} max={pool.length} />{" "}
                      {n}/{pool.length}
                    </p>
                  );
                })}
                <h3>Recent sessions</h3>
                {s.history.map((x) => (
                  <p key={x}>{x}</p>
                ))}
                <h3 id="bookmarks">Bookmarks</h3>
                {!s.marks.length && (
                  <p>
                    Use the bookmark icon beside a library or question to save
                    it here.
                  </p>
                )}
                {libs.filter((l) => s.marks.includes(l.slug)).map(row)}
                {all.filter((q) => s.marks.includes(q.id)).map(card)}
                <h3>Revision ({revision.length})</h3>
                {revision.map(card)}
                <div className="bar">
                  <a
                    download="progress.json"
                    href={
                      "data:application/json," +
                      encodeURIComponent(JSON.stringify(s))
                    }
                  >
                    Export JSON
                  </a>
                  <input
                    type="file"
                    aria-label="Import progress JSON"
                    accept=".json,application/json"
                    onChange={async (e) => {
                      try {
                        const n = JSON.parse(await e.target.files![0].text());
                        if (!valid(n)) throw Error();
                        update(n);
                      } catch {
                        alert("Invalid backup");
                      }
                    }}
                  />
                  <button
                    onClick={() =>
                      confirm("Reset all progress?") && update(initial)
                    }
                  >
                    Reset
                  </button>
                </div>
              </>
            )}
            {page === "methodology" && (
              <article>
                Ranks reflect breadth of use, utility across projects and
                relevance to React development. They are editorial choices, not
                download counts. The directory includes tools, frameworks and
                supporting packages. <h3>Interview importance</h3>Essential
                covers common concepts. Important covers practical working
                knowledge. Specialized focuses on particular roles. Each library
                has three editorial questions progressing from concepts to
                production decisions. Check linked publisher documentation for
                updates. Package metadata snapshot · 23 December 2026. For
                corrections, include the library, question and a link to the
                relevant documentation in a repository issue.
              </article>
            )}
          </>
        )}
      </main>
      <footer>
        <div className="shell">
          <h2>Ready to practise?</h2>
          {link("practice", "Start practice", "outline")}
          <div className="bar">
            {links}
            <a href={url("progress")}>Progress</a>
            <a href={url("methodology")}>Methodology</a>
          </div>
        </div>
      </footer>
    </>
  );
}
