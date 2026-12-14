import { motion } from 'framer-motion';
import { FileText, Lock, School, Globe } from 'lucide-react';
import { useOnboarding } from '../store';
import {
  DOMAINS, CATEGORIES, PROJECT_TYPES, YEARS, SEMESTERS, DEPARTMENTS, AI_SUGGESTIONS,
} from '../data';
import {
  TextField, TextAreaField, SelectField, OptionPills, StepHeader, AISuggestionPanel,
} from '../components';
import type { ProjectVisibility } from '../types';

export function StepDetails() {
  const { details, updateDetails } = useOnboarding();

  const visibilityOptions = [
    { id: 'private' as ProjectVisibility, label: 'Private', desc: 'Only you and your team', icon: <Lock size={15} className="text-app-subtle" /> },
    { id: 'college' as ProjectVisibility, label: 'College Only', desc: 'Visible within your institution', icon: <School size={15} className="text-app-subtle" /> },
    { id: 'public' as ProjectVisibility, label: 'Public Portfolio', desc: 'Visible to recruiters worldwide', icon: <Globe size={15} className="text-app-subtle" /> },
  ];

  return (
    <div>
      <StepHeader icon={<FileText size={20} />} title="Project Details" subtitle="Tell us about your project — the more detail, the smarter the AI analysis." />
      <AISuggestionPanel items={AI_SUGGESTIONS.details} />

      <div className="mt-6 space-y-5">
        <TextField
          label="Project Title" value={details.title} onChange={(v) => updateDetails({ title: v })}
          placeholder="e.g., AI-based Smart Waste Management using Computer Vision"
          required maxLength={120}
          suggestion="Keep it specific — include the technology and domain"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField label="Project Domain" value={details.domain} onChange={(v) => updateDetails({ domain: v })} options={DOMAINS} required placeholder="Select a domain" />
          <SelectField label="Category" value={details.category} onChange={(v) => updateDetails({ category: v })} options={CATEGORIES} required placeholder="Select category" />
          <SelectField label="Project Type" value={details.projectType} onChange={(v) => updateDetails({ projectType: v })} options={PROJECT_TYPES} required placeholder="Select type" />
          <SelectField label="Academic Year" value={details.academicYear} onChange={(v) => updateDetails({ academicYear: v })} options={YEARS} required placeholder="Select year" />
          <SelectField label="Semester" value={details.semester} onChange={(v) => updateDetails({ semester: v })} options={SEMESTERS} required placeholder="Select semester" />
          <SelectField label="Department" value={details.department} onChange={(v) => updateDetails({ department: v })} options={DEPARTMENTS} required placeholder="Select department" />
        </div>

        <TextAreaField
          label="Project Abstract" value={details.abstract} onChange={(v) => updateDetails({ abstract: v })}
          placeholder="A concise summary of what your project does, how it works, and why it matters..."
          required maxLength={500} rows={4}
          suggestion="Aim for 150-250 words — include the problem, approach, and expected impact"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <TextAreaField
            label="Problem Statement" value={details.problemStatement} onChange={(v) => updateDetails({ problemStatement: v })}
            placeholder="What specific problem does your project solve? Who is affected?"
            required maxLength={400} rows={3}
            suggestion="Add quantifiable metrics to make it measurable"
          />
          <TextAreaField
            label="Objectives" value={details.objectives} onChange={(v) => updateDetails({ objectives: v })}
            placeholder="List 3-5 clear, measurable objectives..."
            required maxLength={400} rows={3}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <TextAreaField
            label="Expected Outcome" value={details.expectedOutcome} onChange={(v) => updateDetails({ expectedOutcome: v })}
            placeholder="What will your project produce? What metrics will you achieve?"
            required maxLength={300} rows={3}
          />
          <TextAreaField
            label="Target Users" value={details.targetUsers} onChange={(v) => updateDetails({ targetUsers: v })}
            placeholder="Who will use your project? E.g., municipalities, students, researchers..."
            required maxLength={200} rows={3}
          />
        </div>

        <div>
          <label className="text-[13px] font-medium text-app-text mb-2 block">Project Visibility</label>
          <OptionPills options={visibilityOptions} value={details.visibility} onChange={(v) => updateDetails({ visibility: v as ProjectVisibility })} columns={3} />
        </div>

        <AutoSaveBadge />
      </div>
    </div>
  );
}

function AutoSaveBadge() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-2 text-[11px] text-app-subtle pt-2"
    >
      <motion.span
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="h-1.5 w-1.5 rounded-full bg-emerald-500"
      />
      Auto-saved as draft · Last saved just now
    </motion.div>
  );
}
