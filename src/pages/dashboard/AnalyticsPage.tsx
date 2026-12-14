import { motion } from 'framer-motion';
import {
  TrendingUp, Zap, Target, AlertTriangle, Activity, Gauge,
} from 'lucide-react';
import { Card, StatCard, Badge } from '@/components/ui';
import {
  projectProgress, commitActivity, departmentDist, innovationTrend,
} from '@/data/dashboard';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid,
} from 'recharts';

const tooltipStyle = {
  background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))',
  borderRadius: 12, fontSize: 12, color: 'rgb(var(--text))', padding: '8px 12px',
  boxShadow: '0 8px 24px rgb(0 0 0 / 0.12)',
};

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display tracking-tight">Analytics</h2>
        <p className="text-app-muted text-sm">AI-powered insights across your project and department.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Project Completion" value="88%" trend={11} icon={Target} accent="emerald" delay={0} />
        <StatCard label="Innovation Score" value="91" trend={8} icon={Zap} accent="sky" delay={0.06} />
        <StatCard label="Code Quality" value="A+" sub="92/100" trend={5} icon={Activity} accent="violet" delay={0.12} />
        <StatCard label="Risk Level" value="Low" sub="2 active alerts" icon={AlertTriangle} accent="amber" delay={0.18} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-5" delay={0.2}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold font-display text-app-text">Progress vs Plan</h3>
              <p className="text-xs text-app-subtle">Monthly completion trajectory</p>
            </div>
            <Badge color="emerald">+11% ahead</Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={projectProgress}>
              <defs>
                <linearGradient id="av1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.4} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                <linearGradient id="av2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.3} /><stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" vertical={false} />
              <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2.5} fill="url(#av1)" name="Actual" />
              <Area type="monotone" dataKey="value2" stroke="#0ea5e9" strokeWidth={2} fill="url(#av2)" name="Planned" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5" delay={0.26}>
          <h3 className="font-semibold font-display text-app-text mb-1">Department Distribution</h3>
          <p className="text-xs text-app-subtle mb-3">Active projects</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={departmentDist} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {departmentDist.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {departmentDist.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-[12px]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                <span className="text-app-muted flex-1">{d.name}</span>
                <span className="text-app-text font-medium">{d.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5" delay={0.3}>
          <h3 className="font-semibold font-display text-app-text mb-1">Weekly Commit Activity</h3>
          <p className="text-xs text-app-subtle mb-3">Contributions across the team</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={commitActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" vertical={false} />
              <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgb(var(--border) / 0.3)' }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5" delay={0.36}>
          <h3 className="font-semibold font-display text-app-text mb-1">Innovation Score Trend</h3>
          <p className="text-xs text-app-subtle mb-3">8-week progression</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={innovationTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" vertical={false} />
              <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={2.5} dot={{ fill: '#0ea5e9', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Risk & predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5" delay={0.4}>
          <div className="flex items-center gap-2 mb-3"><Gauge size={16} className="text-emerald-500" /><h3 className="font-semibold font-display text-app-text">Deadline Prediction</h3></div>
          <div className="text-3xl font-bold font-display text-emerald-500">94%</div>
          <p className="text-[12px] text-app-muted mt-1">Likelihood of on-time delivery</p>
          <div className="h-2 bg-app-surface-2 rounded-full mt-3 overflow-hidden"><div className="h-full bg-emerald-500 rounded-full" style={{ width: '94%' }} /></div>
        </Card>
        <Card className="p-5" delay={0.44}>
          <div className="flex items-center gap-2 mb-3"><AlertTriangle size={16} className="text-amber-500" /><h3 className="font-semibold font-display text-app-text">Team Conflict Risk</h3></div>
          <div className="text-3xl font-bold font-display text-amber-500">Low</div>
          <p className="text-[12px] text-app-muted mt-1">1 minor imbalance detected</p>
          <div className="h-2 bg-app-surface-2 rounded-full mt-3 overflow-hidden"><div className="h-full bg-amber-500 rounded-full" style={{ width: '22%' }} /></div>
        </Card>
        <Card className="p-5" delay={0.48}>
          <div className="flex items-center gap-2 mb-3"><TrendingUp size={16} className="text-sky-500" /><h3 className="font-semibold font-display text-app-text">Industry Readiness</h3></div>
          <div className="text-3xl font-bold font-display text-sky-500">87%</div>
          <p className="text-[12px] text-app-muted mt-1">Job-ready probability</p>
          <div className="h-2 bg-app-surface-2 rounded-full mt-3 overflow-hidden"><div className="h-full bg-sky-500 rounded-full" style={{ width: '87%' }} /></div>
        </Card>
      </div>
    </div>
  );
}
