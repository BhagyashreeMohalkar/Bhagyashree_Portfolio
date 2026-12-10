import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, Sparkles } from "lucide-react";
import imgSmartWaste from "@assets/images/smartwaste_ai_cover.jpg";
import imgTraceFinder from "@assets/images/tracefinder_cover.jpg";
import imgHeart from "@assets/images/hridayam_cover.jpg";
import imgNexus from "@assets/images/nexus_ai_cover.jpg";
import imgSupermarket from "@assets/images/supermarket_analytics_cover.jpg";

type FlagshipProject = {
  title: string;
  subtitle: string;
  highlightBadge: string;
  description: string;
  pipeline: string[];
  metrics: [string, string][];
  tags: string[];
  image: string;
  github: string;
};

type SupportingProject = {
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  tags: string[];
  image: string;
  github: string;
};

const flagshipProjects: FlagshipProject[] = [
  {
    title: "SmartWasteAI",
    subtitle: "Cloud Deep Learning & Waste Classification",
    highlightBadge: "10 Classes · AWS Cloud",
    description:
      "Cloud-based deep learning system that classifies waste images into 10 recyclable and disposal categories with confidence scoring. Pairs a two-stage fine-tuned MobileNetV2 model with a Dockerized FastAPI backend on AWS EC2, Amazon S3 storage, and DynamoDB logging.",
    pipeline: ["MobileNetV2", "FastAPI · Docker", "AWS EC2 / S3 / DynamoDB"],
    metrics: [
      ["10", "Waste Classes"],
      ["MobileNetV2", "Fine-Tuned CNN"],
      ["Docker + EC2", "Cloud API"],
    ],
    tags: ["Python", "TensorFlow", "MobileNetV2", "FastAPI", "Docker", "AWS"],
    image: imgSmartWaste,
    github: "https://github.com/BhagyashreeMohalkar/SmartWasteAI",
  },
  {
    title: "TraceFinder",
    subtitle: "Forensic Scanner Identification",
    highlightBadge: "94.64% Accuracy · ~0.948 F1",
    description:
      "End-to-end forensic computer vision system that extracts scanner-specific residual noise patterns to identify the source device of scanned documents. Trained a ResNet-18 classifier across 4,500+ images with Grad-CAM explainability and a FastAPI inference backend.",
    pipeline: ["Noise Extraction", "ResNet-18 + Grad-CAM", "FastAPI Inference"],
    metrics: [
      ["94.64%", "Accuracy"],
      ["~0.948", "Weighted F1"],
      ["4,500+", "Scanned Images"],
    ],
    tags: ["PyTorch", "ResNet-18", "Grad-CAM", "OpenCV", "FastAPI"],
    image: imgTraceFinder,
    github:
      "https://github.com/AI-TraceFinder/Bhagyashree_Mohalkar_TraceFinder---Forensic-Scanner-Identification",
  },
];

const supportingProjects: SupportingProject[] = [
  {
    title: "Hridayam",
    subtitle: "AI-Powered Heart Disease Detection",
    badge: "1,000+ Records",
    description:
      "Machine learning system predicting cardiovascular risk from 13 patient health parameters, trained on 1,000+ clinical records and deployed in a Flask web application.",
    tags: ["Machine Learning", "Python", "Flask", "Healthcare AI"],
    image: imgHeart,
    github:
      "https://github.com/BhagyashreeMohalkar/Hridayam--AI-powered-Heart-disease-Detection",
  },
  {
    title: "Nexus.AI",
    subtitle: "Hybrid NLP Conversational Assistant",
    badge: "3,500+ Dialogues",
    description:
      "Hybrid conversational AI combining regex intent handling with spaCy word embeddings and cosine similarity, trained across 3,500+ labeled interactions.",
    tags: ["NLP", "spaCy", "Deep Learning", "Python"],
    image: imgNexus,
    github: "https://github.com/BhagyashreeMohalkar/Nexus.AI-",
  },
  {
    title: "SuperMarket Transaction Analysis",
    subtitle: "Association Rule Mining & Analytics",
    badge: "Apriori & FP-Growth",
    description:
      "Flask-based market basket analytics platform applying Apriori and FP-Growth algorithms to uncover product associations and visualize purchasing patterns.",
    tags: ["FP-Growth", "Apriori", "Flask", "Chart.js"],
    image: imgSupermarket,
    github:
      "https://github.com/BhagyashreeMohalkar/Super-Market-Transaction-Analysis",
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Projects() {
  const reduceMotion = useReducedMotion();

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
    <section id="projects" className="section section-alt border-b">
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
          Selected work
        </motion.p>

        <motion.h2 {...fadeUp(0.06)} className="section-title">
          Projects with measurable impact.
        </motion.h2>
        <motion.p {...fadeUp(0.12)} className="section-copy">
          Production-minded AI, computer vision, and data science systems built from model
          training through API deployment.
        </motion.p>

        {/* 01 / Primary Flagship Systems */}
        <div className="mt-12">
          <motion.div
            {...fadeUp(0.08)}
            className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"
            style={{ color: "var(--primary)" }}
          >
            <Sparkles size={14} />
            <span className="mono">01 / Primary Projects</span>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            {flagshipProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                {...fadeUp(0.08 * idx)}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="card group relative flex flex-col overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  style={{ background: "var(--primary)" }}
                />

                <div className="relative aspect-[16/9] overflow-hidden border-b bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="mono absolute bottom-3 left-3 rounded-md border border-white/15 bg-slate-950/75 px-2.5 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-md">
                    {project.highlightBadge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <p className="eyebrow">{project.subtitle}</p>
                  <h3 className="font-display mt-2 text-2xl font-extrabold tracking-[-.03em]">
                    {project.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-6"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.description}
                  </p>

                  {/* Architecture Flow */}
                  <div className="mt-5 flex flex-wrap items-center gap-1.5 rounded-lg border bg-[var(--surface-alt)] px-3.5 py-2.5">
                    {project.pipeline.map((step, sIdx) => (
                      <span
                        key={step}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
                      >
                        <span style={{ color: "var(--text)" }}>{step}</span>
                        {sIdx < project.pipeline.length - 1 && (
                          <ArrowRight
                            size={12}
                            style={{ color: "var(--primary)" }}
                          />
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Quick Metrics */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.metrics.map(([value, label]) => (
                      <div
                        key={label}
                        className="rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-xs"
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

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto border-t pt-5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-80"
                      style={{ color: "var(--primary)" }}
                    >
                      <Github size={16} />
                      View repository
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* 02 / Supporting Builds */}
        <div className="mt-14">
          <motion.p {...fadeUp(0.08)} className="eyebrow mb-5">
            02 / Selected AI &amp; Analytics Builds
          </motion.p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {supportingProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                {...fadeUp(0.07 * idx)}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 340, damping: 26 }}
                className={`card group relative flex flex-col overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg ${
                  idx === supportingProjects.length - 1
                    ? "sm:col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-[2.5px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  style={{ background: "var(--primary)" }}
                />

                <div className="relative aspect-video overflow-hidden border-b bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                  <span className="mono absolute bottom-2.5 left-3 rounded-md border border-white/15 bg-slate-950/75 px-2 py-0.5 text-[10px] font-medium text-slate-100 backdrop-blur-md">
                    {project.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="eyebrow">{project.subtitle}</p>
                  <h3 className="font-display mt-2 text-lg font-bold">
                    {project.title}
                  </h3>
                  <p
                    className="mt-2.5 text-sm leading-6"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold transition-opacity hover:opacity-80"
                    style={{ color: "var(--primary)" }}
                  >
                    <Github size={15} />
                    View repository
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div {...fadeUp(0.1)} className="mt-10">
          <motion.a
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            className="button-secondary group bg-[var(--surface)]"
            href="https://github.com/BhagyashreeMohalkar?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            Explore all repositories
            <ArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
