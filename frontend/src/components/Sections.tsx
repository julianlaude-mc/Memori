import { ArrowRight, Hourglass, ShieldCheck, Sparkles } from "lucide-react";
import { features, footerLinks, meaningCards, solutions } from "../data/landing";
import { Brand } from "./Brand";

const meaningIcons = [Hourglass, ShieldCheck, Sparkles];

export function MeaningSection() {
  return (
    <section className="section meaning-section" id="about" aria-labelledby="about-title">
      <div className="section-intro reveal">
        <p className="eyebrow">The Meaning of Memori</p>
        <h2 id="about-title">
          Built for <span>memory</span>, continuity, and <span>purpose</span>.
        </h2>
        <p>Memori brings systems, records, workflows, and people into one intelligent foundation designed to last.</p>
      </div>

      <div className="meaning-grid">
        {meaningCards.map((card, index) => {
          const Icon = meaningIcons[index] ?? Sparkles;
          return (
            <article className="meaning-card reveal" key={card.title}>
              <span className="meaning-index">{card.index}</span>
              <span className="meaning-icon" aria-hidden="true">
                <Icon size={36} />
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

export function FeaturesSection() {
  return (
    <section className="section feature-section" id="features" aria-labelledby="features-title">
      <div className="feature-panel">
        <div className="feature-heading reveal">
          <p className="eyebrow">Built to Empower</p>
          <h2 id="features-title">
            Everything needed in one <span>unified platform.</span>
          </h2>
          <p>Memori is designed around clarity, resilience, and long-term operational value.</p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card reveal" key={feature.title}>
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

export function SolutionsSection() {
  return (
    <section className="section solutions-section" id="solutions" aria-labelledby="solutions-title">
      <div className="section-intro reveal">
        <p className="eyebrow">Solutions</p>
        <h2 id="solutions-title">Purpose-built for organizations that serve people.</h2>
        <p>Memori supports high-trust environments where information, service, and continuity matter.</p>
      </div>

      <div className="solution-grid">
        {solutions.map((solution) => (
          <article className="solution-card reveal" key={solution.label}>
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

export function ResourcesSection() {
  return (
    <section className="section resources-section" id="resources" aria-labelledby="resources-title">
      <div className="resources-panel reveal">
        <div>
          <p className="eyebrow">Resources</p>
          <h2 id="resources-title">Designed to evolve with every chapter.</h2>
        </div>
        <div className="resource-copy">
          <p>
            From discovery through deployment, Memori helps organizations clarify their systems, reduce friction, and build
            technology foundations that feel considered from day one.
          </p>
          <a href="#demo">
            Start a conversation <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="cta-section" id="demo" aria-labelledby="cta-title">
      <div className="cta-banner reveal">
        <p className="eyebrow">Start with intention</p>
        <h2 id="cta-title">Let&rsquo;s build your legacy for a lifetime.</h2>
        <a className="button button-primary" href="mailto:hello@memori.systems">
          Request a Demo
          <ArrowRight size={19} />
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Intelligent, unified systems for organizations that need continuity, clarity, and purpose.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          {footerLinks.map((link) => (
            <a href={`#${link.toLowerCase()}`} key={link}>
              {link}
            </a>
          ))}
        </nav>
        <div>
          <h2>Contact</h2>
          <a href="mailto:hello@memori.systems">hello@memori.systems</a>
          <a href="tel:+630000000000">+63 000 000 0000</a>
          <span>Manila, Philippines</span>
        </div>
        <div className="footer-action">
          <h2>Get Started</h2>
          <a className="footer-demo" href="#demo">
            Request a Demo <ArrowRight size={16} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} Memori. All rights reserved.</span>
        <span>Privacy Policy</span>
        <span>Terms of Use</span>
      </div>
    </footer>
  );
}
