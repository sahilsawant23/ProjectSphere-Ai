import { motion } from 'framer-motion';
import { Construction, ArrowRight } from 'lucide-react';
import { iconFor } from '@/data/nav';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export function PlaceholderPage({ title, subtitle, icon }: { title: string; subtitle: string; icon: string }) {
  const navigate = useNavigate();
  const Icon = iconFor(icon);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="h-16 w-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-5">
        <Icon size={28} className="text-brand-primary" />
      </motion.div>
      <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold font-display tracking-tight">{title}</motion.h2>
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-app-muted text-sm mt-2 max-w-md">{subtitle}</motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row gap-2 mt-6">
        <button onClick={() => navigate('/app/agents')} className="flex items-center gap-1.5 text-sm font-medium gradient-primary text-white px-4 py-2.5 rounded-xl shadow-glow hover:opacity-90 transition-opacity">
          <Sparkles size={15} /> Explore AI Agents
        </button>
        <button onClick={() => navigate('/app')} className="flex items-center gap-1.5 text-sm font-medium border border-app-border bg-app-surface text-app-text px-4 py-2.5 rounded-xl hover:bg-app-surface-2 transition-colors">
          Back to overview <ArrowRight size={15} />
        </button>
      </motion.div>
      <div className="flex items-center gap-1.5 text-[11px] text-app-subtle mt-8">
        <Construction size={13} /> Full module available in the production build
      </div>
    </div>
  );
}
