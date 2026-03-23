export type BugStatus = 'open' | 'in-progress' | 'resolved' | 'closed';
export type BugPriority = 'critical' | 'high' | 'medium' | 'low';
export type BugSeverity = 'blocker' | 'major' | 'minor' | 'trivial';
export type BugType = 'bug' | 'feature' | 'improvement' | 'task';

export interface Bug {
  id: string;
  title: string;
  description: string;
  stepsToReproduce: string;
  expectedResult: string;
  actualResult: string;
  status: BugStatus;
  priority: BugPriority;
  severity: BugSeverity;
  type: BugType;
  project: string;
  assignee: string;
  reporter: string;
  environment: string;
  browser: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  comments: BugComment[];
}

export interface BugComment {
  id: string;
  author: string;
  text: string;
  createdAt: Date;
}

export interface BugStats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
  closed: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
}
