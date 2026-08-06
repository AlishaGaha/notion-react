export type PageType = 
  | 'project-tracker'
  | 'company-wiki'
  | 'getting-started'
  | 'meeting-notes'
  | 'dashboard'
  | 'documents'
  | 'notes'
  | 'projects'
  | 'calendar'
  | 'tasks'
  | 'ai-assistant'
  | 'settings'
  | 'profile';

export type Category = 'workspace' | 'favorites' | 'resources';

export interface WorkspacePage {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  isEmoji?: boolean;
  category: Category;
  type: PageType;
  breadcrumbs: string[];
  favorite: boolean;
  updatedAt: string;
}

export interface ProjectRow {
  id: string;
  name: string;
  status: 'In Progress' | 'Backlog' | 'Done' | 'In Review';
  priority: 'High' | 'Medium' | 'Low';
  owner: {
    name: string;
    avatar?: string;
    initials?: string;
  };
  timeline: string;
  isCompleted?: boolean;
}

export interface MeetingNoteRow {
  id: string;
  name: string;
  date: string;
  type: 'Internal' | 'Planning' | 'Review' | 'External';
  participants: {
    name: string;
    avatar?: string;
    initials?: string;
  }[];
}

export interface DepartmentCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  pageCount: number;
}

export interface OnboardingTask {
  id: string;
  label: string;
  completed: boolean;
}

export interface WorkspaceTask {
  id: string;
  title: string;
  project: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'High' | 'Medium' | 'Low';
  assignee: {
    name: string;
    avatar?: string;
  };
  dueDate: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'meeting' | 'deadline' | 'review' | 'release';
  location?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  workspaceName: string;
  plan: string;
  avatar: string;
  role: string;
  darkTheme: boolean;
}

export interface DocumentBlock {
  id: string;
  type: 'h1' | 'h2' | 'h3' | 'paragraph' | 'callout' | 'checklist' | 'quote' | 'code';
  content: string;
  checked?: boolean;
}
