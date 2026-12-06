import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ChartFrame from "@/components/ChartFrame";
import { Sparkle } from "@/components/Decor";
import { foodAccessStory } from "@/data/foodAccessStory";

const linkClass = "break-words font-semibold text-rose underline decoration-pink underline-offset-2 hover:text-ink";

// Plain text and link pieces, used for the sources list
function Parts({ parts }) {
  return parts.map((part, i) => {
    if (typeof part === "string") return <span key={i}>{part}</span>;
    return (
      <a key={i} href={part.href} target="_blank" rel="noreferrer" className={linkClass}>
        {part.text || part.href}
      </a>
    );
  });
}

// Data abstraction and 5Ws tables
function Table({ head, rows }) {
  return (
    <div className="my-8 overflow-x-auto rounded-3xl border border-line bg-cream/60">
      <table className="w-full min-w-[560px] text-left text-base">
        <thead className="bg-blush/60 text-ink">
          <tr>
            {head.map((cell, i) => (
              <th key={i} className="px-4 py-3 font-bold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-ink-soft">
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-line">
              {row.map((cell, c) => (
                <td key={c} className={`px-4 py-3 align-top ${c === 0 ? "font-semibold text-ink" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Renders one block of the report
function Block({ block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="pt-8 font-display text-3xl text-ink">{block.text}</h2>;
    case "list":
    case "olist": {
      const ListTag = block.type === "olist" ? "ol" : "ul";
      return (
        <ListTag className={`${block.type === "olist" ? "list-decimal" : "list-disc"} space-y-3 pl-6 marker:font-bold marker:text-rose`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ListTag>
      );
    }
    case "table":
      return <Table head={block.head} rows={block.rows} />;
    case "figure":
      // Only shows once an image is added in src/data/foodAccessStory.js
      if (!block.src) return null;
      return (
        <figure className="my-8">
          <img src={block.src} alt={block.caption} className="w-full rounded-3xl border border-line" loading="lazy" />
          <figcaption className="mt-3 text-center text-base italic text-ink-soft">{block.caption}</figcaption>
        </figure>
      );
    case "chart":
      return (
        <figure>
          <ChartFrame
            src={block.distance === "10" ? "/food-access/chart.html?distance=10" : "/food-access/chart.html"}
            name="food-access"
            title={`Percent of people living far from a supermarket by state, showing ${block.distance === "10" ? "10 miles" : "1 mile"} (Altair)`}
            height={900}
            minWidth={640}
          />
          {block.caption && <figcaption className="-mt-4 text-center text-base italic text-ink-soft">{block.caption}</figcaption>}
        </figure>
      );
    default:
      return (
        <p>
          {block.lead && <strong className="font-bold">{block.lead} </strong>}
          {block.parts ? <Parts parts={block.parts} /> : block.text}
        </p>
      );
  }
}

// Report page for the food access design study (mini design study for my visualization class)
function FoodAccess() {
  const story = foodAccessStory;
  return (
    <article className="px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <div className="mx-auto max-w-3xl">
        <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-rose">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>

        <header className="mb-12">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rose">
            <Sparkle className="h-3 w-3 text-pink" /> Design study
          </p>
          <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{story.title}</h1>
          <p className="mt-4 text-lg text-ink-soft">
            <strong className="font-bold text-ink">Name:</strong> {story.name}
          </p>
        </header>

        <div className="space-y-5 text-lg leading-relaxed text-ink">
          {story.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        <section className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-3xl text-ink">References</h2>
          <ul className="mt-5 list-disc space-y-3 pl-6 leading-relaxed text-ink-soft marker:text-pink">
            {story.sources.map((parts, i) => (
              <li key={i}>
                <Parts parts={parts} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}

export default FoodAccess;
