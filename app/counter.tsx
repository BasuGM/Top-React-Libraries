import { create } from "zustand";
const useCount = create<{ n: number }>(() => ({ n: 0 }));
function Read() {
  return <strong>Second subscriber · {useCount((s) => s.n)}</strong>;
}
export default function Counter() {
  const n = useCount((s) => s.n);
  return (
    <>
      <button onClick={() => useCount.setState({ n: n + 1 })}>
        Increment · {n}
      </button>
      <Read />
      <button onClick={() => useCount.setState({ n: 0 })}>Reset</button>
    </>
  );
}
