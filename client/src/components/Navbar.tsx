import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";

const links = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Achievements",
  "Certifications",
  "Contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const enabled = localStorage.getItem("theme") === "dark";
    setDark(enabled);
    document.documentElement.classList.toggle("dark", enabled);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.toLowerCase());
    const updateActive = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 130) {
          current = id;
        }
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = "contact";
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const href = (link: string) => `#${link.toLowerCase()}`;

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b shadow-[0_4px_20px_rgba(15,42,67,0.04)]"
        style={{
          background: "color-mix(in srgb, var(--bg) 90%, transparent)",
          backdropFilter: "blur(14px)",
        }}
      >
        <div className="site-container flex min-h-16 items-center justify-between gap-4">
          <a
            href="#home"
            className="font-display text-lg font-extrabold tracking-tight"
          >
            Bhagyashree<span style={{ color: "var(--primary)" }}>.dev</span>
          </a>

          <nav className="hidden items-center gap-4 xl:gap-6 lg:flex">
            {links.map((link) => {
              const id = link.toLowerCase();
              const isActive = activeSection === id;
              return (
                <a
                  key={link}
                  href={href(link)}
                  className="nav-link relative py-1"
                  style={{ color: isActive ? "var(--primary)" : undefined }}
                >
                  {link}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full"
                      style={{ background: "var(--primary)" }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              aria-label="Toggle color theme"
              onClick={toggle}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-md border bg-[var(--surface)]"
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              href="https://drive.google.com/file/d/1TSP3mSqQ2rB1jOP37YV4LH-j7gG5sR4D/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="button-primary hidden sm:inline-flex"
            >
              Resume
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-md border bg-[var(--surface)] lg:hidden"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="site-container flex flex-col gap-3 border-t py-5 lg:hidden">
            {links.map((link) => {
              const id = link.toLowerCase();
              const isActive = activeSection === id;
              return (
                <a
                  key={link}
                  onClick={() => setOpen(false)}
                  className="nav-link py-1"
                  href={href(link)}
                  style={{ color: isActive ? "var(--primary)" : undefined }}
                >
                  {link}
                </a>
              );
            })}
            <a
              onClick={() => setOpen(false)}
              href="https://drive.google.com/file/d/1TSP3mSqQ2rB1jOP37YV4LH-j7gG5sR4D/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="button-primary mt-2 sm:hidden"
            >
              Resume
            </a>
          </nav>
        )}

        {/* Top scroll progress indicator */}
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left"
            style={{ background: "var(--primary)", scaleX }}
          />
        )}
      </header>
      <div aria-hidden="true" className="h-16" />
    </>
  );
}
