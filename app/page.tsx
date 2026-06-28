"use client";

import React, { useState, useEffect, ReactNode, FormEvent, ChangeEvent } from "react";

// ─── Type Definitions ─────────────────────────────────────────────────────────

interface TypingEffectProps {
  phrases: string[];
}

interface MetricBadgeProps {
  value: string;
  label: string;
}

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
}

interface Metric {
  value: string;
  label: string;
}

interface Project {
  tag: string;
  title: string;
  period: string;
  desc: string;
  metrics: Metric[];
  stack: string[];
  color: string;
}

interface Cert {
  icon: string;
  title: string;
  detail: string;
  color: string;
}

interface Milestone {
  year: string;
  label: string;
  note: string;
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

// Extend CSSProperties to allow CSS custom properties
interface CSSPropertiesWithVars extends React.CSSProperties {
  [key: `--${string}`]: string | number;
}

// ─── Neural Pulse SVG (signature element) ────────────────────────────────────

function NeuralPulse(): React.JSX.Element {
  const pulsePath =
    "M0,60 L120,60 L150,20 L180,100 L210,40 L240,80 L270,60 L300,60 L340,60 L370,10 L400,110 L430,30 L460,90 L490,60 L520,60 L560,60 L590,35 L620,85 L650,50 L680,70 L710,60 L740,60 L780,60 L810,45 L840,75 L870,55 L900,60";

  return (
    <svg
      viewBox="0 0 900 120"
      xmlns="http://www.w3.org/2000/svg"
      className="neural-pulse"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0DFFD7" stopOpacity={0} />
          <stop offset="40%" stopColor="#0DFFD7" stopOpacity={0.9} />
          <stop offset="60%" stopColor="#6B7FD7" stopOpacity={0.7} />
          <stop offset="100%" stopColor="#0DFFD7" stopOpacity={0} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation={3} result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d={pulsePath}
        fill="none"
        stroke="url(#pulseGrad)"
        strokeWidth={2.5}
        filter="url(#glow)"
        className="pulse-path"
      />
      <circle r={5} fill="#0DFFD7" filter="url(#glow)" className="pulse-dot">
        <animateMotion dur="3s" repeatCount="indefinite" path={pulsePath} />
      </circle>
    </svg>
  );
}

// ─── Typing Effect ────────────────────────────────────────────────────────────

function TypingEffect({ phrases }: TypingEffectProps): React.JSX.Element {
  const [text, setText] = useState<string>("");
  const [phraseIdx, setPhraseIdx] = useState<number>(0);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [charIdx, setCharIdx] = useState<number>(0);

  useEffect(() => {
    const current: string = phrases[phraseIdx];
    const speed: number = deleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else {
          setCharIdx((i) => i + 1);
        }
      } else {
        setText(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setPhraseIdx((i) => (i + 1) % phrases.length);
          setCharIdx(0);
        } else {
          setCharIdx((i) => i - 1);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, phraseIdx, phrases]);

  return (
    <span className="typing-text">
      {text}
      <span className="cursor">|</span>
    </span>
  );
}

// ─── Metric Badge ─────────────────────────────────────────────────────────────

function MetricBadge({ value, label }: MetricBadgeProps): React.JSX.Element {
  return (
    <span className="metric-badge">
      <span className="metric-value">{value}</span>
      <span className="metric-label">{label}</span>
    </span>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionHeader({ eyebrow, title }: SectionHeaderProps): React.JSX.Element {
  return (
    <div className="section-header">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

// ─── Static Data ─────────────────────────────────────────────────────────────

const SKILLS: Record<string, string[]> = {
  "ML / AI": [
    "Regression",
    "Classification",
    "EDA",
    "Feature Engineering",
    "Model Evaluation",
    "Statistical Analysis",
    "Hyperparameter Tuning",
  ],
  Programming: ["Python", "SQL", "Git / GitHub", "VS Code", "Jupyter", "Google Colab"],
  "Libraries & Cloud": [
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Scikit-learn",
    "Microsoft Azure",
    "Power BI",
  ],
};

const PROJECTS: Project[] = [
  {
    tag: "Regression",
    title: "Laptop Price Predictor",
    period: "Mar – Apr 2026",
    desc: "End-to-end ML pipeline using Random Forest Regressor trained on 1,300+ hardware records. Includes full EDA, feature engineering, and cross-validation.",
    metrics: [
      { value: "R² 0.91", label: "Accuracy" },
      { value: "1,300+", label: "Records" },
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    color: "#0DFFD7",
  },
  {
    tag: "Classification",
    title: "Loan Approval Prediction",
    period: "Apr – May 2026",
    desc: "Binary classification model reducing credit risk exposure. Achieved 89% accuracy on 600+ applicant records with optimized decision thresholds.",
    metrics: [
      { value: "89%", label: "Accuracy" },
      { value: "−22%", label: "False Positives" },
    ],
    stack: ["Python", "Scikit-learn", "NumPy", "SQL"],
    color: "#6B7FD7",
  },
  {
    tag: "Research",
    title: "Carbon Fiber from Organic Waste",
    period: "Jan 2025 – Present",
    desc: "Hult Prize venture engineering a sustainable organic-waste-to-carbon-fiber conversion pipeline. Targeting measurable cost and emissions reduction at scale.",
    metrics: [
      { value: "−60%", label: "Target Cost" },
      { value: "−40%", label: "CO₂ Target" },
    ],
    stack: ["Research", "Sustainability", "Process Design"],
    color: "#F0A500",
  },
];

const CERTS: Cert[] = [
  {
    icon: "🏅",
    title: "Huawei HCIA-Artificial Intelligence",
    detail: "Perfect Score — 100%",
    color: "#FF3333",
  },
  {
    icon: "⭐",
    title: "HackerRank Python",
    detail: "5-Star Gold Badge · Problem Solving",
    color: "#F0A500",
  },
  {
    icon: "🔖",
    title: "HackerRank C Language",
    detail: "Certified",
    color: "#0DFFD7",
  },
  {
    icon: "📊",
    title: "DataCamp",
    detail: "ML & Data Analysis Tracks",
    color: "#6B7FD7",
  },
  {
    icon: "🗄️",
    title: "W3Schools SQL",
    detail: "Fundamentals Certified",
    color: "#0DFFD7",
  },
  {
    icon: "🚀",
    title: "ITIDA Gigs Freelance Program",
    detail: "Graduate",
    color: "#F0A500",
  },
];

const MILESTONES: Milestone[] = [
  {
    year: "2019",
    label: "Electrical Maintenance Technician",
    note: "Diagnosed 200+ hardware units · −30% diagnosis time",
  },
  {
    year: "2024",
    label: "Enrolled — AI Engineering, MNU",
    note: "Faculty of Engineering · Expected 2029",
  },
  {
    year: "2025",
    label: "Huawei HCIA-AI Certification",
    note: "Perfect score — 100%",
  },
  {
    year: "2025",
    label: "Hult Prize Project Initiated",
    note: "Carbon fiber from organic waste pipeline",
  },
  {
    year: "2026",
    label: "Microsoft Learn Student Ambassador",
    note: "Beta Milestone · Founded MCC MNU · 40+ members",
  },
  {
    year: "2026",
    label: "ML Projects Live on GitHub",
    note: "Laptop Price Predictor · Loan Approval Model",
  },
];

const FILTERS: string[] = ["All", "Regression", "Classification", "Research"];

const TYPING_PHRASES: string[] = [
  "Building intelligent systems.",
  "Turning data into decisions.",
  "ML pipelines that ship.",
  "From raw features to R² = 0.91.",
];

// ─── Main Portfolio Component ─────────────────────────────────────────────────

export default function Portfolio(): React.JSX.Element {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [navScrolled, setNavScrolled] = useState<boolean>(false);
  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [formSent, setFormSent] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = (): void => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setFormSent(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setFormSent(false), 4000);
  };

  const handleInputChange =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
      setFormState((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const filtered: Project[] =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tag === activeFilter);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --void: #050A14;
          --card: #0D1626;
          --card-hover: #111D35;
          --teal: #0DFFD7;
          --periwinkle: #6B7FD7;
          --body-text: #C8D4E8;
          --muted: #5A6A84;
          --border: #1E2D45;
          --white: #F0F4FF;
        }

        html { scroll-behavior: smooth; }

        body {
          font-family: 'Inter', sans-serif;
          background: var(--void);
          color: var(--body-text);
          line-height: 1.7;
          overflow-x: hidden;
        }

        /* ── NAV ── */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.2rem 5vw;
          transition: background 0.3s, backdrop-filter 0.3s, border-color 0.3s;
        }
        nav.scrolled {
          background: rgba(5,10,20,0.88);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border);
        }
        .nav-logo {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700; font-size: 1.1rem; color: var(--teal);
          letter-spacing: 0.05em; cursor: pointer;
          background: none; border: none;
        }
        .nav-links { display: flex; gap: 2rem; list-style: none; }
        .nav-links button {
          background: none; border: none; color: var(--body-text);
          font-family: 'Inter', sans-serif; font-size: 0.85rem;
          letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer;
          transition: color 0.2s;
        }
        .nav-links button:hover { color: var(--teal); }

        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          display: flex; flex-direction: column;
          justify-content: center; padding: 0 5vw;
          padding-top: 80px;
          position: relative; overflow: hidden;
        }
        .hero-bg-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(13,255,215,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(13,255,215,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .hero-eyebrow {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.75rem; font-weight: 500;
          letter-spacing: 0.25em; text-transform: uppercase;
          color: var(--teal); margin-bottom: 1.2rem;
          display: flex; align-items: center; gap: 0.8rem;
        }
        .hero-eyebrow::before {
          content: ''; display: block; width: 2.5rem; height: 1px;
          background: var(--teal);
        }
        .hero-name {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 700; line-height: 1.05;
          color: var(--white); margin-bottom: 0.5rem;
        }
        .hero-name span { color: var(--teal); }
        .hero-role {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(1.1rem, 2.5vw, 1.6rem);
          font-weight: 400; color: var(--muted);
          margin-bottom: 1.8rem; min-height: 2.4rem;
        }
        .hero-bio {
          max-width: 560px; font-size: 1rem; line-height: 1.8;
          color: var(--body-text); margin-bottom: 2.8rem;
        }
        .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
        .btn-primary {
          padding: 0.8rem 2rem; border-radius: 4px;
          background: var(--teal); color: var(--void);
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600; font-size: 0.9rem;
          letter-spacing: 0.05em; border: none; cursor: pointer;
          transition: box-shadow 0.25s, transform 0.2s;
        }
        .btn-primary:hover {
          box-shadow: 0 0 28px rgba(13,255,215,0.45);
          transform: translateY(-2px);
        }
        .btn-outline {
          padding: 0.8rem 2rem; border-radius: 4px;
          background: transparent; color: var(--teal);
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600; font-size: 0.9rem;
          letter-spacing: 0.05em;
          border: 1px solid rgba(13,255,215,0.4); cursor: pointer;
          transition: border-color 0.25s, background 0.25s;
        }
        .btn-outline:hover {
          border-color: var(--teal);
          background: rgba(13,255,215,0.06);
        }
        .hero-pulse-wrap {
          position: absolute; bottom: 0; left: 0; right: 0;
          opacity: 0.75;
        }
        .neural-pulse { width: 100%; display: block; }
        .pulse-path {
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          animation: drawPath 3s ease forwards;
        }
        @keyframes drawPath { to { stroke-dashoffset: 0; } }

        /* ── TYPING ── */
        .typing-text { color: var(--teal); }
        .cursor { color: var(--teal); animation: blink 0.9s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }

        /* ── SECTION SHARED ── */
        section { padding: 6rem 5vw; }
        section:nth-child(even) { background: rgba(13,22,38,0.5); }
        .section-header { margin-bottom: 3.5rem; }
        .eyebrow {
          display: block; font-size: 0.72rem; font-weight: 500;
          letter-spacing: 0.28em; text-transform: uppercase;
          color: var(--teal); margin-bottom: 0.7rem;
        }
        .section-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 700; color: var(--white); line-height: 1.15;
        }
        .section-title span { color: var(--teal); }

        /* ── ABOUT / TIMELINE ── */
        .about-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 4rem; align-items: start;
        }
        .about-text p { margin-bottom: 1.1rem; font-size: 0.97rem; }
        .stat-row {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1rem; margin-top: 2rem;
        }
        .stat-box {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 8px; padding: 1.2rem;
          text-align: center; transition: border-color 0.2s;
        }
        .stat-box:hover { border-color: var(--teal); }
        .stat-num {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.8rem; font-weight: 700; color: var(--teal);
          display: block;
        }
        .stat-lbl { font-size: 0.78rem; color: var(--muted); }
        .timeline { position: relative; padding-left: 1.5rem; }
        .timeline::before {
          content: ''; position: absolute; left: 0; top: 0; bottom: 0;
          width: 1px; background: var(--border);
        }
        .timeline-item { position: relative; margin-bottom: 2rem; padding-left: 1.5rem; }
        .timeline-item::before {
          content: ''; position: absolute; left: -1.95rem; top: 0.5rem;
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--teal); box-shadow: 0 0 8px var(--teal);
        }
        .timeline-year {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.72rem; font-weight: 600;
          letter-spacing: 0.15em; color: var(--teal); margin-bottom: 0.2rem;
        }
        .timeline-label { font-size: 0.95rem; font-weight: 500; color: var(--white); }
        .timeline-note { font-size: 0.82rem; color: var(--muted); }

        /* ── SKILLS ── */
        .skills-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;
        }
        .skill-category {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 10px; padding: 1.8rem;
          transition: border-color 0.25s, box-shadow 0.25s;
        }
        .skill-category:hover {
          border-color: rgba(13,255,215,0.3);
          box-shadow: 0 0 24px rgba(13,255,215,0.07);
        }
        .skill-cat-label {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.78rem; font-weight: 600;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--teal); margin-bottom: 1.2rem;
          display: flex; align-items: center; gap: 0.5rem;
        }
        .skill-cat-label::after {
          content: ''; flex: 1; height: 1px; background: var(--border);
        }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .skill-tag {
          padding: 0.35rem 0.85rem; border-radius: 20px;
          background: rgba(13,255,215,0.07);
          border: 1px solid rgba(13,255,215,0.15);
          font-size: 0.8rem; color: var(--body-text);
          transition: background 0.2s, border-color 0.2s, color 0.2s;
        }
        .skill-tag:hover {
          background: rgba(13,255,215,0.15);
          border-color: var(--teal); color: var(--white);
        }

        /* ── PROJECTS ── */
        .project-filters {
          display: flex; gap: 0.6rem; margin-bottom: 2.5rem; flex-wrap: wrap;
        }
        .filter-btn {
          padding: 0.4rem 1.1rem; border-radius: 20px;
          background: var(--card); border: 1px solid var(--border);
          font-size: 0.8rem; color: var(--muted); cursor: pointer;
          transition: all 0.2s; font-family: 'Inter', sans-serif;
        }
        .filter-btn.active, .filter-btn:hover {
          border-color: var(--teal); color: var(--teal);
          background: rgba(13,255,215,0.08);
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }
        .project-card {
          background: var(--card); border-radius: 12px;
          border: 1px solid var(--border);
          padding: 1.8rem; display: flex; flex-direction: column;
          transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
          position: relative; overflow: hidden;
        }
        .project-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0;
          height: 2px; background: var(--accent-color);
          opacity: 0; transition: opacity 0.25s;
        }
        .project-card:hover {
          border-color: rgba(13,255,215,0.25);
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4);
        }
        .project-card:hover::before { opacity: 1; }
        .project-tag {
          font-size: 0.7rem; font-weight: 600; letter-spacing: 0.2em;
          text-transform: uppercase; margin-bottom: 0.8rem;
        }
        .project-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.15rem; font-weight: 600;
          color: var(--white); margin-bottom: 0.3rem;
        }
        .project-period { font-size: 0.78rem; color: var(--muted); margin-bottom: 1rem; }
        .project-desc {
          font-size: 0.88rem; line-height: 1.7; flex: 1; margin-bottom: 1.2rem;
        }
        .project-metrics {
          display: flex; gap: 0.7rem; flex-wrap: wrap; margin-bottom: 1.2rem;
        }
        .metric-badge {
          display: flex; flex-direction: column; align-items: center;
          padding: 0.5rem 0.9rem; border-radius: 6px;
          background: rgba(13,255,215,0.08);
          border: 1px solid rgba(13,255,215,0.2);
        }
        .metric-value {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1rem; font-weight: 700; color: var(--teal);
        }
        .metric-label { font-size: 0.65rem; color: var(--muted); letter-spacing: 0.1em; }
        .project-stack { display: flex; gap: 0.4rem; flex-wrap: wrap; }
        .stack-chip {
          padding: 0.25rem 0.6rem; border-radius: 4px;
          background: rgba(107,127,215,0.1);
          border: 1px solid rgba(107,127,215,0.2);
          font-size: 0.72rem; color: var(--periwinkle);
        }

        /* ── CERTIFICATIONS ── */
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.2rem;
        }
        .cert-card {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 10px; padding: 1.4rem;
          display: flex; align-items: flex-start; gap: 1rem;
          transition: border-color 0.25s, box-shadow 0.25s;
        }
        .cert-card:hover {
          border-color: rgba(13,255,215,0.25);
          box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }
        .cert-icon { font-size: 1.6rem; flex-shrink: 0; }
        .cert-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.92rem; font-weight: 600; color: var(--white);
          margin-bottom: 0.25rem;
        }
        .cert-detail { font-size: 0.8rem; color: var(--muted); }

        /* ── CONTACT ── */
        .contact-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 4rem;
        }
        .contact-info h3 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.3rem; font-weight: 600; color: var(--white);
          margin-bottom: 1rem;
        }
        .contact-info p { font-size: 0.93rem; margin-bottom: 2rem; }
        .contact-links { display: flex; flex-direction: column; gap: 0.8rem; }
        .contact-link {
          display: flex; align-items: center; gap: 0.8rem;
          font-size: 0.9rem; color: var(--body-text);
          text-decoration: none; transition: color 0.2s;
        }
        .contact-link:hover { color: var(--teal); }
        .contact-link-icon {
          width: 36px; height: 36px; border-radius: 8px;
          background: var(--card); border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem; flex-shrink: 0;
          transition: border-color 0.2s, background 0.2s;
        }
        .contact-link:hover .contact-link-icon {
          border-color: var(--teal);
          background: rgba(13,255,215,0.08);
        }
        .contact-form { display: flex; flex-direction: column; gap: 1.1rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
        .form-group label {
          font-size: 0.78rem; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--muted);
        }
        .form-group input,
        .form-group textarea {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 6px; padding: 0.8rem 1rem;
          color: var(--white); font-family: 'Inter', sans-serif;
          font-size: 0.9rem; outline: none; resize: vertical;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--teal);
          box-shadow: 0 0 0 3px rgba(13,255,215,0.08);
        }
        .form-success {
          padding: 0.8rem 1.2rem; border-radius: 6px;
          background: rgba(13,255,215,0.1);
          border: 1px solid rgba(13,255,215,0.3);
          color: var(--teal); font-size: 0.9rem; text-align: center;
        }

        /* ── FOOTER ── */
        footer {
          text-align: center; padding: 2.5rem 5vw;
          border-top: 1px solid var(--border);
          font-size: 0.8rem; color: var(--muted);
        }
        footer span { color: var(--teal); }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .skills-grid { grid-template-columns: 1fr 1fr; }
          nav { display: none; }
        }
        @media (max-width: 600px) {
          .skills-grid { grid-template-columns: 1fr; }
          .stat-row { grid-template-columns: repeat(2, 1fr); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pulse-path { animation: none; stroke-dashoffset: 0; }
          .cursor { animation: none; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav className={navScrolled ? "scrolled" : ""}>
        <button className="nav-logo" onClick={() => scrollTo("hero")}>
          AE·B
        </button>
        <ul className="nav-links">
          {(["about", "skills", "projects", "certifications", "contact"] as const).map(
            (s) => (
              <li key={s}>
                <button onClick={() => scrollTo(s)}>{s}</button>
              </li>
            )
          )}
        </ul>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-eyebrow">Machine Learning Engineer</div>
        <h1 className="hero-name">
          Ahmed
          <br />
          <span>El-Bahwi</span>
        </h1>
        <p className="hero-role">
          <TypingEffect phrases={TYPING_PHRASES} />
        </p>
        <p className="hero-bio">
          AI Engineering student, Microsoft Learn Student Ambassador, and founder of
          MCC MNU — scaling ML education to 40+ engineers while shipping end-to-end
          ML models that hit production metrics.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo("projects")}>
            View Projects
          </button>
          <button className="btn-outline" onClick={() => scrollTo("contact")}>
            Get in Touch
          </button>
        </div>
        <div className="hero-pulse-wrap">
          <NeuralPulse />
        </div>
      </section>

      {/* ── ABOUT & MILESTONES ── */}
      <section id="about">
        <SectionHeader eyebrow="Background" title="About & Milestones" />
        <div className="about-grid">
          <div className="about-text">
            <p>
              I&apos;m an AI Engineering student at Mansoura National University with a
              hands-on background that predates my degree — five years diagnosing
              hardware failures systematically taught me root-cause thinking before
              I ever opened a Jupyter notebook.
            </p>
            <p>
              Today I build end-to-end ML pipelines, lead technical communities, and
              mentor peers through applied ML, data science, and Power BI tracks.
              My Huawei HCIA-AI certification (100% score) reflects the standard I
              hold myself to: no shortcuts on fundamentals.
            </p>
            <p>
              I&apos;m actively pursuing freelance ML projects on Mostaql and Upwork,
              with current focus on supervised learning, predictive modeling, and
              Arabic-language-first AI systems.
            </p>
            <div className="stat-row">
              <div className="stat-box">
                <span className="stat-num">40+</span>
                <span className="stat-lbl">Members Mentored</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">0.91</span>
                <span className="stat-lbl">Best R² Score</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">100%</span>
                <span className="stat-lbl">HCIA-AI Score</span>
              </div>
            </div>
          </div>

          <div className="timeline">
            {MILESTONES.map((m: Milestone, i: number) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-year">{m.year}</div>
                <div className="timeline-label">{m.label}</div>
                <div className="timeline-note">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section id="skills">
        <SectionHeader
          eyebrow="Capabilities"
          title={
            <>
              Tech <span>Stack</span>
            </>
          }
        />
        <div className="skills-grid">
          {Object.entries(SKILLS).map(([cat, tags]: [string, string[]]) => (
            <div className="skill-category" key={cat}>
              <div className="skill-cat-label">{cat}</div>
              <div className="skill-tags">
                {tags.map((t: string) => (
                  <span className="skill-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects">
        <SectionHeader
          eyebrow="Work"
          title={
            <>
              Featured <span>Projects</span>
            </>
          }
        />
        <div className="project-filters">
          {FILTERS.map((f: string) => (
            <button
              key={f}
              className={`filter-btn ${activeFilter === f ? "active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {filtered.map((p: Project) => (
            <div
              className="project-card"
              key={p.title}
              style={{ "--accent-color": p.color } as React.CSSProperties}
                
              
            >
              <div className="project-tag" style={{ color: p.color }}>
                {p.tag}
              </div>
              <div className="project-title">{p.title}</div>
              <div className="project-period">{p.period}</div>
              <div className="project-desc">{p.desc}</div>
              <div className="project-metrics">
                {p.metrics.map((m: Metric) => (
                  <MetricBadge key={m.label} value={m.value} label={m.label} />
                ))}
              </div>
              <div className="project-stack">
                {p.stack.map((s: string) => (
                  <span className="stack-chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications">
        <SectionHeader
          eyebrow="Credentials"
          title={
            <>
              Certifications & <span>Badges</span>
            </>
          }
        />
        <div className="certs-grid">
          {CERTS.map((c: Cert) => (
            <div className="cert-card" key={c.title}>
              <div className="cert-icon">{c.icon}</div>
              <div>
                <div className="cert-title">{c.title}</div>
                <div className="cert-detail">{c.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact">
        <SectionHeader
          eyebrow="Say Hello"
          title={
            <>
              Get in <span>Touch</span>
            </>
          }
        />
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Open to opportunities.</h3>
            <p>
              Available for freelance ML projects, research collaborations, and
              community partnerships. Based in Mansoura, Egypt — working globally.
            </p>
            <div className="contact-links">
              <a className="contact-link" href="mailto:ahmedalpahwy@gmail.com">
                <div className="contact-link-icon">✉️</div>
                ahmedalpahwy@gmail.com
              </a>
              <a className="contact-link" href="tel:+201157408339">
                <div className="contact-link-icon">📞</div>
                +20 115 740 8339
              </a>
              <a 
  className="contact-link" 
  href="https://linkedin.com/in/ahmedelbahwy/" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <span className="contact-link-icon">🔗</span>
  linkedin.com/in/ahmedelbahwy
</a>
              <a
                className="contact-link"
                href="https://github.com/ahmedelbahwy2-ui"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact-link-icon">🐙</div>
                github.com/ahmedelbahwy2-ui
              </a>
              <a className="contact-link" href="#">
                <div className="contact-link-icon">📍</div>
                Mansoura, Egypt
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Full name"
                value={formState.name}
                onChange={handleInputChange("name")}
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="you@example.com"
                value={formState.email}
                onChange={handleInputChange("email")}
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                required
                placeholder="Tell me about your project or opportunity…"
                value={formState.message}
                onChange={handleInputChange("message")}
              />
            </div>
            {formSent ? (
              <div className="form-success">
                ✓ Message received — I&apos;ll reply within 24 hours.
              </div>
            ) : (
              <button type="submit" className="btn-primary">
                Send Message →
              </button>
            )}
          </form>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <p>
          Designed & built by <span>Ahmed El-Bahwi</span> · AI Engineering Student ·
          Microsoft Learn Student Ambassador · Mansoura, Egypt ·{" "}
          {new Date().getFullYear()}
        </p>
      </footer>
    </>
  );
}
