import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Search, Star, Check, Briefcase, Sparkles, Copy, MessageCircle, ExternalLink, Share2 } from 'lucide-react';
import { useOnboarding } from '../store';
import { FACULTY, INDUSTRY_MENTORS, AI_SUGGESTIONS } from '../data';
import { StepHeader, AISuggestionPanel } from '../components';
import { buildInviteUrls } from '@/lib/inviteLinks';
import type { FacultyMember, MentorSelection } from '../types';

export function StepMentors() {
  const navigate = useNavigate();
  const { mentors, setMentor, inviteCode, groupName, details } = useOnboarding();
  const [query, setQuery] = useState('');
  const [copiedGuide, setCopiedGuide] = useState(false);

  const { guideUrl, guideWhatsapp } = buildInviteUrls(
    inviteCode,
    groupName,
    details.title || 'ProjectSphere AI'
  );

  const copyGuide = async () => {
    try {
      await navigator.clipboard.writeText(guideUrl);
    } catch {
      // ignore fallback
    }
    setCopiedGuide(true);
    setTimeout(() => setCopiedGuide(false), 2500);
  };

  return (
    <div>
      <StepHeader icon={<GraduationCap size={20} />} title="Faculty & Industry Mentors" subtitle="Select your project guide, co-guide, and industry mentor for expert guidance." />
      <AISuggestionPanel items={AI_SUGGESTIONS.mentors} />

      {/* AI recommended */}
      <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-2xl border border-brand-primary/20 bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 p-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={15} className="text-brand-primary" />
          <span className="text-[13px] font-semibold text-app-text">AI Recommended Guides</span>
        </div>
        <p className="text-[12px] text-app-muted">
          Based on your domain <span className="text-brand-primary font-medium">AI / Machine Learning</span>, Dr. Priya Sharma is the best match (4.9 rating, 47 projects guided, research in Deep Learning & Edge AI).
        </p>
        <button
          onClick={() => setMentor('guide', FACULTY[0])}
          className="mt-2 text-[12px] font-medium text-white gradient-primary px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          Select as guide
        </button>
      </motion.div>

      {/* Invite Guide via Link or WhatsApp */}
      <div className="mt-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="text-[13px] font-semibold text-app-text flex items-center gap-1.5">
            <Share2 size={14} className="text-emerald-500" /> Invite Your Project Guide via Link or WhatsApp
          </div>
          {copiedGuide && <span className="text-xs text-emerald-500 font-medium">Guide link copied ✓</span>}
        </div>
        <div className="text-[11px] font-mono bg-app-surface border border-app-border rounded-lg px-2.5 py-1.5 text-app-muted truncate">
          {guideUrl}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyGuide}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-app-border bg-app-surface text-app-text hover:border-brand-primary/50"
          >
            <Copy size={12} /> Copy Guide Link
          </button>
          <a
            href={guideWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors"
          >
            <MessageCircle size={12} /> Send Guide Link on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => navigate(`/join/${encodeURIComponent(inviteCode)}?role=guide&group=${encodeURIComponent(groupName)}&project=${encodeURIComponent(details.title || 'ProjectSphere AI')}`)}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
          >
            <ExternalLink size={12} /> Preview Guide Join Page
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative mt-6 mb-4">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-app-subtle" />
        <input
          value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search faculty by name, specialization, or research area..."
          className="w-full rounded-xl bg-app-surface-2 border border-app-border pl-10 pr-3.5 py-2.5 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/15"
        />
      </div>

      {/* Faculty cards */}
      <h4 className="text-[13px] font-semibold text-app-text mb-3">Faculty Members</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {FACULTY.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()) || f.specialization.toLowerCase().includes(query.toLowerCase())).map((f) => (
          <FacultyCard key={f.id} faculty={f} mentors={mentors} onSelect={setMentor} />
        ))}
      </div>

      {/* Industry mentors */}
      <h4 className="text-[13px] font-semibold text-app-text mb-3 flex items-center gap-1.5">
        <Briefcase size={14} className="text-brand-accent" /> Industry Mentors
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {INDUSTRY_MENTORS.map((f) => (
          <FacultyCard key={f.id} faculty={f} mentors={mentors} onSelect={setMentor} industry />
        ))}
      </div>

      {/* Selected mentors summary */}
      <SelectedSummary mentors={mentors} />
    </div>
  );
}

function FacultyCard({ faculty, mentors, onSelect, industry }: {
  faculty: FacultyMember; mentors: MentorSelection; onSelect: (slot: keyof MentorSelection, f: FacultyMember) => void; industry?: boolean;
}) {
  const slots: { key: keyof MentorSelection; label: string }[] = industry
    ? [{ key: 'industryMentor', label: 'Industry Mentor' }]
    : [{ key: 'guide', label: 'Guide' }, { key: 'coGuide', label: 'Co-Guide' }];

  const isGuide = mentors.guide?.id === faculty.id;
  const isCoGuide = mentors.coGuide?.id === faculty.id;
  const isIndustry = mentors.industryMentor?.id === faculty.id;

  return (
    <motion.div layout className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
      <div className="flex items-start gap-3">
        <img src={faculty.avatar} alt={faculty.name} className="h-12 w-12 rounded-xl object-cover" />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-app-text">{faculty.name}</div>
          <div className="text-[11px] text-app-subtle">{faculty.designation}</div>
        </div>
        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${availBadge(faculty.availability)}`}>
          {faculty.availability}
        </span>
      </div>
      <p className="text-[12px] text-app-muted mt-2.5">{faculty.specialization}</p>
      <div className="flex flex-wrap gap-1 mt-2">
        {faculty.researchAreas.map((r) => (
          <span key={r} className="text-[10px] px-1.5 py-0.5 rounded-md bg-app-surface border border-app-border text-app-subtle">{r}</span>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-3 text-[12px]">
        <span className="flex items-center gap-1 text-app-muted"><Star size={12} className="text-amber-500" /> {faculty.rating}</span>
        <span className="text-app-muted">{faculty.experience} yrs exp</span>
        <span className="text-app-muted">{faculty.projectsGuided} projects</span>
      </div>
      <div className="flex gap-2 mt-3">
        {slots.map((slot) => {
          const active = (slot.key === 'guide' && isGuide) || (slot.key === 'coGuide' && isCoGuide) || (slot.key === 'industryMentor' && isIndustry);
          return (
            <button
              key={slot.key}
              onClick={() => onSelect(slot.key, active ? null as unknown as FacultyMember : faculty)}
              className={`text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                active ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'border border-app-border text-app-muted hover:border-brand-primary/30 hover:text-brand-primary'
              }`}
            >
              {active && <Check size={12} />}
              {active ? `${slot.label} selected` : `Select as ${slot.label}`}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

function SelectedSummary({ mentors }: { mentors: MentorSelection }) {
  const items = [
    { label: 'Project Guide', person: mentors.guide },
    { label: 'Co-Guide', person: mentors.coGuide },
    { label: 'Industry Mentor', person: mentors.industryMentor },
  ];
  const hasAny = items.some((i) => i.person);
  return (
    <AnimatePresence>
      {hasAny && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl border border-app-border bg-app-surface p-4">
          <h4 className="text-[13px] font-semibold text-app-text mb-3">Selected Mentors</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {items.map((i) => (
              <div key={i.label} className={`rounded-xl border p-3 ${i.person ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-app-border bg-app-surface-2'}`}>
                <div className="text-[11px] text-app-subtle mb-1.5">{i.label}</div>
                {i.person ? (
                  <div className="flex items-center gap-2">
                    <img src={i.person.avatar} alt={i.person.name} className="h-8 w-8 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-app-text truncate">{i.person.name}</div>
                      <div className="text-[10px] text-app-subtle truncate">{i.person.specialization}</div>
                    </div>
                  </div>
                ) : (
                  <div className="text-[12px] text-app-subtle">Not selected</div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function availBadge(a: string) {
  const m: Record<string, string> = {
    available: 'border-emerald-500/20 text-emerald-500 bg-emerald-500/5',
    limited: 'border-amber-500/20 text-amber-500 bg-amber-500/5',
    unavailable: 'border-rose-500/20 text-rose-500 bg-rose-500/5',
  };
  return m[a] ?? m.available;
}
