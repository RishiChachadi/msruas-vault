import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SemesterCard from "../components/SemesterCard";

export default async function BranchPage({ params }: { params: Promise<{ branch: string }> }) {
  const resolvedParams = await params;
  const branchSlug = resolvedParams.branch;
  
  // Standard engineering degree has 8 semesters
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="min-h-screen bg-black text-white p-8 font-sans selection:bg-cyan-400/30">
      <div className="max-w-5xl mx-auto mt-12 relative z-10">
        
        <Link 
          href="/" 
          className="inline-flex items-center text-zinc-400 hover:text-cyan-400 transition-colors mb-12 border border-zinc-800 hover:border-cyan-400/50 px-4 py-2 rounded-full bg-zinc-900/50 text-sm backdrop-blur"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Departments
        </Link>

        <div className="mb-12 border-b border-white/10 pb-8">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
            // {branchSlug}
          </h1>
          <p className="text-xl text-cyan-400 mt-4 font-medium tracking-widest uppercase">
            Select Active Semester
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {semesters.map((sem) => (
            <SemesterCard key={sem} branchSlug={branchSlug} semester={sem} />
          ))}
        </div>

      </div>
      
      {/* Background styling to match the hype screen */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black opacity-50"></div>
    </div>
  );
}