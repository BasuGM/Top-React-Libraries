import { NumericFormat } from "react-number-format";
import { useState } from "react";
export default function Money() {
  const [v, V] = useState("");
  return (
    <>
      <NumericFormat
        aria-label="Price"
        thousandSeparator
        prefix="₹"
        decimalScale={2}
        onValueChange={(e) => V(e.value)}
      />{" "}
      Raw value · {v}
    </>
  );
}
