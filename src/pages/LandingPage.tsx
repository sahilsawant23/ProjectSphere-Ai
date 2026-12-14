import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, ArrowRight, Compass, BookOpen, KanbanSquare, GitPullRequest, FileText,
  Presentation, Mic, Users, BarChart3, ShieldCheck, Zap, Brain, CheckCircle2,
  Star, Quote, Menu, X, Command,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Card, SectionHeading, Badge } from '@/components/ui';
import { AGENTS } from '@/data/roles';
import { companies, universities } from '@/data/dashboard';
import { agentIcon } from '@/lib/agentIcons';
import { useState } from 'react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-app text-app-text overflow-x-hidden">
      <Nav />
      <Hero />
      <Logos />
      <Features />
      <AgentsShowcase />
      <Stats />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = ['Features', 'AI Agents', 'Analytics', 'Pricing', 'FAQ'];
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-3">
        <div className="glass-strong border border-app-border rounded-2xl px-4 sm:px-5 h-14 flex items-center justify-between shadow-soft">
          <Link to="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="font-display font-bold text-[15px] tracking-tight">ProjectSphere <span className="gradient-text">AI</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`} className="px-3 py-1.5 text-sm text-app-muted hover:text-app-text transition-colors rounded-lg hover:bg-app-surface-2">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/auth" className="hidden sm:inline-flex items-center gap-1.5 text-sm text-app-muted hover:text-app-text px-3 py-1.5 transition-colors">Sign in</Link>
            <Link to="/auth" className="inline-flex items-center gap-1.5 text-sm font-medium text-white gradient-primary px-3.5 py-2 rounded-xl shadow-glow hover:opacity-90 transition-opacity">
              Get started <ArrowRight size={14} />
            </Link>
            <button className="md:hidden text-app-muted" onClick={() => setOpen(!open)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="md:hidden glass-strong border border-app-border rounded-2xl mt-2 p-3 flex flex-col gap-1">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`} onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-app-muted hover:text-app-text rounded-lg hover:bg-app-surface-2">{l}</a>
            ))}
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}

function Logo() {
  return (
    <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center text-white shadow-glow">
      <Sparkles size={16} />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-20 -left-40 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px] animate-aurora" />
      <div className="absolute top-40 -right-40 h-96 w-96 rounded-full bg-sky-500/20 blur-[120px] animate-aurora" style={{ animationDelay: '4s' }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-app-border text-xs font-medium text-app-muted mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Now with 8 autonomous AI agents + project digital twin
          </motion.div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-display tracking-tight leading-[1.05]">
            The AI Operating System<br />
            <span className="gradient-text">for Final Year Projects</span>
          </h1>
          <p className="text-base sm:text-xl text-app-muted mt-6 leading-relaxed max-w-2xl mx-auto">
            ProjectSphere AI orchestrates the entire lifecycle of engineering projects — from idea to IEEE paper — connecting students, faculty, guides, industry, and recruiters in one intelligent ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9">
            <Link to="/auth" className="group inline-flex items-center gap-2 text-white gradient-primary px-6 py-3.5 rounded-2xl font-medium shadow-glow hover:shadow-float transition-all">
              Launch your workspace
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#features" className="inline-flex items-center gap-2 text-app-text border border-app-border bg-app-surface px-6 py-3.5 rounded-2xl font-medium hover:bg-app-surface-2 transition-colors">
              <Command size={16} /> Explore features
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 text-xs text-app-subtle">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> No credit card</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Free for students</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Setup in minutes</span>
          </div>
        </motion.div>

        <HeroDashboard />
      </div>
    </section>
  );
}

function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mt-16 relative max-w-5xl mx-auto"
    >
      <div className="absolute -inset-4 gradient-primary opacity-20 blur-3xl rounded-full" />
      <div className="relative glass-strong border border-app-border rounded-2xl shadow-float overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-app-border">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex-1 text-center text-xs text-app-subtle">projectsphere.ai/app/overview</div>
        </div>
        <div className="grid grid-cols-12 min-h-[360px]">
          {/* Mini sidebar */}
          <div className="col-span-2 hidden sm:flex flex-col gap-1 p-3 border-r border-app-border bg-app-subtle/40">
            {[LayoutDashboardIcon, CompassIcon, KanbanIcon, ChartIcon, TrophyIcon].map((Icon, i) => (
              <div key={i} className={`h-8 rounded-lg flex items-center justify-center ${i === 0 ? 'bg-brand-primary/10 text-brand-primary' : 'text-app-subtle'}`}>
                <Icon size={16} />
              </div>
            ))}
          </div>
          {/* Content */}
          <div className="col-span-12 sm:col-span-10 p-4 sm:p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {[['Progress', '88%', 'emerald'], ['Innovation', '91', 'sky'], ['Tasks', '12', 'amber'], ['XP', '12.4k', 'violet']].map(([l, v, c]) => (
                <div key={l} className="bg-app-surface-2 rounded-xl p-3 border border-app-border">
                  <div className={`text-lg font-bold font-display ${c === 'emerald' ? 'text-emerald-500' : c === 'sky' ? 'text-sky-500' : c === 'amber' ? 'text-amber-500' : 'text-violet-500'}`}>{v}</div>
                  <div className="text-[11px] text-app-subtle">{l}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 bg-app-surface-2 rounded-xl p-4 border border-app-border h-44 flex items-end gap-2">
                {[40, 55, 48, 70, 62, 85, 78, 92].map((h, i) => (
                  <motion.div key={i}
                    initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.8 + i * 0.08, duration: 0.5 }}
                    className="flex-1 rounded-t-md gradient-primary" />
                ))}
              </div>
              <div className="bg-app-surface-2 rounded-xl p-4 border border-app-border h-44 flex flex-col justify-center items-center">
                <div className="relative h-24 w-24">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgb(var(--border))" strokeWidth="8" />
                    <motion.circle cx="50" cy="50" r="42" fill="none" stroke="url(#g2)" strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={264} initial={{ strokeDashoffset: 264 }} animate={{ strokeDashoffset: 264 - (264 * 0.78) }} transition={{ delay: 1, duration: 1.2 }}
                    />
                    <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#10b981" /><stop offset="1" stopColor="#0ea5e9" /></linearGradient></defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xl font-bold font-display">78%</div>
                </div>
                <div className="text-[11px] text-app-subtle mt-2">On Track</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const LayoutDashboardIcon = BarChart3;
const CompassIcon = Compass;
const KanbanIcon = KanbanSquare;
const ChartIcon = BarChart3;
const TrophyIcon = Zap;

function Logos() {
  return (
    <section className="py-12 border-y border-app-border bg-app-subtle/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-app-subtle mb-7">Trusted by students and faculty at leading institutions</p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {[...universities, ...companies.slice(0, 4)].map((name) => (
            <span key={name} className="text-lg font-display font-bold text-app-muted/60 hover:text-app-muted transition-colors">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: Compass, title: 'AI Project Architect', desc: 'Generates problem statements, architecture, database schema, timeline, tech stack, and deployment plans automatically.', color: 'emerald' },
    { icon: KanbanSquare, title: 'Smart Project Management', desc: 'Kanban boards, sprints, milestones, task dependencies, subtasks, and recurring tasks — all in real time.', color: 'sky' },
    { icon: GitPullRequest, title: 'GitHub Integration', desc: 'Repository linking, commit analytics, PRs, branches, contribution graphs, and AI-powered code review.', color: 'rose' },
    { icon: Brain, title: 'Project Digital Twin', desc: 'Every project gets an AI Brain that remembers docs, meetings, code, and tasks. Ask it anything, anytime.', color: 'violet' },
    { icon: BarChart3, title: 'Predictive Analytics', desc: 'Innovation scores, risk prediction, deadline and dropout forecasting, and team conflict prediction.', color: 'amber' },
    { icon: ShieldCheck, title: 'Enterprise Security', desc: 'Role-based access, audit logs, encrypted storage, rate limiting, and secure file uploads.', color: 'teal' },
  ];
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading center eyebrow="Platform" title={<>Everything a final year project needs,<br className="hidden sm:block" /> powered by AI</>} subtitle="One platform replaces a dozen disconnected tools — docs, tasks, code review, analytics, communication, and compliance, all unified." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {features.map((f, i) => (
            <Card key={f.title} delay={i * 0.08} className="p-6 group">
              <div className={`h-12 w-12 rounded-2xl flex items-center justify-center mb-4 ${colorBg(f.color)}`}>
                <f.icon size={24} className={colorText(f.color)} />
              </div>
              <h3 className="text-lg font-semibold font-display text-app-text mb-2">{f.title}</h3>
              <p className="text-sm text-app-muted leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function AgentsShowcase() {
  return (
    <section id="ai-agents" className="py-24 sm:py-32 bg-app-subtle/40 border-y border-app-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading center eyebrow="AI Agents" title={<>Eight specialized agents,<br className="hidden sm:block" /> one intelligent crew</>} subtitle="Instead of one chatbot, ProjectSphere deploys a team of AI agents — each an expert in a specific part of the project lifecycle." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {AGENTS.map((agent, i) => {
            const Icon = agentIcon(agent.icon);
            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className="bg-app-surface border border-app-border rounded-2xl p-5 shadow-soft group cursor-default"
              >
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-3 ${colorBg(agent.color)} group-hover:scale-110 transition-transform`}>
                  <Icon size={20} className={colorText(agent.color)} />
                </div>
                <h3 className="text-sm font-semibold text-app-text">{agent.name}</h3>
                <p className="text-[12px] text-brand-primary font-medium mt-0.5">{agent.role}</p>
                <p className="text-[12px] text-app-muted mt-2 leading-relaxed line-clamp-3">{agent.description}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {agent.outputs.slice(0, 3).map((o) => <Badge key={o} color={agent.color}>{o}</Badge>)}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: '12,400+', label: 'Projects managed' },
    { value: '98%', label: 'On-time completion' },
    { value: '8', label: 'Autonomous AI agents' },
    { value: '240+', label: 'Universities onboarded' },
  ];
  return (
    <section id="analytics" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-app-surface border border-app-border">
              <div className="text-3xl sm:text-4xl font-bold font-display gradient-text">{s.value}</div>
              <div className="text-sm text-app-muted mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { quote: 'The AI Project Architect drafted our entire SRS and architecture in 20 minutes. What used to take weeks now takes an afternoon.', name: 'Aarav Mehta', role: 'Final Year, CSE — IIT Bombay', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120' },
    { quote: 'Risk alerts flagged two teams heading for deadline slip a month early. I redirected my mentoring and both delivered on time.', name: 'Dr. Priya Sharma', role: 'Faculty Guide — NUS Singapore', avatar: 'https://images.pexels.com/photos/5905989/pexels-photo-5905989.jpeg?auto=compress&cs=tinysrgb&w=120' },
    { quote: 'We hired three students directly through ProjectSphere. The innovation scores and GitHub insights let us skip two interview rounds.', name: 'Sara Chen', role: 'Recruiter — Google', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120' },
  ];
  return (
    <section className="py-24 sm:py-32 bg-app-subtle/40 border-y border-app-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading center eyebrow="Loved by builders" title="What students, faculty, and recruiters say" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
          {items.map((t, i) => (
            <Card key={t.name} delay={i * 0.1} className="p-6 flex flex-col">
              <Quote size={28} className="text-brand-primary/30 mb-3" />
              <p className="text-sm text-app-text leading-relaxed flex-1">{t.quote}</p>
              <div className="flex items-center gap-3 mt-5 pt-5 border-t border-app-border">
                <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <div className="text-sm font-semibold text-app-text">{t.name}</div>
                  <div className="text-[12px] text-app-subtle">{t.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={13} className="text-amber-400 fill-amber-400" />)}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    { name: 'Student', price: 'Free', desc: 'For individual students and small teams', features: ['All 8 AI agents', 'Kanban & sprint tools', 'GitHub integration', 'Project digital twin', '1 active project'], cta: 'Start free', highlight: false },
    { name: 'Department', price: '$4', period: '/student/mo', desc: 'For departments and faculty mentors', features: ['Everything in Student', 'Faculty & HOD dashboards', 'Risk prediction analytics', 'Weekly AI reports', 'Unlimited projects', 'Priority support'], cta: 'Start trial', highlight: true },
    { name: 'Enterprise', price: 'Custom', desc: 'For universities and consortia', features: ['Everything in Department', 'Admin command center', 'SSO & audit logs', 'Custom AI fine-tuning', 'Dedicated success manager', 'SLA guarantee'], cta: 'Contact sales', highlight: false },
  ];
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading center eyebrow="Pricing" title="Simple, transparent pricing" subtitle="Free forever for students. Departments and universities scale with flexible plans." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14 items-start">
          {tiers.map((t, i) => (
            <motion.div key={t.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 border ${t.highlight ? 'border-brand-primary/40 shadow-glow bg-app-surface' : 'border-app-border bg-app-surface shadow-soft'}`}
            >
              {t.highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-white gradient-primary px-3 py-1 rounded-full">Most popular</span>}
              <h3 className="text-lg font-semibold font-display">{t.name}</h3>
              <p className="text-[12px] text-app-subtle mt-1">{t.desc}</p>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-bold font-display">{t.price}</span>
                {t.period && <span className="text-sm text-app-subtle mb-1">{t.period}</span>}
              </div>
              <Link to="/auth" className={`block text-center mt-5 py-2.5 rounded-xl text-sm font-medium transition-all ${t.highlight ? 'gradient-primary text-white shadow-glow hover:opacity-90' : 'border border-app-border text-app-text hover:bg-app-surface-2'}`}>{t.cta}</Link>
              <ul className="mt-5 space-y-2.5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-app-muted">
                    <CheckCircle2 size={16} className="text-brand-primary mt-0.5 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: 'Is ProjectSphere AI really free for students?', a: 'Yes. Every student gets full access to all 8 AI agents, the project digital twin, Kanban tools, and GitHub integration at no cost, forever.' },
    { q: 'How do the AI agents work?', a: 'Each agent is specialized for one part of the project lifecycle — architecture, research, sprints, code review, docs, presentations, viva, and team coaching. They share context through the project digital twin.' },
    { q: 'Can faculty monitor all their students in one place?', a: 'Yes. Faculty and HOD dashboards show real-time progress, risk alerts, and AI-generated weekly reports across every assigned team.' },
    { q: 'Does it integrate with GitHub?', a: 'Fully. Link repositories to get commit analytics, PR tracking, contribution graphs, deployment status, and automatic AI code review on every pull request.' },
    { q: 'Is my data secure?', a: 'We use role-based access control, encrypted storage, audit logs, and rate limiting. Universities on Enterprise get SSO and dedicated compliance support.' },
    { q: 'Can recruiters really hire through the platform?', a: 'Yes. Recruiters browse verified portfolios, GitHub activity, innovation and AI skill scores, then schedule interviews directly — all with student consent.' },
  ];
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 sm:py-32 bg-app-subtle/40 border-y border-app-border">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading center eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-app-surface border border-app-border rounded-xl overflow-hidden">
              <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full flex items-center justify-between px-5 py-4 text-left">
                <span className="text-sm font-medium text-app-text">{f.q}</span>
                <motion.span animate={{ rotate: openIdx === i ? 45 : 0 }} className="text-app-subtle text-xl font-light">+</motion.span>
              </button>
              <motion.div initial={false} animate={{ height: openIdx === i ? 'auto' : 0, opacity: openIdx === i ? 1 : 0 }} className="overflow-hidden">
                <p className="px-5 pb-4 text-sm text-app-muted leading-relaxed">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="relative rounded-3xl gradient-primary p-10 sm:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">Ship your final year project like a startup</h2>
            <p className="text-white/80 mt-4 max-w-xl mx-auto">Join 12,400+ students and 240+ universities building the future of engineering projects with AI.</p>
            <Link to="/auth" className="inline-flex items-center gap-2 bg-white text-emerald-600 px-6 py-3.5 rounded-2xl font-semibold mt-8 hover:scale-105 transition-transform shadow-float">
              Get started free <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { title: 'Product', links: ['Features', 'AI Agents', 'Analytics', 'Pricing', 'Security'] },
    { title: 'Roles', links: ['Students', 'Faculty', 'HOD', 'Admin', 'Recruiters'] },
    { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact', 'Privacy'] },
    { title: 'Resources', links: ['Docs', 'API Reference', 'Community', 'Status', 'Changelog'] },
  ];
  return (
    <footer className="border-t border-app-border pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <Logo />
              <span className="font-display font-bold tracking-tight">ProjectSphere <span className="gradient-text">AI</span></span>
            </Link>
            <p className="text-sm text-app-muted max-w-xs leading-relaxed">The AI operating system for final year projects. From idea to IEEE paper, orchestrated by AI.</p>
            <div className="flex gap-2 mt-5">
              {['GitHub', 'LinkedIn', 'Twitter'].map((s) => (
                <a key={s} href="#" className="h-9 w-9 rounded-xl border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text hover:border-app-border-strong transition-colors text-[11px] font-medium">{s[0]}</a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-app-text mb-3">{c.title}</h4>
              <ul className="space-y-2">
                {c.links.map((l) => <li key={l}><a href="#" className="text-sm text-app-muted hover:text-app-text transition-colors">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-app-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-app-subtle">© 2026 ProjectSphere AI. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-app-subtle">
            <a href="#" className="hover:text-app-text">Terms</a>
            <a href="#" className="hover:text-app-text">Privacy</a>
            <a href="#" className="hover:text-app-text">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function colorBg(c: string) {
  const m: Record<string, string> = {
    emerald: 'bg-emerald-500/10', sky: 'bg-sky-500/10', amber: 'bg-amber-500/10',
    rose: 'bg-rose-500/10', violet: 'bg-violet-500/10', cyan: 'bg-cyan-500/10',
    indigo: 'bg-indigo-500/10', teal: 'bg-teal-500/10',
  };
  return m[c] ?? m.emerald;
}
function colorText(c: string) {
  const m: Record<string, string> = {
    emerald: 'text-emerald-500', sky: 'text-sky-500', amber: 'text-amber-500',
    rose: 'text-rose-500', violet: 'text-violet-500', cyan: 'text-cyan-500',
    indigo: 'text-indigo-500', teal: 'text-teal-500',
  };
  return m[c] ?? m.emerald;
}
