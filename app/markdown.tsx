import Markdown from "react-markdown";
import { useState } from "react";
export default function Preview() {
  const [v, V] = useState("**Live** preview");
  return (
    <>
      <textarea
        aria-label="Markdown"
        value={v}
        onChange={(e) => V(e.target.value)}
      />
      <Markdown skipHtml disallowedElements={["img", "a"]}>
        {v}
      </Markdown>
    </>
  );
}
