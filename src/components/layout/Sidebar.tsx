import React from 'react';
import { WorkspacePage, UserProfile } from '../../types/workspace';

interface SidebarProps {
  currentPageId: string;
  pages: WorkspacePage[];
  user: UserProfile;
  onSelectPage: (pageId: string) => void;
  onOpenSearch: () => void;
  onNewPage: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPageId,
  pages,
  user,
  onSelectPage,
  onOpenSearch,
  onNewPage,
  isOpenMobile,
  onCloseMobile
}) => {
  const favorites = pages.filter(p => p.favorite);

  const sidebarContent = (
    <aside className="w-[240px] bg-surface-container-low dark:bg-surface-container-lowest text-on-surface font-body-md text-body-md h-full flex flex-col border-r border-outline-variant dark:border-outline-variant shrink-0 select-none">
      {/* Workspace Header */}
      <div 
        onClick={() => onSelectPage('dashboard')}
        className="p-4 flex items-center gap-3 cursor-pointer hover:bg-surface-container-high transition-colors group"
      >
        <div className="w-8 h-8 rounded overflow-hidden bg-surface-container-highest shrink-0 border border-outline-variant/30">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3sLG-8Zj7XM4U0pxOQzabrjoVMlrWY81DFIuAjjY0M4DoCcrDg-QnGSka7Kdj943pIdxCSrAvxI4ltQbKoBfPmdwNRcib28HyNi3YE3ka76IkoFNKb3u90AeT_qVGSxiSToicho8lSo8CZnK9vSzhyryKXgMeRrDFezdXZlR7NuIDuf2qZNJx0zzoi8kN6bWr6ZYyTcLnv6e-zhQrDpnu6icuXAi8bUtKJX5uXchrcXWSff8riXhD"
            alt="Workspace Logo"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col min-w-0 flex-1">
          <span className="font-bold text-sm text-on-surface truncate leading-snug">
            {user.workspaceName}
          </span>
          <span className="text-[11px] text-on-surface-variant truncate">
            {user.plan}
          </span>
        </div>
        <span className="material-symbols-outlined text-on-surface-variant text-sm group-hover:bg-surface-container-highest rounded p-1 transition-colors">
          unfold_more
        </span>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 flex flex-col gap-1">
        <button
          onClick={() => {
            onOpenSearch();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-highest transition-colors cursor-pointer text-left group"
        >
          <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
            search
          </span>
          <span className="font-medium text-sm">Search</span>
        </button>

        <button
          onClick={() => {
            onSelectPage('dashboard');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
            currentPageId === 'dashboard'
              ? 'bg-surface-container-highest text-on-surface font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
            notifications
          </span>
          <span className="font-medium text-sm">Updates</span>
        </button>

        <button
          onClick={() => {
            onSelectPage('settings');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
            currentPageId === 'settings'
              ? 'bg-surface-container-highest text-on-surface font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
            settings
          </span>
          <span className="font-medium text-sm">Settings</span>
        </button>

        {/* Workspace Title & Page links */}
        <div className="mt-4 mb-1 px-3 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
          Workspace
        </div>

        <button
          onClick={() => {
            onSelectPage('getting-started');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
            currentPageId === 'getting-started'
              ? 'bg-surface-container-highest text-on-surface font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
            grid_view
          </span>
          <span className="font-medium text-sm">Workspace</span>
        </button>

        <button
          onClick={() => {
            onNewPage();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer text-left group mt-0.5"
        >
          <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
            add
          </span>
          <span className="font-medium text-sm">New Page</span>
        </button>

        {/* Favorites section */}
        {favorites.length > 0 && (
          <>
            <div className="mt-5 mb-1 px-3 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
              Favorites
            </div>
            {favorites.map((fav) => (
              <button
                key={fav.id}
                onClick={() => {
                  onSelectPage(fav.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
                  currentPageId === fav.id
                    ? 'bg-surface-container-highest text-on-surface font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="text-[18px] shrink-0">
                  {fav.isEmoji ? (
                    fav.icon
                  ) : (
                    <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
                      {fav.icon}
                    </span>
                  )}
                </span>
                <span className="font-medium text-sm truncate">{fav.title}</span>
              </button>
            ))}
          </>
        )}

        {/* Workspace Views */}
        <div className="mt-5 mb-1 px-3 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
          Views & Apps
        </div>

        <button
          onClick={() => {
            onSelectPage('project-tracker');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
            currentPageId === 'project-tracker'
              ? 'bg-surface-container-highest text-on-surface font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] text-primary">
            table_chart
          </span>
          <span className="font-medium text-sm">Project Tracker</span>
        </button>

        <button
          onClick={() => {
            onSelectPage('meeting-notes');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
            currentPageId === 'meeting-notes'
              ? 'bg-surface-container-highest text-on-surface font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] text-tertiary">
            event_note
          </span>
          <span className="font-medium text-sm">Meeting Notes</span>
        </button>

        <button
          onClick={() => {
            onSelectPage('tasks');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
            currentPageId === 'tasks'
              ? 'bg-surface-container-highest text-on-surface font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] text-secondary">
            check_box
          </span>
          <span className="font-medium text-sm">Tasks & Board</span>
        </button>

        <button
          onClick={() => {
            onSelectPage('calendar');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
            currentPageId === 'calendar'
              ? 'bg-surface-container-highest text-on-surface font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] text-primary">
            calendar_month
          </span>
          <span className="font-medium text-sm">Calendar</span>
        </button>

        <button
          onClick={() => {
            onSelectPage('ai-assistant');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors cursor-pointer text-left group ${
            currentPageId === 'ai-assistant'
              ? 'bg-surface-container-highest text-on-surface font-semibold'
              : 'text-on-surface-variant hover:bg-surface-container-high'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] text-purple-600 animate-pulse">
            auto_awesome
          </span>
          <span className="font-medium text-sm text-purple-700 dark:text-purple-300">AI Assistant</span>
        </button>
      </nav>

      {/* Footer Nav Links */}
      <div className="mt-auto p-2 border-t border-outline-variant/30 flex flex-col gap-1">
        <button
          onClick={() => {
            onSelectPage('documents');
            onCloseMobile();
          }}
          className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer text-left group"
        >
          <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
            dashboard_customize
          </span>
          <span className="font-medium text-sm">Templates</span>
        </button>

        <button
          onClick={() => {
            onSelectPage('dashboard');
            onCloseMobile();
          }}
          className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer text-left group"
        >
          <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
            file_download
          </span>
          <span className="font-medium text-sm">Import</span>
        </button>

        <button
          onClick={() => {
            onSelectPage('settings');
            onCloseMobile();
          }}
          className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer text-left group"
        >
          <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">
            delete
          </span>
          <span className="font-medium text-sm">Trash</span>
        </button>

        <div className="mt-2 px-1">
          <button
            onClick={() => {
              onSelectPage('profile');
              onCloseMobile();
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded bg-surface border border-outline-variant hover:bg-surface-container-high transition-colors text-on-surface font-medium text-xs cursor-pointer active:scale-95 shadow-2xs"
          >
            <span>Upgrade to Pro</span>
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <div className="hidden md:block h-screen fixed left-0 top-0 z-20">
        {sidebarContent}
      </div>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-xs" 
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
