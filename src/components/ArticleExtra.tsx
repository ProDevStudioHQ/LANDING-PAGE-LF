import Link from "next/link";
import type { ExtraSection } from "@/config/blog-extras";

/** French spacing: no line break before ; : ? ! or inside « ». */
const nb = (t: string) => t.replace(/ (?=[;:?!»])/g, "\u00a0").replace(/« /g, "«\u00a0");

// Sections added above a CRM article (src/config/blog-extras.ts), in the same
// prose styles as the article itself.
export default function ArticleExtra({ sections }: { sections: ExtraSection[] }) {
  return (
    <div className="article-prose mb-12">
      {sections.map((s) => {
        const List = s.ordered ? "ol" : "ul";
        return (
          <section key={s.heading} className="article-extra">
            <h2>{nb(s.heading)}</h2>
            {s.text?.map((t) => <p key={t}>{nb(t)}</p>)}
            {s.list && <List>{s.list.map((t) => <li key={t}>{nb(t)}</li>)}</List>}
            {s.table && (
              <div className="article-table" role="region" aria-label={s.heading} tabIndex={0}>
                <table>
                  <thead>
                    <tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]}>
                        <th scope="row">{r[0]}</th>
                        {r.slice(1).map((c, i) => <td key={i} data-label={s.table!.head[i + 1]}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.note && <p>{s.note}</p>}
            {s.links?.map((l) => (
              <p key={l.href}><Link href={l.href}>{l.label}</Link></p>
            ))}
          </section>
        );
      })}
    </div>
  );
}
