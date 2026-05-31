import { ArrowRight } from "lucide-react";
import { solutions } from "../data/landing";

export function SolutionsSection() {
  return (
    <section className="section solutions-section section-transition" id="solutions" aria-labelledby="solutions-title">
      <div className="section-intro reveal">
        <p className="eyebrow">Solutions</p>
        <h2 id="solutions-title">Purpose-built for organizations that serve people.</h2>
        <p>Memori supports high-trust environments where information, service, and continuity matter.</p>
      </div>

      <div className="solution-grid stagger-group">
        {solutions.map((solution) => (
          <article className="solution-card stagger-item" key={solution.label}>
            <span className="card-icon" aria-hidden="true">
              <solution.icon size={24} />
            </span>
            <p className="solution-label">{solution.label}</p>
            <h3>{solution.title}</h3>
            <p>{solution.description}</p>
            <ArrowRight className="solution-arrow" size={18} aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}
