import { ArrowRight, Atom, BarChart3, Cloud, Globe2, GraduationCap, Landmark, ShieldCheck, TreePine, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import backgroundVideo from "../background.mp4";
import { heroTrust, organizationLogos } from "../data/landing";

const proofIcons: LucideIcon[] = [ShieldCheck, Cloud, BarChart3, UserRound];
const organizationIcons: LucideIcon[] = [Landmark, Atom, GraduationCap, Atom, TreePine, Globe2];

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
        <source src={backgroundVideo} type="video/mp4" />
      </video>
      <div className="hero-fallback" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-shell">
        <div className="hero-copy reveal">
          <p className="hero-eyebrow">Intelligent systems for enduring organizations</p>
          <h1 id="hero-title">
            One System
            <span> for a Lifetime</span>
          </h1>
          <p className="hero-subtitle">
            We build intelligent, unified systems that help organizations manage, connect, and evolve with purpose.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href="#demo">
              Request a Demo
              <ArrowRight size={19} />
            </a>
            <a className="button button-secondary" href="#solutions">
              Explore Solutions
              <ArrowRight size={19} />
            </a>
          </div>
        </div>

        <div className="hero-proof reveal">
          {heroTrust.map((item, index) => {
            const Icon = proofIcons[index] ?? ShieldCheck;
            return (
              <div className="hero-proof-item" key={item}>
                <span className="hero-proof-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <p>{item}</p>
              </div>
            );
          })}
        </div>

        <div className="hero-trust reveal" aria-label="Trusted by organizations">
          <p>Trusted by organizations who build for tomorrow</p>
          <div className="hero-trust-list">
            {organizationLogos.map((name, index) => {
              const Icon = organizationIcons[index] ?? Landmark;
              return (
                <span className="hero-organization" key={name}>
                  <Icon aria-hidden="true" size={28} />
                  <span>{name}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
