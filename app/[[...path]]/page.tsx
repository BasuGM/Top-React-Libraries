import catalog from "../../data/catalog.json";
const { libraries, categories } = catalog;
import Site from "../site";
export function generateStaticParams() {
  return [
    "",
    "top-100",
    "categories",
    "interview",
    "compare",
    "practice",
    "progress",
    "methodology",
    ...libraries.map((x) => "library/" + x.slug),
    ...Object.keys(categories).map((x) => "categories/" + x),
  ].map((x) => ({ path: x ? x.split("/") : [] }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  return <Site route={(await params).path?.join("/") || ""} />;
}
