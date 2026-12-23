import "@fontsource-variable/dm-sans/index.css";
import "../data/design-tokens.css";
import "./style.css";
export const metadata = {
  icons: { icon: (process.env.NEXT_PUBLIC_BASE || "") + "/mark.svg" },
  title: "Top React Libraries",
  description: "Explore 100 React libraries and practise interview questions.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
