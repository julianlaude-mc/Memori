import { useEffect } from "react";
import { CtaSection, FeaturesSection, Footer, MeaningSection, ResourcesSection, SolutionsSection } from "./components/Sections";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Chatbot } from "./components/Chatbot";
import { DottedSurface } from "./components/ui/dotted-surface";
import logoImage from "./logo.svg";

export function App() {
  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal, .stagger-group, .section-transition, .footer-transition");

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]') ?? document.createElement("link");
    icon.rel = "icon";
    icon.type = "image/svg+xml";
    icon.href = logoImage;
    if (!icon.parentNode) document.head.append(icon);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <div className="post-hero-surface">
          <DottedSurface />
          <MeaningSection />
          <FeaturesSection />
          <SolutionsSection />
          <ResourcesSection />
          <CtaSection />
        </div>
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
