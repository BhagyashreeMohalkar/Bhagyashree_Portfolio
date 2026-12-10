import { type ReactNode, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Award,
  Building2,
  Cpu,
  MapPin,
  Network,
  Rocket,
  Server,
  Sparkles,
  Users,
} from "lucide-react";

type TrackItem = {
  title: string;
  icon: "server" | "network";
  points: ReactNode[];
};

const barcMetrics = [
  ["10+", "RESTful APIs"],
  ["JWT + RBAC", "Role-Based Security"],
  ["130K+", "Molecules (DDEC4)"],
] as const;

const barcTracks: TrackItem[] = [
  {
    title: "Backend Engineering · pyDOSEIA",
    icon: "server",
    points: [
      <>
        Re-architected the Streamlit app into a scalable client-server system with{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          FastAPI, PostgreSQL &amp; Streamlit
        </strong>
        .
      </>,
      <>
        Built and integrated{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          10+ RESTful APIs
        </strong>{" "}
        for core workflows and concurrent user support.
      </>,
      <>
        Implemented{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          JWT authentication &amp; RBAC
        </strong>{" "}
        within modular, maintainable backend services.
      </>,
    ],
  },
  {
    title: "Scientific Machine Learning Research",
    icon: "network",
    points: [
      <>
        Processed the{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          DDEC4 dataset (130K+ molecules)
        </strong>{" "}
        with molecular graph construction and feature engineering.
      </>,
      <>
        Explored{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          GNNs &amp; E(3)-equivariant networks
        </strong>{" "}
        using{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          PyTorch Geometric &amp; e3nn
        </strong>
        .
      </>,
      <>
        Adapted the training pipeline for molecular-level{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          partial atomic charge prediction
        </strong>
        .
      </>,
    ],
  },
];

const barcTags = [
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Streamlit",
  "JWT & RBAC",
  "PyTorch Geometric",
  "e3nn",
  "GNNs",
];

const infosysPoints: ReactNode[] = [
  <>
    Applied image-processing pipelines to extract scanner-specific{" "}
    <strong className="font-semibold" style={{ color: "var(--text)" }}>
      residual noise patterns
    </strong>{" "}
    from scanned documents.
  </>,
  <>
    Built a{" "}
    <strong className="font-semibold" style={{ color: "var(--text)" }}>
      ResNet-18 transfer learning classifier
    </strong>{" "}
    across 7 scanner classes, achieving{" "}
    <strong className="font-semibold" style={{ color: "var(--text)" }}>
      94.64% accuracy
    </strong>{" "}
    and{" "}
    <strong className="font-semibold" style={{ color: "var(--text)" }}>
      ~0.948 weighted F1-score
    </strong>
    .
  </>,
  <>
    Used{" "}
    <strong className="font-semibold" style={{ color: "var(--text)" }}>
      Grad-CAM
    </strong>{" "}
    visual explanations to interpret the image regions influencing model predictions.
  </>,
  <>
    Integrated the trained model into a{" "}
    <strong className="font-semibold" style={{ color: "var(--text)" }}>
      FastAPI inference backend
    </strong>
    .
  </>,
];

const infosysTags = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "ResNet-18",
  "Computer Vision",
  "Grad-CAM",
  "FastAPI",
];

type LeadershipRole = {
  title: string;
  org: string;
  period: string;
  summary: string;
  badges: { label: string; isAward?: boolean }[];
  points: ReactNode[];
  tags: string[];
};

const leadershipRoles: LeadershipRole[] = [
  {
    title: "President — Student Alumni Relations Cell (SARC)",
    org: "Sanjivani College of Engineering",
    period: "August 2025 – July 2026",
    summary:
      "Leading the Student Alumni Relations Cell to strengthen student–alumni engagement, institutional relations, and mentorship initiatives.",
    badges: [
      { label: "2-Day 2009 Batch Alumni Meetup" },
      { label: "USA Alumni Meetup" },
    ],
    points: [
      <>
        Coordinated the{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          2-day 2009 Batch Alumni Meetup
        </strong>{" "}
        end-to-end, managing event execution from guest welcoming through closing
        sessions.
      </>,
      <>
        Supported preparations for the{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          USA Alumni Meetup
        </strong>
        , coordinating custom appreciation trophies to recognize participating alumni.
      </>,
      <>
        Managed team delegation, stakeholder communication across students, alumni, and
        faculty, and career mentorship outreach.
      </>,
    ],
    tags: [
      "Leadership",
      "Event Management",
      "Stakeholder Management",
      "Alumni Relations",
      "Team Coordination",
    ],
  },
  {
    title: "Training & Placement Student Coordinator — ECE Department",
    org: "Central Training & Placement Cell, Sanjivani College of Engineering",
    period: "August 2024 – May 2026",
    summary:
      "Served as the communication bridge between ECE students, the department, and the Central Training & Placement Cell to support placement operations and industry outreach.",
    badges: [
      { label: "50+ Industry & Alumni Connections" },
      { label: "Database & Drive Coordination" },
    ],
    points: [
      <>
        Maintained placement records and managed the{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          ECE student database
        </strong>{" "}
        for recruitment eligibility tracking and coordination.
      </>,
      <>
        Coordinated{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          campus placement drives
        </strong>
        , training sessions, and industry-led workshops while keeping students informed on
        opportunities.
      </>,
      <>
        Designed event posters and placed-student recognition banners, and connected with{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          50+ industry professionals and alumni
        </strong>{" "}
        for mentorship.
      </>,
    ],
    tags: [
      "Placement Operations",
      "Database Management",
      "Industry Networking",
      "Event Design",
      "Coordination",
    ],
  },
  {
    title: "Executive Member — Team Charlie, Space & Robotics Club",
    org: "Sanjivani College of Engineering",
    period: "September 2023 – December 2024",
    summary:
      "Joined in my freshman year and collaborated with senior members on interdisciplinary projects spanning automation, IoT, and machine learning systems.",
    badges: [
      { label: "2nd Prize · Project Demonstration", isAward: true },
      { label: "Automation, IoT & ML" },
    ],
    points: [
      <>
        Worked alongside senior club members on hands-on technical projects across{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          automation, IoT, and ML-based systems
        </strong>
        .
      </>,
      <>
        Represented Team Charlie at the department-level Tech Fest, winning{" "}
        <strong className="font-semibold" style={{ color: "var(--text)" }}>
          2nd Prize in the Project Demonstration
        </strong>{" "}
        event.
      </>,
      <>
        Participated actively in weekly club planning meetings, technical initiatives, and
        collaborative events.
      </>,
    ],
    tags: [
      "Automation & IoT",
      "Machine Learning",
      "Embedded Systems",
      "Project Demonstration",
      "Teamwork",
    ],
  },
];

const virtualPrograms = [
  {
    title: "Tata Group Virtual Intern",
    org: "Forage · 2024 · Virtual Experience",
    summary:
      "Completed a virtual work experience programme modeled on corporate workflows and industry-oriented problem-solving.",
    points: [
      "Solved simulated business tasks and case-based assignments.",
      "Practised structured problem-solving, analytical reasoning, and professional communication.",
    ],
    tags: ["Analytical Thinking", "Problem-Solving", "Professional Communication"],
  },
  {
    title: "Deloitte Virtual Intern",
    org: "Forage · 2024 · Virtual Experience",
    summary:
      "Completed consulting and technology workflow simulations designed around analytical problem-solving and documentation.",
    points: [
      "Completed simulated consulting and technology-oriented tasks.",
      "Analysed business information to deliver structured findings and clear technical documentation.",
    ],
    tags: [
      "Analytical Thinking",
      "Documentation",
      "Problem-Solving",
      "Professional Skills",
    ],
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Experience() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const prevProgress = useRef(0);
  const [scrollingUp, setScrollingUp] = useState(false);
  const [checkpointStage, setCheckpointStage] = useState(1);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 68%", "end 72%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 24,
    restDelta: 0.001,
  });

  const rocketTop = useTransform(smoothProgress, [0, 1], ["1%", "99%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < prevProgress.current - 0.0015) {
      setScrollingUp(true);
    } else if (latest > prevProgress.current + 0.0015) {
      setScrollingUp(false);
    }
    prevProgress.current = latest;

    const nextStage = latest >= 0.82 ? 3 : latest >= 0.44 ? 2 : 1;
    setCheckpointStage((prev) => (prev === nextStage ? prev : nextStage));
  });

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.5, delay, ease: easeOutExpo },
        };

  const checkpointStyle = (stage: number) => {
    const lit = reduceMotion || checkpointStage >= stage;
    return {
      background: lit ? "var(--primary)" : "var(--bg)",
      borderColor: "var(--primary)",
      boxShadow: lit
        ? "0 0 0 4px color-mix(in srgb, var(--primary) 18%, transparent)"
        : "none",
    };
  };

  return (
    <section id="experience" className="section section-alt border-b">
      <div className="site-container">
        <motion.p {...fadeUp(0)} className="eyebrow flex items-center gap-2">
          <motion.span
            className="h-px w-5 origin-left"
            style={{ background: "var(--primary)" }}
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          />
          Experience
        </motion.p>

        <motion.h2 {...fadeUp(0.06)} className="section-title">
          Engineering, research &amp; leadership.
        </motion.h2>
        <motion.p {...fadeUp(0.12)} className="section-copy">
          Production backend development, scientific machine learning, applied computer
          vision, and student leadership.
        </motion.p>

        <div ref={trackRef} className="relative mt-10 pl-6 sm:mt-12 sm:pl-10">
          {/* Continuous scroll rail + sliding rocket */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[9px] top-3 w-[2px] rounded-full sm:left-[11px]"
            style={{ background: "var(--border)" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-3 left-[9px] top-3 w-[2px] origin-top rounded-full sm:left-[11px]"
            style={{
              background: "var(--primary)",
              scaleY: reduceMotion ? 1 : smoothProgress,
            }}
          />
          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ top: rocketTop }}
              className="pointer-events-none absolute left-[10px] z-20 -translate-x-1/2 -translate-y-1/2 sm:left-[12px]"
            >
              <motion.div
                animate={{ rotate: scrollingUp ? -45 : 135 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="relative grid h-7 w-7 place-items-center rounded-full border bg-[var(--surface)]"
                style={{
                  borderColor: "var(--primary)",
                  color: "var(--primary)",
                  boxShadow:
                    "0 0 14px color-mix(in srgb, var(--primary) 35%, transparent)",
                }}
              >
                <span
                  className="absolute inset-0 animate-ping rounded-full opacity-20"
                  style={{ background: "var(--primary)" }}
                />
                <Rocket size={14} className="relative z-10" />
              </motion.div>
            </motion.div>
          )}

          {/* 01 / Internships */}
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[19px] top-1 h-2.5 w-2.5 rounded-full border-2 transition-all duration-300 sm:-left-[33px]"
              style={checkpointStyle(1)}
            />
            <motion.div
              {...fadeUp(0.08)}
              className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"
              style={{ color: "var(--primary)" }}
            >
              <Cpu size={14} />
              <span className="mono">01 / Industry &amp; Research Internships</span>
            </motion.div>

            <div className="space-y-6">
              {/* Flagship BARC Card */}
              <motion.article
                {...fadeUp(0.1)}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="card group relative overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                  style={{ background: "var(--primary)" }}
                />

                <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2.5 py-0.5 text-[11px] font-semibold transition-colors group-hover:border-[var(--primary)]"
                        style={{ color: "var(--primary)" }}
                      >
                        <Sparkles size={11} />
                        Featured
                      </span>
                      <span
                        className="inline-flex items-center gap-1 text-xs"
                        style={{ color: "var(--muted)" }}
                      >
                        <MapPin size={12} style={{ color: "var(--primary)" }} />
                        Mumbai · On-site
                      </span>
                    </div>
                    <h3 className="font-display mt-2.5 text-xl font-extrabold tracking-[-.03em]">
                      Project Work Intern
                    </h3>
                    <p
                      className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold"
                      style={{ color: "var(--teal)" }}
                    >
                      <Building2 size={14} />
                      Bhabha Atomic Research Centre (BARC), Mumbai
                    </p>
                  </div>

                  <time
                    className="mono shrink-0 rounded-md border bg-[var(--surface-alt)] px-3 py-1 text-xs transition-colors group-hover:border-[var(--primary)]"
                    style={{ color: "var(--text)" }}
                  >
                    April 2026 – July 2026
                  </time>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {barcMetrics.map(([value, label]) => (
                    <div
                      key={label}
                      className="rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-xs transition-colors duration-200 group-hover:border-[var(--primary)]"
                    >
                      <strong
                        className="font-display font-extrabold"
                        style={{ color: "var(--primary)" }}
                      >
                        {value}
                      </strong>{" "}
                      <span style={{ color: "var(--muted)" }}>{label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 border-t pt-4 md:grid-cols-2">
                  {barcTracks.map((track) => (
                    <div
                      key={track.title}
                      className="rounded-lg border bg-[var(--surface-alt)]/55 p-3.5 transition-colors duration-200 hover:border-[var(--primary)] sm:p-4"
                    >
                      <h4
                        className="font-display flex items-center gap-2 text-sm font-bold tracking-[-.01em]"
                        style={{ color: "var(--text)" }}
                      >
                        {track.icon === "server" ? (
                          <Server size={14} style={{ color: "var(--primary)" }} />
                        ) : (
                          <Network size={14} style={{ color: "var(--primary)" }} />
                        )}
                        {track.title}
                      </h4>
                      <ul className="mt-2.5 space-y-1.5">
                        {track.points.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs leading-5 sm:text-[13px]"
                            style={{ color: "var(--muted)" }}
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ background: "var(--primary)" }}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {barcTags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>

              {/* Infosys Springboard Card */}
              <motion.article
                {...fadeUp(0.14)}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="card group relative overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  style={{ background: "var(--primary)" }}
                />

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-[-.03em]">
                      Artificial Intelligence Intern
                    </h3>
                    <p
                      className="mt-1 text-sm font-semibold"
                      style={{ color: "var(--teal)" }}
                    >
                      Infosys Springboard · Remote
                    </p>
                  </div>

                  <time
                    className="mono shrink-0 rounded-md border bg-[var(--surface-alt)] px-3 py-1.5 text-xs transition-colors group-hover:border-[var(--primary)]"
                    style={{ color: "var(--muted)" }}
                  >
                    November 2025 – January 2026
                  </time>
                </div>

                <p className="mt-4 text-sm leading-6" style={{ color: "var(--muted)" }}>
                  Gained hands-on experience in machine learning workflows, deep learning
                  model evaluation, and deployment. Independently built{" "}
                  <strong style={{ color: "var(--text)" }}>TraceFinder</strong>, a
                  forensic scanner identification system to detect the source of scanned
                  documents.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    ["94.64%", "Accuracy"],
                    ["~0.948", "Weighted F1"],
                    ["7", "Scanner Classes"],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="rounded-md border bg-[var(--surface-alt)] px-3 py-1.5 text-xs transition-colors duration-200 group-hover:border-[var(--primary)]"
                    >
                      <strong
                        className="font-display font-extrabold"
                        style={{ color: "var(--primary)" }}
                      >
                        {value}
                      </strong>{" "}
                      <span style={{ color: "var(--muted)" }}>{label}</span>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2.5 border-t pt-5">
                  {infosysPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-6"
                      style={{ color: "var(--muted)" }}
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: "var(--primary)" }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {infosysTags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            </div>
          </div>

          {/* 02 / Campus Leadership */}
          <div className="relative mt-14">
            <span
              aria-hidden="true"
              className="absolute -left-[19px] top-1 h-2.5 w-2.5 rounded-full border-2 transition-all duration-300 sm:-left-[33px]"
              style={checkpointStyle(2)}
            />
            <motion.div
              {...fadeUp(0.08)}
              className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"
              style={{ color: "var(--primary)" }}
            >
              <Users size={14} />
              <span className="mono">02 / Leadership &amp; Campus Impact</span>
            </motion.div>

            <div className="space-y-5">
              {leadershipRoles.map((role, idx) => (
                <motion.article
                  key={role.title}
                  {...fadeUp(0.06 * idx)}
                  whileHover={reduceMotion ? undefined : { y: -3, x: 2 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="card group relative overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                    style={{ background: "var(--primary)" }}
                  />

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="font-display text-lg font-bold sm:text-xl">
                        {role.title}
                      </h3>
                      <p
                        className="mt-1 text-sm font-medium"
                        style={{ color: "var(--teal)" }}
                      >
                        {role.org}
                      </p>
                    </div>
                    <time
                      className="mono shrink-0 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-xs transition-colors group-hover:border-[var(--primary)]"
                      style={{ color: "var(--muted)" }}
                    >
                      {role.period}
                    </time>
                  </div>

                  <p className="mt-3 text-sm leading-6" style={{ color: "var(--muted)" }}>
                    {role.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {role.badges.map((badge) => (
                      <span
                        key={badge.label}
                        className="inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-semibold transition-colors group-hover:border-[var(--primary)]"
                        style={{
                          color: badge.isAward ? "var(--success)" : "var(--text)",
                        }}
                      >
                        {badge.isAward && <Award size={12} />}
                        {badge.label}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2 border-t pt-4">
                    {role.points.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-xs leading-5 sm:text-sm sm:leading-6"
                        style={{ color: "var(--muted)" }}
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: "var(--primary)" }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* 03 / Virtual Programs */}
          <div className="relative mt-14">
            <span
              aria-hidden="true"
              className="absolute -left-[19px] top-1 h-2.5 w-2.5 rounded-full border-2 transition-all duration-300 sm:-left-[33px]"
              style={checkpointStyle(3)}
            />
            <motion.p {...fadeUp(0.08)} className="eyebrow mb-5">
              03 / Virtual Experience Programmes
            </motion.p>

            <div className="grid gap-5 md:grid-cols-2">
              {virtualPrograms.map((item, idx) => (
                <motion.article
                  key={item.title}
                  {...fadeUp(0.08 * idx)}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  className="card group relative flex flex-col overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                    style={{ background: "var(--primary)" }}
                  />

                  <h3 className="font-display text-lg font-bold">{item.title}</h3>
                  <p className="mono mt-1 text-xs" style={{ color: "var(--teal)" }}>
                    {item.org}
                  </p>
                  <p className="mt-3 text-sm leading-6" style={{ color: "var(--muted)" }}>
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-5 sm:text-[13px]"
                        style={{ color: "var(--muted)" }}
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: "var(--primary)" }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {item.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
