import { ArrowRight, BarChart3, Bell, FileText, LayoutDashboard, Link2, Search, ShieldCheck } from "lucide-react";
import mementoMark from "../Memento.svg";
import moriMark from "../Mori.svg";
import memoriMark from "../logo.svg";
import { features, footerLinks, meaningCards, solutions } from "../data/landing";
import { Brand } from "./Brand";
import { ContainerScroll } from "./ui/container-scroll-animation";
import { GetStartedButton } from "./ui/get-started-button";

const defaultMeaningMark = { src: memoriMark, className: "meaning-mark-logo" };
const meaningMarks = [
  { src: mementoMark, className: "meaning-mark-tint meaning-mark-memento" },
  { src: moriMark, className: "meaning-mark-tint meaning-mark-mori" },
  defaultMeaningMark
];
const previewNavigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Connections", icon: Link2 },
  { label: "Documents", icon: FileText },
  { label: "Security", icon: ShieldCheck }
];
const previewMetrics = [
  { label: "Records Secured", value: "12,540", delta: "+12.5%" },
  { label: "Active Today", value: "1,024", delta: "+8.2%" },
  { label: "Integrations", value: "8,631", delta: "+15.3%" },
  { label: "Uptime", value: "99.99%", delta: "Excellent" }
];
const previewActivity = [
  { label: "Document verified", time: "2 min ago" },
  { label: "Workflow connected", time: "10 min ago" },
  { label: "Security review complete", time: "1 hr ago" }
];
const previewBars = [32, 58, 46, 70, 54, 66, 82, 74];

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

export function ResourcesSection() {
  return (
    <section className="section resources-section section-transition" id="resources" aria-labelledby="resources-title">
      <ContainerScroll
        titleComponent={
          <div className="showcase-heading">
            <p className="eyebrow">Platform Preview</p>
            <h2 id="resources-title">
              Every record. Every workflow. <span>One clear system.</span>
            </h2>
            <p>
              An intelligent command view designed for secure, connected operations and decisions that last.
            </p>
          </div>
        }
      >
        <div
          className="platform-preview"
          role="img"
          aria-label="Memori platform dashboard preview with secured records, integrations, system activity, and performance data."
        >
          <div className="preview-sidebar" aria-hidden="true">
            <p className="preview-wordmark">memori</p>
            <div className="preview-navigation">
              {previewNavigation.map((item, index) => (
                <span className={index === 0 ? "is-current" : ""} key={item.label}>
                  <item.icon size={16} />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
          <div className="preview-workspace" aria-hidden="true">
            <header className="preview-topbar">
              <p>Operations Dashboard</p>
              <span>
                <Search size={17} />
                <Bell size={17} />
              </span>
            </header>
            <div className="preview-metrics">
              {previewMetrics.map((metric) => (
                <div className="preview-metric" key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <small>{metric.delta}</small>
                </div>
              ))}
            </div>
            <div className="preview-detail">
              <div className="preview-activity">
                <p>System Activity</p>
                {previewActivity.map((activity) => (
                  <span key={activity.label}>
                    <ShieldCheck size={14} />
                    <strong>{activity.label}</strong>
                    <small>{activity.time}</small>
                  </span>
                ))}
              </div>
              <div className="preview-performance">
                <div>
                  <p>Performance Overview</p>
                  <BarChart3 size={16} />
                </div>
                <div className="preview-bars">
                  {previewBars.map((height, index) => (
                    <span key={height + index} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="cta-section section-transition" id="demo" aria-labelledby="cta-title">
      <div className="cta-banner reveal">
        <p className="eyebrow">Start with intention</p>
        <h2 id="cta-title">Let&rsquo;s build your legacy for a lifetime.</h2>
        <GetStartedButton href="mailto:hello@memori.systems" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer footer-transition" id="contact">
      <div className="footer-grid reveal">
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
      <div className="footer-bottom reveal">
        <span>&copy; {new Date().getFullYear()} Memori. All rights reserved.</span>
        <span>Privacy Policy</span>
        <span>Terms of Use</span>
      </div>
    </footer>
  );
}
