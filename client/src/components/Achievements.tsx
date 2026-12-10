import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  Copyright,
  FileText,
  Globe2,
  ShieldCheck,
} from "lucide-react";

type InternationalSelection = {
  country: string;
  cohortTitle: string;
  institution: string;
  dates: string;
  format: string;
  status: string;
  summary: string;
  note?: string;
  tags: string[];
  officialUrl: string;
  officialLabel: string;
};

const internationalSelections: InternationalSelection[] = [
  {
    country: "Japan",
    cohortTitle: "GCI World 2026",
    institution: "Matsuo-Iwasawa Laboratory, The University of Tokyo",
    dates: "Sep – Dec 2026",
    format: "3-Month Online Programme · JICA Supported",
    status: "Selected",
    summary:
      "Selected for the September Cohort of this international Data Science & AI programme covering Python, supervised/unsupervised ML, time-series analysis, SQL, and a data science competition.",
    tags: ["Data Science", "Machine Learning", "Python", "SQL"],
    officialUrl: "https://weblab.t.u-tokyo.ac.jp/en/lecture/gci/",
    officialLabel: "GCI World – University of Tokyo",
  },
  {
    country: "Germany",
    cohortTitle: "EXCELS ’26 – Digital Prep",
    institution: "University of Siegen, Germany",
    dates: "1–4 Dec 2026",
    format: "Online Academic Prep Programme",
    status: "Selected",
    summary:
      "Selected for an international research-pathway stage introducing Artificial Intelligence, sensor systems, microelectronics, and interdisciplinary engineering in Germany.",
    note: "Online prep stage (separate from the 2027 Summer School and Master’s admission).",
    tags: ["Artificial Intelligence", "Sensor Systems", "Microelectronics"],
    officialUrl: "https://ubi29.informatik.uni-siegen.de/excels/",
    officialLabel: "EXCELS – University of Siegen",
  },
];

const issuedPatents = [
  {
    title: "Hexagonal Protective Drone Docking System",
    number: "515693-001",
    date: "15 October 2026",
    certificateUrl:
      "https://drive.google.com/file/d/1lYQALC3O-445OEMDqO-BbmLgx4yynKfD/view?usp=sharing",
  },
  {
    title: "Blind Spot Detection System for Vehicles",
    number: "506955-001",
    date: "29 July 2026",
    certificateUrl:
      "https://drive.google.com/file/d/1UM-LFjUHFc5iI1pshAtNYvdXynvmeYmi/view?usp=drivesdk",
  },
  {
    title: "Hybrid Solar-Wind Energy Harvesting Pole System",
    number: "485928-001",
    date: "1 January 2026",
    certificateUrl:
      "https://drive.google.com/file/d/1jNFA4fon80oIuLXmNuvtC3JnXQ9wd8Z8/view?usp=drivesdk",
  },
  {
    title: "Precision Control Brake with Ergonomic Grip",
    number: "433263-001",
    date: "23 December 2024",
    certificateUrl:
      "https://drive.google.com/file/d/1zR-3wZ06_gaH60nFkHW211Cj0eRlZNZx/view?usp=drivesdk",
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Achievements() {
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
    <section id="achievements" className="section border-b">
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
          Achievements
        </motion.p>

        <motion.h2 {...fadeUp(0.06)} className="section-title">
          Global selections &amp; intellectual property.
        </motion.h2>
        <motion.p {...fadeUp(0.12)} className="section-copy">
          International academic programmes alongside four issued design patents and
          an active software copyright filing.
        </motion.p>

        {/* 01 / International Opportunities (Concise) */}
        <div className="mt-12">
          <motion.div
            {...fadeUp(0.08)}
            className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"
            style={{ color: "var(--primary)" }}
          >
            <Globe2 size={14} />
            <span className="mono">01 / International Academic Selections</span>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {internationalSelections.map((item, idx) => (
              <motion.article
                key={item.cohortTitle}
                {...fadeUp(0.07 * idx)}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="card group relative flex flex-col overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  style={{ background: "var(--primary)" }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="mono rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[.1em]"
                    style={{ color: "var(--primary)" }}
                  >
                    {item.country}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-semibold"
                    style={{ color: "var(--success)" }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: "var(--success)" }}
                    />
                    {item.status}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-xl font-extrabold tracking-[-.02em] sm:text-2xl">
                  {item.cohortTitle}
                </h3>
                <p className="mt-1 text-sm font-semibold" style={{ color: "var(--teal)" }}>
                  {item.institution}
                </p>

                <p
                  className="mono mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]"
                  style={{ color: "var(--muted)" }}
                >
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={12} style={{ color: "var(--primary)" }} />
                    {item.dates}
                  </span>
                  <span>·</span>
                  <span>{item.format}</span>
                </p>

                <p className="mt-3.5 text-sm leading-6" style={{ color: "var(--muted)" }}>
                  {item.summary}
                </p>

                {item.note && (
                  <p className="mt-2 text-xs leading-5" style={{ color: "var(--muted)" }}>
                    {item.note}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto border-t pt-4">
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-xs font-bold transition-opacity hover:opacity-80 sm:text-sm"
                    style={{ color: "var(--primary)" }}
                  >
                    {item.officialLabel}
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

        {/* 02 / Patents & Intellectual Property */}
        <div id="patent" className="mt-14 scroll-mt-24">
          <motion.div
            {...fadeUp(0.08)}
            className="mb-5 flex flex-wrap items-center justify-between gap-3"
          >
            <span
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em]"
              style={{ color: "var(--primary)" }}
            >
              <ShieldCheck size={14} />
              <span className="mono">02 / Patents &amp; Intellectual Property</span>
            </span>

            <div className="flex flex-wrap gap-2 text-xs">
              {[
                ["4", "Patents Issued"],
                ["1", "Copyright In Progress"],
              ].map(([val, lbl]) => (
                <span
                  key={lbl}
                  className="rounded-md border bg-[var(--surface-alt)] px-2.5 py-1"
                >
                  <strong
                    className="font-display font-extrabold"
                    style={{ color: "var(--primary)" }}
                  >
                    {val}
                  </strong>{" "}
                  <span style={{ color: "var(--muted)" }}>{lbl}</span>
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            {issuedPatents.map((patent, idx) => (
              <motion.article
                key={patent.number}
                {...fadeUp(0.06 * idx)}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={{ type: "spring", stiffness: 340, damping: 26 }}
                className="card group relative flex flex-col overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  style={{ background: "var(--primary)" }}
                />

                <div className="flex items-start justify-between gap-4">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-lg border bg-[var(--surface-alt)]"
                    style={{ color: "var(--violet)" }}
                  >
                    <Award size={18} />
                  </span>
                  <span
                    className="mono inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-semibold"
                    style={{ color: "var(--success)" }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: "var(--success)" }}
                    />
                    Issued
                  </span>
                </div>

                <h3 className="font-display mt-5 text-lg font-bold leading-snug sm:text-xl">
                  {patent.title}
                </h3>

                <div
                  className="mt-3 space-y-1 text-xs sm:text-sm"
                  style={{ color: "var(--muted)" }}
                >
                  <p className="flex items-center gap-2">
                    <FileText size={14} style={{ color: "var(--primary)" }} />
                    <span>Design Reg. No.: {patent.number}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar size={14} style={{ color: "var(--primary)" }} />
                    <span>Issued: {patent.date}</span>
                  </p>
                </div>

                <div className="mt-auto border-t pt-4">
                  <a
                    href={patent.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-xs font-bold transition-opacity hover:opacity-80 sm:text-sm"
                    style={{ color: "var(--primary)" }}
                  >
                    View Patent Certificate
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Copyright Filing */}
          <motion.article
            {...fadeUp(0.1)}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            transition={{ type: "spring", stiffness: 340, damping: 26 }}
            className="card group relative mt-5 overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-7"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
              style={{ background: "var(--primary)" }}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="eyebrow flex items-center gap-2">
                <Copyright size={14} style={{ color: "var(--primary)" }} />
                Software / Computer Program Copyright
              </span>
              <span
                className="mono inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-semibold"
                style={{ color: "var(--primary)" }}
              >
                <span className="relative flex h-1.5 w-1.5">
                  {!reduceMotion && (
                    <span
                      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70"
                      style={{ background: "var(--primary)" }}
                    />
                  )}
                  <span
                    className="relative inline-flex h-1.5 w-1.5 rounded-full"
                    style={{ background: "var(--primary)" }}
                  />
                </span>
                In Progress
              </span>
            </div>

            <h3 className="font-display mt-3 text-lg font-bold sm:text-xl">
              BoviCare AI – Intelligent Cattle Diagnosis Platform
            </h3>
            <p className="mt-2 text-sm leading-6" style={{ color: "var(--muted)" }}>
              An AI-powered cattle health monitoring platform designed to assist in
              identifying potential cattle health conditions and connecting farmers with
              veterinary professionals through technology.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
