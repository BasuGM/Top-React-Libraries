import { QueryClient, useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
export default function Cache() {
  const [client] = useState(() => new QueryClient()),
    q = useQuery(
      {
        queryKey: ["sample"],
        queryFn: async () => new Date().toLocaleTimeString(),
        staleTime: 5000,
      },
      client,
    );
  const [age, setAge] = useState(0);
  useEffect(() => {
    const interval = setInterval(
      () => setAge(Math.min(5000, Date.now() - q.dataUpdatedAt)),
      100,
    );
    return () => clearInterval(interval);
  }, [q.dataUpdatedAt]);
  return (
    <>
      <p>
        Local clock · {q.data} · {q.isStale ? "Stale" : "Fresh for 5 seconds"}
      </p>
      <progress
        aria-label="Cache age"
        max={5000}
        value={q.isStale ? 5000 : age}
      />
      <button onClick={() => q.refetch()}>Refetch</button>
      <button onClick={() => client.invalidateQueries({ refetchType: "none" })}>
        Invalidate
      </button>
    </>
  );
}
