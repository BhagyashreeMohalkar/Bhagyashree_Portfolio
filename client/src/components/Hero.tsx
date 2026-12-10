import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import profileImg from "@assets/images/bhagyashree_profile.jpg";

const focusAreas = [
  ["01", "Data analysis", "Find patterns in messy data and explain what they mean."],
  ["02", "Machine learning", "Build and evaluate models for real-world problems."],
  ["03", "Applied engineering", "Put models to work in practical tools."],
] as const;

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);

  const handleFrameMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleFrameLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const riseIn = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: easeOutExpo },
        };

  return (
    <>
      <section id="home" className="relative overflow-hidden border-b">
        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.035 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-0 [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:36px_36px]"
        />

        <div className="site-container landing-hero relative grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
          <div className="order-2 lg:order-1">
            <motion.p {...riseIn(0)} className="eyebrow flex items-center gap-2">
              <motion.span
                className="h-px w-5 origin-left"
                style={{ background: "var(--primary)" }}
                initial={reduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: easeOutExpo }}
              />
              Hello, I’m
            </motion.p>

            <motion.h1
              {...riseIn(0.08)}
              className="landing-name font-display mt-4 font-extrabold leading-[.9] tracking-[-.075em]"
            >
              Bhagyashree
              <br />
              <span style={{ color: "var(--primary)" }}>Mohalkar</span>
            </motion.h1>

            <motion.p
              {...riseIn(0.16)}
              className="font-display mt-4 text-xl font-bold tracking-[-.035em] sm:text-2xl"
            >
              Data Scientist &amp; AI Engineer
            </motion.p>

            <motion.p
              {...riseIn(0.22)}
              className="mt-5 max-w-lg text-base leading-7 sm:text-lg"
              style={{ color: "var(--muted)" }}
            >
              I find patterns in data, build machine learning models, and turn them into
              tools people can use.
            </motion.p>

            <motion.div {...riseIn(0.28)} className="mt-7 flex flex-wrap gap-3">
              <motion.a
                className="button-primary group"
                href="#projects"
                whileHover={reduceMotion ? undefined : { y: -2, scale: 1.015 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
              >
                Explore projects
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>

              <motion.a
                className="button-secondary bg-[var(--surface)]"
                href="https://drive.google.com/file/d/1TSP3mSqQ2rB1jOP37YV4LH-j7gG5sR4D/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                whileHover={reduceMotion ? undefined : { y: -2, scale: 1.015 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
              >
                View résumé
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            ref={frameRef}
            onPointerMove={handleFrameMove}
            onPointerLeave={handleFrameLeave}
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: easeOutExpo }}
            className="order-1 relative mx-auto flex w-full max-w-[310px] justify-center lg:order-2 lg:mx-0 lg:max-w-[350px] [perspective:900px]"
          >
            {/* Subtle rotating orbital ring around the circular frame */}
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed opacity-35"
                style={{ borderColor: "var(--primary)" }}
              />
            )}

            {/* Dot matrix accent tucked neatly outside top-right of circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 z-20 grid grid-cols-3 gap-1"
            >
              {Array.from({ length: 12 }, (_, i) => (
                <motion.i
                  key={i}
                  className="h-1 w-1 rounded-full"
                  style={{ background: "var(--primary)" }}
                  initial={reduceMotion ? { opacity: 0.5 } : { opacity: 0.25 }}
                  animate={
                    reduceMotion
                      ? { opacity: 0.5 }
                      : { opacity: [0.25, 0.85, 0.25] }
                  }
                  transition={
                    reduceMotion
                      ? undefined
                      : {
                          duration: 2.6,
                          repeat: Infinity,
                          delay: (i % 3) * 0.22 + Math.floor(i / 3) * 0.14,
                          ease: "easeInOut",
                        }
                  }
                />
              ))}
            </div>

            <motion.div
              className="portrait-panel group shadow-sm transition-shadow duration-300 hover:shadow-md"
              style={
                reduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
            >
              <div className="portrait-outline">
                <img
                  src={profileImg}
                  alt="Bhagyashree Mohalkar"
                  className="portrait-image transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </motion.div>

            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : { x: badgeX, y: badgeY }
              }
              className="pointer-events-none absolute bottom-1 left-0 z-30 sm:bottom-2 sm:-left-2"
            >
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -4, 0] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                }
                className="card pointer-events-auto p-3.5 shadow-lg"
              >
                <p
                  className="mono flex items-center gap-1.5 text-[9px] uppercase tracking-[.12em]"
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
                  Based in
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs font-bold">
                  <MapPin size={12} style={{ color: "var(--primary)" }} />
                  Maharashtra, India
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-alt focus-strip border-b">
        <div className="site-container">
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="font-display text-2xl font-extrabold tracking-[-.04em] sm:text-3xl"
          >
            What I do
          </motion.h2>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {focusAreas.map(([number, title, copy], idx) => {
              const isHovered = hoveredCard === idx;
              return (
                <motion.article
                  key={title}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: easeOutExpo }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className="focus-card card relative overflow-hidden p-4 shadow-none transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-sm"
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left"
                    style={{ background: "var(--primary)" }}
                    initial={false}
                    animate={{ scaleX: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: easeOutExpo }}
                  />
                  <div className="flex items-center gap-2">
                    <span
                      className="mono rounded px-2 py-1 text-[10px] transition-colors duration-200"
                      style={{
                        background: isHovered ? "var(--primary)" : "var(--surface-alt)",
                        color: isHovered ? "#fff" : "var(--primary)",
                      }}
                    >
                      {number}
                    </span>
                    <h3 className="font-display text-sm font-bold">{title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-5" style={{ color: "var(--muted)" }}>
                    {copy}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
