import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  Bot,
  Brain,
  Cpu,
  Database,
  Globe,
  Sparkles,
  Terminal,
} from "lucide-react";

type Tier = "Advanced" | "Intermediate" | "Beginner";

type SkillEntry = {
  name: string;
  tier: Tier;
  context: string;
};

type Pillar = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  icon: "brain" | "globe" | "database" | "cpu";
  skills: SkillEntry[];
};

const pillars: Pillar[] = [
  {
    id: "ai-ml",
    index: "01",
    title: "AI & Machine Learning",
    tagline: "Modeling, computer vision, NLP & neural architectures",
    icon: "brain",
    skills: [
      {
        name: "Python",
        tier: "Advanced",
        context:
          "Primary language across BARC backend APIs, TraceFinder computer vision, and ML pipelines.",
      },
      {
        name: "Machine Learning",
        tier: "Advanced",
        context:
          "End-to-end supervised modeling, evaluation, and deployment across TraceFinder and Hridayam.",
      },
      {
        name: "Data Science",
        tier: "Advanced",
        context:
          "Data preparation, feature engineering, and statistical analysis across large real-world datasets.",
      },
      {
        name: "Scikit-learn",
        tier: "Advanced",
        context:
          "Classical ML workflows, cross-validation, and diagnostic classification pipelines.",
      },
      {
        name: "Pandas & NumPy",
        tier: "Advanced",
        context:
          "High-volume tabular preprocessing and vectorized numerical computation.",
      },
      {
        name: "PyTorch",
        tier: "Intermediate",
        context:
          "Deep learning transfer models including ResNet-18 training and Grad-CAM interpretation.",
      },
      {
        name: "OpenCV",
        tier: "Intermediate",
        context:
          "Image-processing pipelines for scanner residual noise extraction in TraceFinder.",
      },
      {
        name: "spaCy",
        tier: "Intermediate",
        context:
          "Word embeddings and semantic similarity powering the Nexus.AI conversational system.",
      },
      {
        name: "e3nn",
        tier: "Beginner",
        context:
          "E(3)-equivariant neural networks for molecular-level partial atomic charge prediction.",
      },
    ],
  },
  {
    id: "backend-web",
    index: "02",
    title: "Backend & Web Engineering",
    tagline: "Scalable APIs, authentication & web interfaces",
    icon: "globe",
    skills: [
      {
        name: "FastAPI",
        tier: "Advanced",
        context:
          "Re-architected pyDOSEIA at BARC with 10+ REST APIs, JWT & RBAC; served TraceFinder inference.",
      },
      {
        name: "Flask",
        tier: "Intermediate",
        context:
          "Lightweight Python web backends powering ML web apps like Hridayam.",
      },
      {
        name: "JavaScript",
        tier: "Intermediate",
        context:
          "Interactive client logic, data visualization, and dynamic UI behavior.",
      },
      {
        name: "Tailwind CSS",
        tier: "Intermediate",
        context:
          "Clean, utility-first responsive styling with consistent design tokens.",
      },
      {
        name: "Streamlit",
        tier: "Intermediate",
        context:
          "Interactive ML dashboards and client frontends integrated with FastAPI services.",
      },
    ],
  },
  {
    id: "data-cloud",
    index: "03",
    title: "Databases, Cloud & Tooling",
    tagline: "Relational storage, version control & developer workflow",
    icon: "database",
    skills: [
      {
        name: "Git & GitHub",
        tier: "Advanced",
        context:
          "Source control, collaborative branching, and open-source project maintenance.",
      },
      {
        name: "PostgreSQL",
        tier: "Intermediate",
        context:
          "Relational backend storage for pyDOSEIA's client-server architecture at BARC.",
      },
      {
        name: "SQL & MySQL",
        tier: "Intermediate",
        context:
          "Structured querying, relational schemas, and transactional web data management.",
      },
      {
        name: "Supabase & Firebase",
        tier: "Beginner",
        context:
          "Exploring managed authentication, cloud databases, and rapid backend setup.",
      },
      {
        name: "Jupyter & VS Code",
        tier: "Advanced",
        context:
          "Primary environments for experimentation, debugging, and production coding.",
      },
      {
        name: "Postman",
        tier: "Beginner",
        context:
          "Testing and validating RESTful API endpoints and JWT authentication flows.",
      },
    ],
  },
  {
    id: "iot",
    index: "04",
    title: "Embedded & IoT",
    tagline: "Hardware prototyping & sensor-driven automation",
    icon: "cpu",
    skills: [
      {
        name: "Arduino",
        tier: "Intermediate",
        context:
          "Microcontroller prototyping and automation builds with Team Charlie.",
      },
      {
        name: "ESP32",
        tier: "Intermediate",
        context:
          "Wi-Fi/BLE connected IoT nodes and wireless sensor experimentation.",
      },
      {
        name: "Raspberry Pi",
        tier: "Beginner",
        context:
          "Exploring single-board computing, sensor interfacing, and edge deployments.",
      },
    ],
  },
];

const aiTools = [
  "ChatGPT",
  "Gemini",
  "Claude",
  "GitHub Copilot",
  "Cursor",
  "Antigravity",
  "Hugging Face",
  "Kaggle",
  "Roboflow",
];

const tierAccent: Record<Tier, string> = {
  Advanced: "var(--primary)",
  Intermediate: "var(--teal)",
  Beginner: "var(--violet)",
};

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

function PillarIcon({ icon }: { icon: Pillar["icon"] }) {
  const props = { size: 16 };
  switch (icon) {
    case "brain":
      return <Brain {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "database":
      return <Database {...props} />;
    case "cpu":
      return <Cpu {...props} />;
  }
}

export default function Skills() {
  const [activePillarId, setActivePillarId] = useState<string>(pillars[0].id);
  const [focusedSkill, setFocusedSkill] = useState<SkillEntry>(
    pillars[0].skills[0],
  );
  const reduceMotion = useReducedMotion();
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueePaused = useRef(false);
  const marqueeX = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || marqueePaused.current || !marqueeRef.current) return;
    const halfWidth = marqueeRef.current.scrollWidth / 2;
    if (halfWidth <= 0) return;
    let next = marqueeX.get() - (delta * 0.045);
    if (next <= -halfWidth) {
      next += halfWidth;
    }
    marqueeX.set(next);
  });

  const activePillar =
    pillars.find((p) => p.id === activePillarId) ?? pillars[0];

  const handlePillarSelect = (pillar: Pillar) => {
    setActivePillarId(pillar.id);
    setFocusedSkill(pillar.skills[0]);
  };

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.5, delay, ease: easeOutExpo },
        };

  return (
    <section id="skills" className="section border-b overflow-hidden">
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
          Capabilities
        </motion.p>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <motion.h2 {...fadeUp(0.06)} className="section-title">
              Skills &amp; technologies.
            </motion.h2>
            <motion.p {...fadeUp(0.12)} className="section-copy">
              Focused stack across machine learning, backend engineering, and
              everyday AI tooling. Click any domain or hover a skill to inspect how I
              use it.
            </motion.p>
          </div>

          <motion.div
            {...fadeUp(0.14)}
            className="flex flex-wrap items-center gap-4 text-[11px]"
            style={{ color: "var(--muted)" }}
          >
            {(["Advanced", "Intermediate", "Beginner"] as Tier[]).map((tier) => (
              <span key={tier} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: tierAccent[tier] }}
                />
                {tier}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Two-Pane Interactive Stack Matrix */}
        <motion.div
          {...fadeUp(0.16)}
          className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-8"
        >
          {/* Domain Selector (top on mobile, top-left on desktop) */}
          <div className="space-y-2 lg:col-start-1 lg:row-start-1">
            {pillars.map((pillar) => {
              const isActive = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handlePillarSelect(pillar)}
                  className="relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors sm:px-4 sm:py-3.5"
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-pillar-active"
                      className="pointer-events-none absolute inset-0 z-0 rounded-xl border bg-[var(--surface)] shadow-sm"
                      style={{ borderColor: "var(--primary)" }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-3 sm:gap-3.5">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors"
                      style={{
                        background: isActive
                          ? "var(--primary)"
                          : "var(--surface-alt)",
                        borderColor: isActive
                          ? "var(--primary)"
                          : "var(--border)",
                        color: isActive ? "#fff" : "var(--primary)",
                      }}
                    >
                      <PillarIcon icon={pillar.icon} />
                    </span>
                    <div>
                      <p
                        className="font-display text-sm font-bold sm:text-[0.95rem]"
                        style={{
                          color: isActive ? "var(--text)" : "var(--muted)",
                        }}
                      >
                        <span
                          className="mono mr-2 text-[11px]"
                          style={{
                            color: isActive
                              ? "var(--primary)"
                              : "var(--muted)",
                          }}
                        >
                          {pillar.index}
                        </span>
                        {pillar.title}
                      </p>
                      <p
                        className="mt-0.5 text-xs"
                        style={{ color: "var(--muted)" }}
                      >
                        {pillar.tagline}
                      </p>
                    </div>
                  </div>

                  <span
                    className="mono relative z-10 shrink-0 rounded-md border bg-[var(--surface-alt)] px-2 py-0.5 text-[11px]"
                    style={{
                      color: isActive ? "var(--primary)" : "var(--muted)",
                    }}
                  >
                    {pillar.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Kinetic Tile Board (middle on mobile, right spanning 2 rows on desktop) */}
          <div className="card relative flex flex-col justify-between overflow-hidden bg-[var(--surface)] p-5 sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="flex items-center justify-between gap-3 border-b pb-4">
              <div>
                <p className="eyebrow">{activePillar.index} / Active Domain</p>
                <h3 className="font-display mt-1 text-lg font-extrabold tracking-[-.02em] sm:text-xl">
                  {activePillar.title}
                </h3>
              </div>
              <Sparkles size={17} style={{ color: "var(--primary)" }} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: easeOutExpo }}
                className="my-5 grid grid-cols-2 gap-2.5 sm:my-6 sm:grid-cols-3 sm:gap-3"
              >
                {activePillar.skills.map((skill, idx) => {
                  const isFocused = focusedSkill.name === skill.name;
                  const accent = tierAccent[skill.tier];
                  return (
                    <motion.button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setFocusedSkill(skill)}
                      onFocus={() => setFocusedSkill(skill)}
                      onClick={() => setFocusedSkill(skill)}
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.28,
                        delay: idx * 0.03,
                        ease: easeOutExpo,
                      }}
                      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      className="group relative flex cursor-pointer flex-col justify-between rounded-xl border p-3 text-left transition-all duration-200 sm:p-3.5"
                      style={{
                        background: isFocused
                          ? "var(--surface)"
                          : "var(--surface-alt)",
                        borderColor: isFocused ? accent : "var(--border)",
                        boxShadow: isFocused
                          ? `0 6px 18px color-mix(in srgb, ${accent} 14%, transparent)`
                          : "none",
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: accent }}
                        />
                        <span
                          className="mono text-[9px] uppercase tracking-[.1em]"
                          style={{ color: "var(--muted)" }}
                        >
                          {skill.tier}
                        </span>
                      </div>
                      <span className="font-display mt-3 text-[13px] font-bold leading-snug sm:text-sm">
                        {skill.name}
                      </span>
                    </motion.button>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            <p className="text-[11px]" style={{ color: "var(--muted)" }}>
              Hover or tap any tile to see where it has been applied.
            </p>
          </div>

          {/* Live Skill Proof Readout (bottom on mobile, bottom-left on desktop) */}
          <div className="card relative overflow-hidden bg-[var(--surface)] p-5 lg:col-start-1 lg:row-start-2 lg:self-end">
            <div className="flex items-center justify-between gap-2">
              <span
                className="mono flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.12em]"
                style={{ color: "var(--primary)" }}
              >
                <Terminal size={12} />
                In Practice
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2 py-0.5 text-[10px] font-semibold"
                style={{ color: tierAccent[focusedSkill.tier] }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: tierAccent[focusedSkill.tier] }}
                />
                {focusedSkill.tier}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={focusedSkill.name}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: easeOutExpo }}
                className="mt-3"
              >
                <h3 className="font-display text-base font-extrabold">
                  {focusedSkill.name}
                </h3>
                <p
                  className="mt-1 text-xs leading-5 sm:text-[13px]"
                  style={{ color: "var(--muted)" }}
                >
                  {focusedSkill.context}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Kinetic AI Engineering & Workflow Marquee (No Levels) */}
        <motion.div
          {...fadeUp(0.2)}
          className="mt-10 rounded-xl border bg-[var(--surface-alt)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="mono flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.12em]"
              style={{ color: "var(--primary)" }}
            >
              <Bot size={14} />
              AI Engineering &amp; Workflow Tools
            </span>
            <span className="text-xs" style={{ color: "var(--muted)" }}>
              AI Assistants, Coding Agents &amp; ML Ecosystem
            </span>
          </div>

          {reduceMotion ? (
            <div className="mt-4 flex flex-wrap gap-2.5">
              {aiTools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold"
                >
                  {tool}
                </span>
              ))}
            </div>
          ) : (
            <div
              onMouseEnter={() => {
                marqueePaused.current = true;
              }}
              onMouseLeave={() => {
                marqueePaused.current = false;
              }}
              className="relative mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
            >
              <motion.div
                ref={marqueeRef}
                style={{ x: marqueeX }}
                className="flex w-max gap-3 py-1"
              >
                {[...aiTools, ...aiTools].map((tool, idx) => (
                  <span
                    key={`${tool}-${idx}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg border bg-[var(--surface)] px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--primary)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: "var(--primary)" }}
                    />
                    {tool}
                  </span>
                ))}
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
