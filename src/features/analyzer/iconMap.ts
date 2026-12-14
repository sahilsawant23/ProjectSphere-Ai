import {
  LayoutDashboard, Cpu, Plane, Blocks, TrendingUp, Network, Sparkles,
  Layers, Box, RefreshCw, Monitor, Server, Database, Brain, Cloud,
  Rocket, Package, ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  LayoutDashboard, Cpu, Plane, Blocks, TrendingUp, Network, Sparkles,
  Layers, Box, RefreshCw, Monitor, Server, Database, Brain, Cloud,
  Rocket, Package, ShieldCheck,
};

export function analyzerIcon(name: string): LucideIcon {
  return MAP[name] ?? Sparkles;
}
