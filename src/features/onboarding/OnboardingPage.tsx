import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Save, HelpCircle, Sparkles, Check, ChevronRight, X, MessageSquare } from 'lucide-react';
import { useOnboarding } from './store';
import { STEPS, AI_SUGGESTIONS } from './data';
import { iconFor } from '@/data/nav';
import { StepDetails } from './steps/StepDetails';
import { StepTeam } from './steps/StepTeam';
import { StepMentors } from './steps/StepMentors';
import { StepAnalysis } from './steps/StepAnalysis';
import { StepDocuments } from './steps/StepDocuments';
import { StepGithub } from './steps/StepGithub';
import { StepRoadmap } from './steps/StepRoadmap';
import { StepResearch } from './steps/StepResearch';
import { StepPreview } from './steps/StepPreview';
import { StepSubmit } from './steps/StepSubmit';
import { useState } from 'react';
import { AISuggestionPanel } from './components';

const STEP_COMPONENTS = [
  StepDetails, StepTeam, StepMentors, StepAnalysis, StepDocuments,
  StepGithub, StepRoadmap, StepResearch, StepPreview, StepSubmit,
];

export function OnboardingPage() {
  const navigate = useNavigate();
  const { currentStep, setStep, nextStep, prevStep } = useOnboarding();
  const [showHelp, setShowHelp] = useState(false);
  const StepComponent = STEP_COMPONENTS[currentStep];
  const completionPct = Math.round((currentStep / (STEPS.length - 1)) * 100);

  return (
    <div className="min-h-screen bg-app text-app-text">
      {/* Top navigation */}
      <header className="sticky top-0 z-30 h-16 glass border-b border-app-border flex items-center gap-3 px-4 sm:px-6">
        <button onClick={() => navigate('/app')} className="flex items-center gap-1.5 text-sm font-medium text-app-muted hover:text-app-text transition-colors">
          <ArrowLeft size={16} /> <span className="hidden sm:inline">Back</span>
        </button>
        <div className="h-5 w-px bg-app-border mx-1" />
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg gradient-primary flex items-center justify-center text-white"><Sparkles size={14} /></div>
          <h1 className="text-sm font-semibold font-display text-app-text">Project Registration</h1>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium border border-app-border bg-app-surface text-app-text px-3 py-1.5 rounded-lg hover:bg-app-surface-2 transition-colors">
            <Save size={14} /> Save Draft
          </button>
          <button onClick={() => setShowHelp(true)} className="inline-flex items-center gap-1.5 text-[13px] font-medium border border-app-border bg-app-surface text-app-text px-3 py-1.5 rounded-lg hover:bg-app-surface-2 transition-colors">
            <HelpCircle size={14} /> <span className="hidden sm:inline">Help</span>
          </button>
          <button className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white gradient-primary px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity">
            <Sparkles size={14} /> <span className="hidden sm:inline">AI Assistant</span>
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Left sidebar — progress timeline */}
        <aside className="hidden lg:flex flex-col w-80 h-[calc(100vh-4rem)] sticky top-16 border-r border-app-border bg-app-surface p-5 overflow-y-auto">
          {/* Completion */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] font-semibold text-app-text">Completion</span>
              <span className="text-sm font-bold gradient-text">{completionPct}%</span>
            </div>
            <div className="h-2 bg-app-surface-2 rounded-full overflow-hidden">
              <motion.div className="h-full gradient-primary rounded-full" animate={{ width: `${completionPct}%` }} transition={{ duration: 0.5, ease: 'easeOut' }} />
            </div>
          </div>

          {/* Timeline */}
          <div className="relative flex-1">
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-app-border" />
            <div className="space-y-1">
              {STEPS.map((step, i) => {
                const done = i < currentStep;
                const active = i === currentStep;
                const Icon = iconFor(step.icon);
                return (
                  <button
                    key={step.id}
                    onClick={() => setStep(i)}
                    className="relative flex items-center gap-3 w-full text-left pl-0 py-2 pr-2 group"
                  >
                    <div className={`relative z-10 h-6 w-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      done ? 'bg-emerald-500 text-white' : active ? 'gradient-primary text-white ring-4 ring-brand-primary/15' : 'bg-app-surface-2 border-2 border-app-border text-app-subtle'
                    }`}>
                      {done ? <Check size={12} /> : <Icon size={12} />}
                    </div>
                    <div className="min-w-0">
                      <div className={`text-[13px] font-medium transition-colors ${active ? 'text-app-text' : done ? 'text-app-muted' : 'text-app-subtle'}`}>
                        {step.label}
                      </div>
                      {active && <div className="text-[10px] text-brand-primary mt-0.5">Current step</div>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tips + AI suggestions */}
          <div className="mt-5 pt-5 border-t border-app-border space-y-3">
            <div className="rounded-xl bg-app-surface-2 border border-app-border p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-app-text mb-1.5">
                <Sparkles size={12} className="text-amber-500" /> Tip
              </div>
              <p className="text-[11px] text-app-subtle leading-relaxed">{STEPS[currentStep].tip}</p>
            </div>
            <AISuggestionPanel items={AI_SUGGESTIONS[STEPS[currentStep].id] ?? []} />
          </div>
        </aside>

        {/* Right — form area */}
        <div className="flex-1 min-w-0">
          {/* Mobile step indicator */}
          <div className="lg:hidden sticky top-16 z-20 glass border-b border-app-border px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] font-medium text-app-text">Step {currentStep + 1} of {STEPS.length}</span>
              <span className="text-[12px] font-bold gradient-text">{completionPct}%</span>
            </div>
            <div className="h-1.5 bg-app-surface-2 rounded-full overflow-hidden">
              <motion.div className="h-full gradient-primary rounded-full" animate={{ width: `${completionPct}%` }} transition={{ duration: 0.5 }} />
            </div>
          </div>

          <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <StepComponent />
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-app-border">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className="inline-flex items-center gap-1.5 text-sm font-medium border border-app-border bg-app-surface text-app-text px-4 py-2.5 rounded-xl hover:bg-app-surface-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={15} /> Back
              </button>
              <div className="flex items-center gap-1 text-[12px] text-app-subtle">
                {STEPS.map((_, i) => (
                  <button key={i} onClick={() => setStep(i)} className={`h-1.5 rounded-full transition-all ${i === currentStep ? 'w-6 bg-brand-primary' : i < currentStep ? 'w-1.5 bg-emerald-500' : 'w-1.5 bg-app-border'}`} />
                ))}
              </div>
              {currentStep < STEPS.length - 1 ? (
                <button
                  onClick={nextStep}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white gradient-primary px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
                >
                  Next <ChevronRight size={15} />
                </button>
              ) : (
                <div className="w-20" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Help modal */}
      <AnimatePresence>
        {showHelp && (
          <HelpModal onClose={() => setShowHelp(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function HelpModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-[90] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <motion.div
        className="relative w-full max-w-lg glass-strong border border-app-border rounded-3xl shadow-float p-6"
        initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 24, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <HelpCircle size={18} className="text-brand-primary" />
            <h3 className="text-base font-semibold font-display text-app-text">How onboarding works</h3>
          </div>
          <button onClick={onClose} className="text-app-subtle hover:text-app-text"><X size={18} /></button>
        </div>
        <div className="space-y-3">
          {[
            'Complete each step in order — your progress auto-saves as you type.',
            'Use AI suggestions (left panel) at every step to improve your inputs.',
            'You can jump between steps using the timeline on the left.',
            'The AI analysis (Step 4) scores your idea against 11M+ papers.',
            'Submit only when all 6 checklist items are green.',
          ].map((t, i) => (
            <div key={i} className="flex items-start gap-2.5 text-[13px] text-app-muted">
              <span className="h-5 w-5 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center text-[11px] font-bold shrink-0">{i + 1}</span>
              {t}
            </div>
          ))}
        </div>
        <button onClick={onClose} className="w-full mt-5 py-2.5 rounded-xl gradient-primary text-white text-sm font-medium hover:opacity-90 transition-opacity">
          Got it
        </button>
      </motion.div>
    </motion.div>
  );
}
