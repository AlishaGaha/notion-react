import React, { useState, useEffect } from 'react';
import { WorkspacePage, ProjectRow, MeetingNoteRow } from '../../types/workspace';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  pages: WorkspacePage[];
  projects: ProjectRow[];
  meetingNotes: MeetingNoteRow[];
  onSelectPage: (pageId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  pages,
  projects,
  meetingNotes,
  onSelectPage
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredPages = pages.filter(p => 
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    (p.subtitle && p.subtitle.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.status.toLowerCase().includes(query.toLowerCase())
  );

  const filteredNotes = meetingNotes.filter(n => 
    n.name.toLowerCase().includes(query.toLowerCase()) ||
    n.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/40 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} />
      
      <div className="relative w-full max-w-xl bg-surface-container-lowest border border-outline-variant rounded-lg shadow-2xl overflow-hidden z-10 flex flex-col max-h-[70vh]">
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-outline-variant/40 bg-surface">
          <span className="material-symbols-outlined text-primary text-[20px]">search</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search workspace, documents, notes, projects..."
            className="w-full bg-transparent border-none outline-none text-on-surface text-base placeholder:text-on-surface-variant/60"
            autoFocus
          />
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-container border border-outline-variant/40 text-on-surface-variant">
            ESC
          </span>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-2 space-y-4">
          {/* Pages */}
          {filteredPages.length > 0 && (
            <div>
              <div className="px-3 py-1 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                Pages & Documents
              </div>
              <div className="mt-1 space-y-0.5">
                {filteredPages.map((page) => (
                  <div
                    key={page.id}
                    onClick={() => {
                      onSelectPage(page.id);
                      onClose();
                    }}
                    className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-surface-container-low cursor-pointer transition-colors group"
                  >
                    <span className="text-[18px]">
                      {page.isEmoji ? page.icon : <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:text-primary">{page.icon}</span>}
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="font-medium text-sm text-on-surface truncate">{page.title}</span>
                      {page.subtitle && (
                        <span className="text-xs text-on-surface-variant truncate">{page.subtitle}</span>
                      )}
                    </div>
                    <span className="text-xs text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity">
                      Open
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="px-3 py-1 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                Projects
              </div>
              <div className="mt-1 space-y-0.5">
                {filteredProjects.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => {
                      onSelectPage('project-tracker');
                      onClose();
                    }}
                    className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-surface-container-low cursor-pointer transition-colors group"
                  >
                    <span className="material-symbols-outlined text-[18px] text-primary">grid_view</span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="font-medium text-sm text-on-surface truncate">{proj.name}</span>
                      <span className="text-xs text-on-surface-variant">Owner: {proj.owner.name} • {proj.timeline}</span>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed">
                      {proj.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Meeting Notes */}
          {filteredNotes.length > 0 && (
            <div>
              <div className="px-3 py-1 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                Meeting Notes
              </div>
              <div className="mt-1 space-y-0.5">
                {filteredNotes.map((note) => (
                  <div
                    key={note.id}
                    onClick={() => {
                      onSelectPage('meeting-notes');
                      onClose();
                    }}
                    className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-surface-container-low cursor-pointer transition-colors group"
                  >
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">description</span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="font-medium text-sm text-on-surface truncate">{note.name}</span>
                      <span className="text-xs text-on-surface-variant">{note.date} • {note.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredPages.length === 0 && filteredProjects.length === 0 && filteredNotes.length === 0 && (
            <div className="py-8 text-center text-on-surface-variant text-sm">
              No matching pages or notes found for "{query}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
