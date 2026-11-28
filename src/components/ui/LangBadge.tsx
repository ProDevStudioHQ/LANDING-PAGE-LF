// Small badge marking a link to a page in another language (e.g. a French-only
// page linked from an English page). Screen readers hear "(in French)".
const NAMES: Record<string, string> = { fr: "in French", ar: "in Arabic", en: "in English" };

export default function LangBadge({ lang = "fr" }: { lang?: "fr" | "ar" | "en" }) {
  return (
    <span className="ml-1.5 inline-flex items-center rounded px-1 py-px text-[10px] font-bold leading-none tracking-wide align-middle border border-current/30 opacity-80">
      <span aria-hidden="true">{lang.toUpperCase()}</span>
      <span className="sr-only"> ({NAMES[lang]})</span>
    </span>
  );
}
