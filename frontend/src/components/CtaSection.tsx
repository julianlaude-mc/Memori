import { GetStartedButton } from "./ui/get-started-button";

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
