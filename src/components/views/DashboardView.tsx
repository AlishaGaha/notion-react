import React from 'react';
import { WorkspacePage, ProjectRow, MeetingNoteRow, UserProfile } from '../../types/workspace';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

interface DashboardViewProps {
  user: UserProfile;
  pages: WorkspacePage[];
  projects: ProjectRow[];
  meetingNotes: MeetingNoteRow[];
  onSelectPage: (pageId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  pages,
  projects,
  meetingNotes,
  onSelectPage
}) => {
  return (
    <div className="w-full max-w-[900px] mx-auto px-4 md:px-margin-page py-10 pb-32 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-surface-container-low border border-outline-variant/40 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-4">
          <Avatar src={user.avatar} name={user.name} size="lg" />
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-on-surface">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-sm text-on-surface-variant">
              Here is what's happening in <span className="font-semibold">{user.workspaceName}</span> today.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            icon="auto_awesome"
            onClick={() => onSelectPage('ai-assistant')}
          >
            Ask AI
          </Button>
          <Button 
            variant="primary" 
            size="sm" 
            icon="add"
            onClick={() => onSelectPage('project-tracker')}
          >
            New Project
          </Button>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div>
        <h2 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-3">
          Quick Workspaces
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => onSelectPage('project-tracker')}
            className="p-4 bg-surface border border-outline-variant rounded-lg hover:bg-surface-container-low cursor-pointer transition-all shadow-2xs hover:shadow-sm group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="material-symbols-outlined text-primary text-[24px]">table_chart</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                {projects.length} rows
              </span>
            </div>
            <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
              Project Tracker
            </h3>
            <p className="text-xs text-on-surface-variant line-clamp-1">
              Active initiatives & deadlines
            </p>
          </div>

          <div
            onClick={() => onSelectPage('company-wiki')}
            className="p-4 bg-surface border border-outline-variant rounded-lg hover:bg-surface-container-low cursor-pointer transition-all shadow-2xs hover:shadow-sm group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[24px]">📚</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                4 hubs
              </span>
            </div>
            <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
              Company Wiki
            </h3>
            <p className="text-xs text-on-surface-variant line-clamp-1">
              Knowledge & department guides
            </p>
          </div>

          <div
            onClick={() => onSelectPage('meeting-notes')}
            className="p-4 bg-surface border border-outline-variant rounded-lg hover:bg-surface-container-low cursor-pointer transition-all shadow-2xs hover:shadow-sm group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[24px]">📅</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                {meetingNotes.length} notes
              </span>
            </div>
            <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
              Meeting Notes
            </h3>
            <p className="text-xs text-on-surface-variant line-clamp-1">
              Team syncs & client calls
            </p>
          </div>

          <div
            onClick={() => onSelectPage('getting-started')}
            className="p-4 bg-surface border border-outline-variant rounded-lg hover:bg-surface-container-low cursor-pointer transition-all shadow-2xs hover:shadow-sm group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[24px]">👋</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                Guide
              </span>
            </div>
            <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
              Getting Started
            </h3>
            <p className="text-xs text-on-surface-variant line-clamp-1">
              Workspace onboarding
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Recent Pages & Active Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Pages */}
        <div className="bg-surface border border-outline-variant rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-on-surface text-base flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">schedule</span>
              Recent Documents
            </h3>
          </div>
          <div className="space-y-2">
            {pages.slice(0, 4).map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectPage(p.id)}
                className="p-2.5 rounded hover:bg-surface-container-low cursor-pointer transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">
                    {p.isEmoji ? p.icon : <span className="material-symbols-outlined text-[18px] text-on-surface-variant">{p.icon}</span>}
                  </span>
                  <span className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors">
                    {p.title}
                  </span>
                </div>
                <span className="text-xs text-on-surface-variant">{p.updatedAt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Projects Overview */}
        <div className="bg-surface border border-outline-variant rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-on-surface text-base flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">assignment</span>
              Active Projects Overview
            </h3>
            <button
              onClick={() => onSelectPage('project-tracker')}
              className="text-xs text-primary font-medium hover:underline"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onSelectPage('project-tracker')}
                className="p-3 rounded border border-outline-variant/30 hover:bg-surface-container-low cursor-pointer transition-colors flex items-center justify-between"
              >
                <div>
                  <h4 className="text-sm font-semibold text-on-surface">{proj.name}</h4>
                  <p className="text-xs text-on-surface-variant">Owner: {proj.owner.name} • {proj.timeline}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                  proj.status === 'In Progress' ? 'bg-secondary-fixed text-on-secondary-fixed' :
                  proj.status === 'Done' ? 'bg-surface-variant text-on-surface-variant' : 'bg-surface-container-highest'
                }`}>
                  {proj.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
