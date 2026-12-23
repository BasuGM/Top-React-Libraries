import { useState, useRef, lazy, Suspense } from "react";
const demos: Record<number, ReturnType<typeof lazy>> = {
  11: lazy(() => import("./counter")),
  26: lazy(() => import("./list")),
  3: lazy(() => import("./cache")),
  33: lazy(() => import("./motion")),
  75: lazy(() => import("./markdown")),
  93: lazy(() => import("./money")),
  5: lazy(() => import("./form")),
  76: lazy(() => import("./toast")),
  74: lazy(() => import("./drop")),
};
type Example = [string, string, (v: string) => Promise<unknown>];
const examples: Record<number, Example> = {
  2: [
    "Dispatch an amount to the cart",
    "2",
    async (v) => {
      const { createSlice } = await import("@reduxjs/toolkit");
      const c = createSlice({
        name: "cart",
        initialState: 1,
        reducers: { add: (s, a) => s + a.payload },
      });
      return { initial: 1, total: c.reducer(1, c.actions.add(Number(v))) };
    },
  ],
  12: [
    "Parse an email address",
    "alex@example.org",
    async (v) => {
      let r = (await import("zod")).z.email().safeParse(v);
      return r.success ? r.data : r.error.issues[0].message;
    },
  ],
  21: [
    "Type active, busy or both",
    "active busy",
    async (v) =>
      (await import("clsx")).clsx("button", {
        selected: v.includes("active"),
        loading: v.includes("busy"),
      }),
  ],
  23: [
    "Cast input to an adult age",
    "17",
    async (v) => (await import("yup")).number().min(18).required().validate(v),
  ],
  25: [
    "Append a fruit to an immutable list",
    "Peach",
    async (v) => {
      let before = ["Pear"];
      return {
        before,
        after: (await import("immer")).produce(before, (d) => {
          d.push(v);
        }),
      };
    },
  ],
  30: [
    "Add calendar days to 1 March 2026",
    "30",
    async (v) =>
      (await import("date-fns"))
        .addDays(new Date(2026, 2, 1), Number(v))
        .toDateString(),
  ],
  43: [
    "Scale a number from 0–100 into a 300px plot",
    "65",
    async (v) =>
      (await import("d3-scale"))
        .scaleLinear()
        .domain([0, 100])
        .range([0, 300])
        .clamp(true)(Number(v)),
  ],
  46: [
    "Resolve conflicting utilities",
    "p-2 px-3 p-4 text-sm",
    async (v) => (await import("tailwind-merge")).twMerge(v),
  ],
  47: [
    "Choose primary or secondary",
    "primary",
    async (v) =>
      (await import("class-variance-authority")).cva("button", {
        variants: {
          tone: { primary: "bg-black text-white", secondary: "border" },
        },
      })({ tone: v === "primary" ? "primary" : "secondary" }),
  ],
  49: [
    "Write a quantity and read the derived cost",
    "5",
    async (v) => {
      let { atom, createStore } = await import("jotai"),
        s = createStore(),
        q = atom(0),
        total = atom((get) => get(q) * 12);
      s.set(q, Number(v));
      return s.get(total) + " USD";
    },
  ],
  50: [
    "Format today with a Day.js pattern",
    "DD MMM YYYY",
    async (v) => (await import("dayjs")).default().format(v),
  ],
  65: [
    "Add classes to a card",
    "compact highlighted",
    async (v) =>
      (await import("classnames")).default("card", v.split(" "), {
        highlighted: v.includes("highlighted"),
      }),
  ],
  88: [
    "Change a proxy and compare snapshots",
    "Updated",
    async (v) => {
      let { proxy, snapshot } = await import("valtio"),
        p = proxy({ name: "Initial" }),
        before = snapshot(p);
      p.name = v;
      return { before, after: snapshot(p) };
    },
  ],
  51: [
    "Change the icon size in pixels",
    "32",
    async (v) => Math.min(80, Math.max(12, Number(v))),
  ],
  16: [
    "Sort numeric ranks",
    "9,2,11,1",
    async (v) =>
      v
        .split(",")
        .map(Number)
        .sort((a, b) => a - b),
  ],
};
import { Star } from "lucide-react";
export default function Demo({ rank }: { rank: number }) {
  const [active, A] = useState(false),
    [value, V] = useState(examples[rank]?.[1] ?? "Save"),
    [output, O] = useState(""),
    ref = useRef<HTMLDivElement>(null);
  const Component = demos[rank];
  if (!Component && !examples[rank] && rank !== 6) return null;
  return (
    <section className="answer">
      <h3>Interactive example</h3>
      {!active ? (
        <button className="pill" onClick={() => A(true)}>
          Run demo
        </button>
      ) : Component ? (
        <Suspense fallback="Loading…">
          <Component />
        </Suspense>
      ) : (
        <>
          <label>
            {rank === 6
              ? "Find a button by accessible name"
              : examples[rank][0]}{" "}
            {rank === 16 && "(sorting simulation)"}
            <br />
            <input value={value} onChange={(e) => V(e.target.value)} />
          </label>
          {rank === 6 && (
            <div ref={ref}>
              <button onClick={() => V("Save")}>Save</button>
            </div>
          )}
          <button
            className="pill"
            onClick={async () => {
              try {
                const result =
                  rank === 6
                    ? !!(await import("@testing-library/dom")).queryByRole(
                        ref.current!,
                        "button",
                        { name: value },
                      )
                    : await examples[rank][2](value);
                O(JSON.stringify(result, null, 2));
              } catch (e) {
                O(String(e));
              }
            }}
          >
            Evaluate
          </button>
          <pre aria-live="polite">{output}</pre>
          {rank === 43 && (
            <div
              style={{
                height: 24,
                width: Number(output),
                maxWidth: "100%",
                background: "royalblue",
              }}
            />
          )}
          {rank === 51 && <Star size={Number(output) || 24} />}
        </>
      )}
    </section>
  );
}
