import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef } from "react";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { slugify } from "./content";

const text = (c: unknown): string => (typeof c === "string" ? c : Array.isArray(c) ? c.map(text).join("") : "");

const components = {
  ArchitectureDiagram,
  h2: (p: ComponentPropsWithoutRef<"h2">) => <h2 id={slugify(text(p.children))} className="prose-h2" {...p} />,
  h3: (p: ComponentPropsWithoutRef<"h3">) => <h3 id={slugify(text(p.children))} className="prose-h3" {...p} />,
  a: (p: ComponentPropsWithoutRef<"a">) => <a className="link-u prose-a" {...p} />,
};

/** Server-rendered MDX (all text ships as HTML). */
export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote source={source} components={components} />
    </div>
  );
}

/** Splits a case-study MDX body into named sections by its `## Heading`s. */
export function splitSections(body: string) {
  const out: Record<string, string> = {};
  const parts = body.split(/^## /m);
  out._intro = parts.shift() ?? "";
  for (const p of parts) {
    const nl = p.indexOf("\n");
    out[p.slice(0, nl).trim().toLowerCase()] = p.slice(nl + 1).trim();
  }
  return out;
}
