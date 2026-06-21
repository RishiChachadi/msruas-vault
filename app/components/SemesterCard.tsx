"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function SemesterCard({ branchSlug, semester }: { branchSlug: string, semester: number }) {
  return (
    <Link href={`/vault/${branchSlug}/${semester}`}>
      <motion.div
        whileHover={{ x: -4, y: -4, scale: 1.02 }}
        className="border border-zinc-800 bg-zinc-950/50 p-8 text-center relative group cursor-pointer transition-all duration-200 hover:border-[#FAFF00] hover:shadow-[4px_4px_0px_0px_#FAFF00] backdrop-blur-sm"
      >
        <h3 className="text-zinc-500 text-sm font-bold tracking-[0.2em] mb-2 uppercase group-hover:text-white transition-colors">
          Semester
        </h3>
        <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600 group-hover:from-[#FAFF00] group-hover:to-[#b0b300]">
          0{semester}
        </p>
      </motion.div>
    </Link>
  );
}