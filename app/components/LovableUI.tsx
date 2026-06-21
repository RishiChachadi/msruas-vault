"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, ArrowUpRight } from "lucide-react";
import Link from "next/link";

// --- 1. ANIMATED BACKGROUND ---
function AnimatedBackground() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(120% 80% at 50% -10%, rgba(34,211,238,0.14) 0%, transparent 60%), radial-gradient(80% 60% at 90% 110%, rgba(217,70,239,0.1) 0%, transparent 60%)",
        }}
      />
      <svg className="absolute inset-0 h-full w-full" style={{ maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 80%)", WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 80%)" }}>
        <defs>
          <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M 56 0 L 0 0 0 56" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/[0.04]" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <motion.div
        className="absolute -top-40 left-1/4 h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 70%)" }}
        animate={reduce ? undefined : { x: [0, 60, -20, 0], y: [0, 30, -10, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 80% at 50% 50%, transparent 60%, rgb(0 0 0 / 0.5) 100%)" }} />
    </div>
  );
}

// --- 2. HERO HEADER ---
const containerVars = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const itemVars = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

function HeroHeader() {
  const reduce = useReducedMotion();
  return (
    <motion.div variants={containerVars} initial="hidden" animate="show" className="mx-auto max-w-3xl text-center mb-20">
      <motion.div variants={itemVars} className="flex justify-center mb-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/60 px-3 py-1 text-xs text-zinc-400 backdrop-blur">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Live · Vault Connected
        </span>
      </motion.div>
      <motion.h1 variants={itemVars} className="font-sans text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
        <span className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">MSRUAS</span>
        <motion.span aria-hidden className="bg-gradient-to-b from-cyan-400 to-cyan-400/60 bg-clip-text text-transparent mx-2"
          animate={reduce ? undefined : { opacity: [1, 1, 1, 0.55, 1, 1, 1, 0.7, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >_</motion.span>
        <span className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">VAULT</span>
      </motion.h1>
      <motion.p variants={itemVars} className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 sm:text-lg">
        Access notes, previous year papers, syllabus resources, and academic materials organized by department — curated for the MSRUAS community.
      </motion.p>
    </motion.div>
  );
}

// --- 3. DEPARTMENT GRID (Wired to Data) ---
const gridContainer = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } };
const cardVars = {
  hidden: { opacity: 0, y: 14, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

function DepartmentGrid({ branches }: { branches: any[] }) {
  return (
    <div>
      <div className="mb-4 flex items-end justify-between border-b border-white/10 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Departments</h2>
          <p className="text-sm text-zinc-400">Browse curated resources by program</p>
        </div>
      </div>
      <motion.div variants={gridContainer} initial="hidden" animate="show" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {branches?.map((branch) => (
          <Link href={`/${branch.slug}`} key={branch.id}>
            <motion.div variants={cardVars} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-5 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_15px_rgba(34,211,238,0.15)] cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-800 text-xs font-semibold tracking-wider text-cyan-400">
                  {branch.slug.toUpperCase()}
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-400" />
              </div>
              <div className="mt-4 text-sm font-medium text-white">{branch.name}</div>
              <div className="mt-1 text-xs text-zinc-500 tabular-nums">View Semesters</div>
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(60% 80% at 0% 0%, rgba(34,211,238,0.08) 0%, transparent 60%)" }} />
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}

// --- 4. MAIN EXPORT ---
export default function LovableUI({ branches }: { branches: any[] }) {
  return (
    <>
      <AnimatedBackground />
      <div className="relative z-10 mx-auto max-w-5xl pt-24 pb-12 px-6">
        <HeroHeader />
        <DepartmentGrid branches={branches} />
      </div>
    </>
  );
}