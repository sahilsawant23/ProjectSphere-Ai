import {
  Compass, BookOpen, KanbanSquare, GitPullRequest, FileText, Presentation, Mic, Users,
  type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  Compass, BookOpen, KanbanSquare, GitPullRequest, FileText, Presentation, Mic, Users,
};

export function agentIcon(name: string): LucideIcon {
  return map[name] ?? Compass;
}
