import mementoMark from "../Memento.svg";
import moriMark from "../Mori.svg";
import memoriMark from "../logo.svg";
import { meaningCards } from "../data/landing";

const defaultMeaningMark = { src: memoriMark, className: "meaning-mark-logo" };
const meaningMarks = [
  { src: mementoMark, className: "meaning-mark-tint meaning-mark-memento" },
  { src: moriMark, className: "meaning-mark-tint meaning-mark-mori" },
  defaultMeaningMark
];

export function MeaningSection() {
  return (
    <section className="section meaning-section section-transition" id="about" aria-labelledby="about-title">
      <div className="section-intro reveal">
        <p className="eyebrow">The Meaning of Memori</p>
        <h2 id="about-title">
          Built for <span>memory</span>, continuity, and <span>purpose</span>.
        </h2>
        <p>Memori brings systems, records, workflows, and people into one intelligent foundation designed to last.</p>
      </div>

      <div className="meaning-grid stagger-group">
        {meaningCards.map((card, index) => {
          const mark = meaningMarks[index] ?? defaultMeaningMark;
          return (
            <article className="meaning-card stagger-item" key={card.title}>
              <span className="meaning-index">{card.index}</span>
              <span className="meaning-icon" aria-hidden="true">
                <img className={`meaning-mark ${mark.className}`} src={mark.src} alt="" />
              </span>
              <h3>{card.title}</h3>
              <span className="meaning-rule" aria-hidden="true" />
              <p>{card.description}</p>
            </article>
          );
        })}
      </div>
      <p className="meaning-signoff reveal">One foundation. Endless possibilities.</p>
    </section>
  );
}
