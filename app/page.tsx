import { supabase } from './utils/supabase';
import LovableUI from './components/LovableUI';

export default async function HomePage() {
  // 1. Fetch the data securely on the server
  const { data: branches, error } = await supabase.from('branches').select('*');

  if (error) {
    console.error('Database connection error:', error.message);
  }

  // 2. Pass the data to the interactive UI
  return (
    <main className="min-h-screen selection:bg-cyan-400/30">
      <LovableUI branches={branches || []} />
    </main>
  );
}