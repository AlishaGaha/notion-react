import React from 'react';
import { WorkspacePage } from '../../types/workspace';
import { Button } from '../ui/Button';

interface DocumentsViewProps {
  pages: WorkspacePage[];
  onSelectPage: (pageId: string) => void;
  onNewPage: () => void;
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({
  pages,
  onSelectPage,
  onNewPage
}) => {
  const templates = [
    { title: 'Project Roadmap', icon: '🗺️', desc: 'Gantt chart and milestones template' },
    { title: 'Meeting Notes & Agenda', icon: '📝', desc: 'Action item tracker and attendee list' },
    { title: 'Product Requirements (PRD)', icon: '📄', desc: 'Feature spec, user stories, and acceptance criteria' },
    { title: 'Engineering Playbook', icon: '⚙️', desc: 'Architecture specs, CI/CD, and code review standards' }
  ];

  return (
    <div className="w-full max-w-[800px] mx-auto px-4 md:px-margin-page py-10 pb-32 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">dashboard_customize</span>
            Templates & Gallery
          </h1>
          <p className="text-sm text-on-surface-variant">
            Pre-built layouts to kickstart your team docs and project workflows.
          </p>
        </div>
        <Button icon="add" onClick={onNewPage}>
          New Blank Page
        </Button>
      </div>

      {/* Templates Grid */}
      <div>
        <h3 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-3">
          Starter Templates
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {templates.map((t, idx) => (
            <div
              key={idx}
              onClick={onNewPage}
              className="p-4 bg-surface border border-outline-variant rounded-lg hover:bg-surface-container-low cursor-pointer transition-all shadow-2xs hover:shadow-sm group"
            >
              <div className="text-2xl mb-2">{t.icon}</div>
              <h4 className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">
                {t.title}
              </h4>
              <p className="text-xs text-on-surface-variant mt-1">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* All Pages Library */}
      <div>
        <h3 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-3">
          All Workspace Documents ({pages.length})
        </h3>
        <div className="bg-surface border border-outline-variant rounded-lg divide-y divide-outline-variant/30">
          {pages.map((p) => (
            <div
              key={p.id}
              onClick={() => onSelectPage(p.id)}
              className="p-3 hover:bg-surface-container-low cursor-pointer transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">
                  {p.isEmoji ? p.icon : <span className="material-symbols-outlined text-[20px] text-on-surface-variant">{p.icon}</span>}
                </span>
                <div>
                  <h4 className="font-semibold text-sm text-on-surface group-hover:text-primary transition-colors">
                    {p.title}
                  </h4>
                  {p.subtitle && <p className="text-xs text-on-surface-variant">{p.subtitle}</p>}
                </div>
              </div>
              <span className="text-xs text-on-surface-variant">{p.updatedAt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
