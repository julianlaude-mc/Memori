import { features } from "../data/landing";

export function FeaturesSection() {
  return (
    <section className="section feature-section section-transition" id="features" aria-labelledby="features-title">
      <div className="feature-panel">
        <div className="feature-heading reveal">
          <p className="eyebrow">Built to Empower</p>
          <h2 id="features-title">
            Everything needed in one <span>unified platform.</span>
          </h2>
          <p>Memori is designed around clarity, resilience, and long-term operational value.</p>
        </div>

        <div className="feature-grid stagger-group">
          {features.map((feature) => (
            <article className="feature-card stagger-item" key={feature.title}>
              <span className="card-icon" aria-hidden="true">
                <feature.icon size={24} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
