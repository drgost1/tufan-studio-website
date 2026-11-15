import type { ReactNode } from "react";
import Link from "next/link";
import FloatingEmbers from "@/components/FloatingEmbers";
import CopyButton from "@/components/bloxbridge/CopyButton";
import { ExternalLinkIcon } from "@/components/Icons";
import { BLOX_BRIDGE } from "@/lib/bloxBridge";
import { BLOX_GUIDE_LIST, guidePath, type BloxGuide, type GuideBlock } from "@/lib/bloxGuides";

// `code`, **bold** and [label](href). Built as React nodes, never as HTML strings.
const INLINE_TOKEN = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
const LINK_TOKEN = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

const linkClass = "text-storm-light underline decoration-storm-red/50 underline-offset-4 transition-colors hover:text-storm-red";

function renderInline(text: string): ReactNode[] {
  return text.split(INLINE_TOKEN).map((part, index) => {
    if (!part) return null;
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={index} className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.9em] text-storm-light">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-storm-light">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = LINK_TOKEN.exec(part);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith("/")) {
        return (
          <Link key={index} href={href} className={linkClass}>
            {label}
          </Link>
        );
      }
      return (
        <a key={index} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      );
    }
    return part;
  });
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case "p":
      return <p className="text-base leading-relaxed text-storm-muted sm:text-[17px]">{renderInline(block.text)}</p>;
    case "list":
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item} className="relative pl-6 text-base leading-relaxed text-storm-muted sm:text-[17px]">
              <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rotate-45 bg-storm-red" />
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="space-y-0">
          {block.items.map((item, index) => (
            <li key={item} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-2 border-t border-white/10 py-4 first:border-t-0 first:pt-0">
              <span
                aria-hidden="true"
                className="font-heading text-2xl leading-none text-transparent [-webkit-text-stroke:1px_rgba(230,57,70,0.6)]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 text-base leading-relaxed text-storm-muted sm:text-[17px]">{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
    case "code":
      return (
        <div className="min-w-0 rounded-xl border border-white/10 bg-storm-black/80">
          <div className="flex items-center justify-between gap-3 border-b border-white/5 py-1.5 pl-4 pr-1.5">
            <span className="truncate text-[11px] font-semibold uppercase tracking-[0.2em] text-storm-red">{block.label}</span>
            <CopyButton text={block.code} label={`Copy: ${block.label}`} />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-storm-light/90 sm:text-sm">
            <code>{block.code}</code>
          </pre>
        </div>
      );
    case "note":
      return (
        <aside className="rounded-xl border border-storm-red/25 bg-storm-red/[0.06] p-4 text-sm leading-relaxed text-storm-light/85 sm:p-5 sm:text-base">
          {renderInline(block.text)}
        </aside>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-storm-black/60 text-[11px] uppercase tracking-[0.16em] text-storm-muted">
              <tr>
                {block.head.map((cell, index) => (
                  <th key={cell} scope="col" className={`p-3.5 font-semibold ${index === block.head.length - 1 ? "text-storm-red" : ""}`}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-white/5 align-top">
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th key={index} scope="row" className="p-3.5 font-medium text-storm-light">
                        {cell}
                      </th>
                    ) : (
                      <td key={index} className="p-3.5 text-storm-muted">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function GuideArticle({ guide }: { guide: BloxGuide }) {
  const related = BLOX_GUIDE_LIST.filter((other) => other.slug !== guide.slug);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-storm-black px-6 pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(230,57,70,0.14),transparent_50%)]" />
        <div className="pointer-events-none absolute inset-0 diamond-grid opacity-35" />
        <FloatingEmbers count={10} />

        <div className="relative z-10 mx-auto max-w-5xl min-w-0">
          <nav aria-label="Breadcrumb" className="rise-in mb-6 text-xs tracking-wide text-storm-muted">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="transition-colors hover:text-storm-red">Tufan Studio</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/${BLOX_BRIDGE.slug}`} className="transition-colors hover:text-storm-red">Roblox Studio MCP</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-storm-light">{guide.cardTitle}</li>
            </ol>
          </nav>

          <span className="rise-in [animation-delay:60ms] hud-kicker mb-5">{guide.kicker}</span>
          <h1 className="rise-in [animation-delay:120ms] mb-6 max-w-4xl text-4xl font-black uppercase leading-[0.98] tracking-[0.02em] text-storm-light sm:text-5xl md:text-6xl">
            {guide.titleLead} <span className="text-storm-red">{guide.titleAccent}</span>
          </h1>
          <p className="rise-in [animation-delay:200ms] mb-6 max-w-2xl text-base leading-relaxed text-storm-muted sm:text-lg">
            {guide.lead}
          </p>
          <p className="rise-in [animation-delay:260ms] text-xs uppercase tracking-[0.2em] text-storm-muted">
            By Tufan Studio · Updated <time dateTime={guide.updated}>{DATE_FORMAT.format(new Date(guide.updated))}</time>
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="relative bg-storm-dark px-6 py-14 sm:py-20 section-fade-top">
        <div className="relative z-10 mx-auto grid max-w-5xl min-w-0 gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          <nav aria-label="On this page" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-storm-red">On this page</p>
            <ol className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-white/10 lg:px-0 lg:pb-0">
              {guide.sections.map((section) => (
                <li key={section.id} className="shrink-0 lg:shrink">
                  <a
                    href={`#${section.id}`}
                    className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg border border-white/10 px-3 text-sm text-storm-muted transition-colors hover:border-storm-red/40 hover:text-storm-light lg:min-h-0 lg:whitespace-normal lg:rounded-none lg:border-0 lg:py-1.5 lg:pl-4 lg:hover:text-storm-red"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="min-w-0 space-y-14">
            {guide.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-5">
                <h2 className="text-2xl font-black tracking-tight text-storm-light sm:text-3xl">{section.heading}</h2>
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>

      {/* Related guides and the product */}
      <section className="relative overflow-hidden bg-storm-black px-6 pb-20 pt-16 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 diamond-grid opacity-25" />
        <div className="relative z-10 mx-auto max-w-5xl min-w-0">
          <span className="hud-kicker mb-4">Keep Going</span>
          <h2 className="mb-8 text-3xl font-black tracking-tight text-storm-light sm:text-4xl">
            MORE ROBLOX STUDIO <span className="text-storm-red">MCP GUIDES</span>
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((other) => (
              <Link
                key={other.slug}
                href={guidePath(other)}
                className="glass-card accent-line card-shimmer group relative min-w-0 overflow-hidden rounded-xl p-6 pl-8"
              >
                <h3 className="mb-2 text-xl font-bold text-storm-light transition-colors group-hover:text-storm-red">{other.cardTitle}</h3>
                <p className="text-sm leading-relaxed text-storm-muted">{other.cardSummary}</p>
              </Link>
            ))}
            <Link
              href={`/${BLOX_BRIDGE.slug}`}
              className="glass-card accent-line card-shimmer group relative min-w-0 overflow-hidden rounded-xl p-6 pl-8"
            >
              <h3 className="mb-2 text-xl font-bold text-storm-light transition-colors group-hover:text-storm-red">Tufan-Blox-Bridge</h3>
              <p className="text-sm leading-relaxed text-storm-muted">
                The free Roblox Studio MCP server and plugin: 87 tools, snapshots, git and a backdoor scanner.
              </p>
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={BLOX_BRIDGE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sheen glow-btn inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-storm-red px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-storm-red-dark sm:text-base"
            >
              Tufan-Blox-Bridge on GitHub
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
            <Link
              href={`/${BLOX_BRIDGE.slug}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-white/15 px-7 py-3.5 text-sm font-semibold text-storm-light transition-all duration-300 hover:border-storm-red/50 hover:bg-white/5 sm:text-base"
            >
              How it works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
