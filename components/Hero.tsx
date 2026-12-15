"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;
const nameLines = ["TRINH", "THIEN", "HUU"];

export function Hero() {
  const { application } = profile;
  const cover = [
    { k: "University", v: application.university },
    { k: "Department", v: application.department },
    { k: "Program", v: application.program },
    { k: "Applicant", v: "TRINH THIEN HUU" },
    { k: "Date of Birth", v: profile.dateOfBirth },
  ];

  return (
    <section id="top" className="print-cover relative flex min-h-svh flex-col overflow-hidden px-6 pt-24 pb-8 md:px-12">
      {/* Abstract composition */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 left-1/3 w-px bg-line/70" />
        <div className="absolute inset-y-0 left-2/3 w-px bg-line/70" />
        <motion.div
          className="reveal absolute -right-[10vw] top-[12%] aspect-square w-[52vw] max-w-[720px] rounded-full bg-accent"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.2 }}
        />
        <motion.div
          className="reveal absolute right-[30vw] top-[44%] hidden md:block print:block h-[24vw] max-h-[340px] w-[12vw] max-w-[170px] rounded-l-full bg-cobalt"
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.6 }}
        />
        <motion.div
          className="reveal absolute right-[9vw] top-[9%] aspect-square w-[10vw] max-w-[140px] bg-sun"
          initial={{ rotate: -45, opacity: 0 }}
          animate={{ rotate: 12, opacity: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.8 }}
        />
        <motion.div
          className="reveal absolute right-[24vw] top-[20%] hidden md:block print:block aspect-square w-[6vw] max-w-[84px] rounded-full border-2 border-ink"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 1 }}
        />
      </div>

      <motion.div
        className="reveal relative z-10 flex items-center justify-between text-xs font-medium uppercase tracking-[0.2em]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.1 }}
      >
        <span>Portfolio — Vol. 01</span>
        <span className="hidden sm:inline">Commercial Design</span>
        <span>2026</span>
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col justify-center py-12">
        <motion.p
          className="reveal mb-4 font-serif text-3xl italic md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.5 }}
        >
          Creative Design Portfolio
        </motion.p>
        <h1 aria-label="Trinh Thien Huu" className="text-[clamp(4.5rem,17vw,15rem)] font-extrabold leading-[0.82] tracking-[-0.05em]">
          {nameLines.map((line, i) => (
            <span key={line} aria-hidden className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="reveal block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease, delay: 0.15 + i * 0.12 }}
              >
                {line}
                {i === nameLines.length - 1 && <span className="text-accent">.</span>}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="reveal mt-8 max-w-md text-lg text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          Commercial Design · Visual Communication · Graphic Design
        </motion.p>
      </div>

      <motion.div
        className="reveal relative z-10 -mx-6 border-t border-ink bg-paper px-6 pt-6 md:-mx-12 md:px-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 1.1 }}
      >
        <div className="flex items-end justify-between gap-8">
          <dl className="grid flex-1 grid-cols-1 gap-x-10 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-5">
            {cover.map((item) => (
              <div key={item.k}>
                <dt className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">{item.k}</dt>
                <dd className="mt-1 font-medium leading-snug">{item.v}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#about"
            aria-label="Scroll to About"
            className="group hidden shrink-0 flex-col items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-muted md:flex print:hidden"
          >
            Scroll
            <span className="flex size-11 items-center justify-center rounded-full border border-ink transition-colors group-hover:bg-ink group-hover:text-paper">
              <ArrowDown className="size-4 animate-bounce" aria-hidden />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
