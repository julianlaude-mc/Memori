import {
  ArrowUpRight,
  Building2,
  Cloud,
  GraduationCap,
  HeartPulse,
  Landmark,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Solution = {
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#solutions" },
  { label: "Features", href: "#features" },
  { label: "Resources", href: "#resources" },
  { label: "Contact", href: "#contact" }
];

export const heroTrust = [
  "Enterprise Security",
  "Cloud Native",
  "Reliable & Scalable",
  "User Centered"
];

export const organizationLogos = [
  "Provincial Government",
  "City Innovation",
  "Northern University",
  "FutureTech Solutions",
  "Community First",
  "Greenfield Development"
];

export const meaningCards = [
  {
    index: "01",
    title: "Memento",
    description: "A reminder that time is precious."
  },
  {
    index: "02",
    title: "Mori",
    description: "A promise of permanence."
  },
  {
    index: "03",
    title: "Memori",
    description: "One system for a lifetime."
  }
];

export const features: Feature[] = [
  {
    icon: Workflow,
    title: "Unified and Integrated",
    description: "Connect essential workflows, data, and teams inside one cohesive operating system."
  },
  {
    icon: ShieldCheck,
    title: "Secure and Reliable",
    description: "Protect critical records and processes with dependable architecture and thoughtful safeguards."
  },
  {
    icon: ArrowUpRight,
    title: "Scalable and Flexible",
    description: "Adapt as departments, campuses, agencies, or enterprises grow and change over time."
  },
  {
    icon: Zap,
    title: "Efficient and Automated",
    description: "Reduce repetitive work with smart automations that keep operations moving smoothly."
  },
  {
    icon: Users,
    title: "User-Centered Design",
    description: "Give every user a clean, intuitive experience that feels calm and easy to navigate."
  },
  {
    icon: Cloud,
    title: "Always Accessible",
    description: "Support access across devices and teams so work remains connected wherever it happens."
  }
];

export const solutions: Solution[] = [
  {
    icon: Landmark,
    label: "Government",
    title: "Connected public service",
    description: "Unify citizen records, internal workflows, and agency coordination with dependable clarity."
  },
  {
    icon: GraduationCap,
    label: "Education",
    title: "Student-centered operations",
    description: "Bring enrollment, academic services, communications, and institutional memory together."
  },
  {
    icon: HeartPulse,
    label: "Healthcare",
    title: "Reliable care coordination",
    description: "Support secure patient-adjacent workflows, staff collaboration, and continuity of service."
  },
  {
    icon: Building2,
    label: "Enterprise",
    title: "Smarter organizational systems",
    description: "Give teams a unified foundation for operations, automation, reporting, and growth."
  }
];

export const footerLinks = ["About", "Solutions", "Features", "Resources"];

export const accentIcons = [LockKeyhole, Sparkles, ShieldCheck, Users];
