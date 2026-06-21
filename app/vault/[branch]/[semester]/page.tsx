import { supabase } from '@/app/utils/supabase';import Link from 'next/link';
import { ArrowLeft, Download, FileText } from 'lucide-react';

export default async function SemesterVault({ params }: { params: Promise<{ branch: string, semester: string }> }) {
  const resolvedParams = await params;
  const branchSlug = resolvedParams.branch;
  const semesterNum = parseInt(resolvedParams.semester);

  // 1. Get the branch ID
  const { data: branchData } = await supabase
    .from('branches')
    .select('id, name')
    .eq('slug', branchSlug)
    .single();

  if (!branchData) return <div className="p-8 text-white font-mono">System Error: Branch not found.</div>;

  // 2. Fetch the subjects
  const { data: subjects } = await supabase
    .from('subjects')
    .select('*')
    .eq('branch_id', branchData.id)
    .eq('semester', semesterNum);

  // 3. Fetch all documents
  const subjectIds = subjects?.map(sub => sub.id) || [];
  const { data: documents } = await supabase
    .from('documents')
    .select('*')
    .in('subject_id', subjectIds.length > 0 ? subjectIds : ['00000000-0000-0000-0000-000000000000']);

  return (
    <div className="max-w-5xl mx-auto mt-8 p-8">
      
      <Link 
        href={`/${branchSlug}`}
        className="inline-flex items-center text-sm font-medium text-zinc-400 hover:text-cyan-400 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to {branchData.name} Semesters
      </Link>

      <div className="mb-12 border-b border-white/10 pb-6">
        <h1 className="text-4xl font-black tracking-tight mb-2 text-white">Semester 0{semesterNum}</h1>
        <p className="text-zinc-400">All available notes, past year papers, and syllabus copies.</p>
      </div>

      {subjects?.map((subject) => {
        const subjectDocs = documents?.filter(doc => doc.subject_id === subject.id) || [];

        return (
          <div key={subject.id} className="mb-12">
            <h2 className="text-xl font-semibold border-l-4 border-cyan-400 pl-3 mb-6 text-white">
              {subject.name}
            </h2>
            
            {subjectDocs.length === 0 ? (
              <p className="text-sm text-zinc-500 italic bg-zinc-900/30 p-4 rounded-lg border border-white/5">
                No documents uploaded to the vault yet.
              </p>
            ) : (
              <div className="border border-white/10 rounded-lg overflow-hidden bg-zinc-950/50 backdrop-blur-sm">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-900/80 text-zinc-400 border-b border-white/10">
                    <tr>
                      <th className="px-4 py-4 font-medium">Type</th>
                      <th className="px-4 py-4 font-medium">File Name</th>
                      <th className="px-4 py-4 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {subjectDocs.map((doc) => (
                      <tr key={doc.id} className="hover:bg-white/5 transition-colors group">
                        <td className="px-4 py-4">
                          <span className="inline-flex items-center rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2 py-1 text-xs font-medium text-cyan-400 uppercase tracking-wider">
                            {doc.category}
                          </span>
                        </td>
                        <td className="px-4 py-4 font-medium flex items-center text-zinc-300 group-hover:text-white transition-colors">
                          <FileText className="w-4 h-4 mr-3 text-zinc-500 group-hover:text-cyan-400 transition-colors" />
                          {doc.title}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <a 
                            href={doc.file_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center p-2 text-zinc-400 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-md transition-all"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}