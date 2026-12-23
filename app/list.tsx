import { List } from "react-window";
import { useState } from "react";
export default function Rows() {
  const [n, N] = useState(0);
  return (
    <>
      Visible range starts at {n + 1}
      <List
        style={{ height: 220 }}
        rowCount={10000}
        rowHeight={36}
        onRowsRendered={(r) => N(r.startIndex)}
        rowProps={{}}
        rowComponent={({ index, style }) => (
          <div style={style}>Item {index + 1}</div>
        )}
      />
    </>
  );
}
