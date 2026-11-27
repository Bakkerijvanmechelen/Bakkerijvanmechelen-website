/** Splitst een titel in woorden die één voor één omhoog komen. De tekst staat maar één keer in de pagina, zodat zoekmachines en schermlezers de kop correct lezen. */
export default function Words({ text, delay = 120, accentClass = "" }: { text: string; delay?: number; accentClass?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className={`word ${/^\*\*.*\*\*[.,!?]?$/.test(w) ? accentClass : ""}`} style={{ animationDelay: `${delay + i * 110}ms` }}>
          {w.replace(/\*\*/g, "")}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
