import React, { useState } from 'react';
import { WorkspacePage, UserProfile } from '../../types/workspace';
import { Avatar } from '../ui/Avatar';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface NavbarProps {
  page: WorkspacePage;
  user: UserProfile;
  onToggleMobileSidebar: () => void;
  onToggleFavorite: (pageId: string) => void;
  onSelectPage: (pageId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  page,
  user,
  onToggleMobileSidebar,
  onToggleFavorite,
  onSelectPage
}) => {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <header className="sticky top-0 z-10 bg-surface dark:bg-surface text-on-surface font-label-md text-label-md w-full flex justify-between items-center h-12 px-4 border-b border-outline-variant dark:border-outline-variant shrink-0 select-none">
        {/* Left Side: Mobile Menu & Breadcrumbs */}
        <div className="flex items-center gap-2 overflow-hidden min-w-0">
          <button 
            onClick={onToggleMobileSidebar}
            className="md:hidden p-1.5 rounded hover:bg-surface-container-low text-on-surface-variant transition-colors"
            aria-label="Toggle navigation drawer"
          >
            <span className="material-symbols-outlined text-[20px]">menu</span>
          </button>

          <span 
            onClick={() => onSelectPage('dashboard')}
            className="font-bold text-base text-on-surface hover:text-primary cursor-pointer transition-colors shrink-0"
          >
            Acme Docs
          </span>

          <div className="h-4 w-px bg-outline-variant mx-1 hidden sm:block shrink-0" />

          <nav className="hidden sm:flex items-center gap-1 text-on-surface-variant truncate">
            {page.breadcrumbs.map((crumb, idx) => {
              const isLast = idx === page.breadcrumbs.length - 1;
              return (
                <React.Fragment key={idx}>
                  <span 
                    className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                      isLast 
                        ? 'text-primary font-bold hover:bg-surface-container-low' 
                        : 'hover:text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    {crumb}
                  </span>
                  {!isLast && (
                    <span className="material-symbols-outlined text-[14px] text-outline-variant shrink-0">
                      chevron_right
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        {/* Right Side: Actions & Profile */}
        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          {/* Action icons */}
          <div className="flex items-center">
            <button 
              onClick={() => onSelectPage('dashboard')}
              className="p-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all cursor-pointer active:scale-95"
              title="Page history"
            >
              <span className="material-symbols-outlined text-[18px]">history</span>
            </button>
            <button 
              onClick={() => onToggleFavorite(page.id)}
              className={`p-1.5 rounded transition-all cursor-pointer active:scale-95 ${
                page.favorite ? 'text-amber-500' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
              }`}
              title={page.favorite ? "Unstar page" : "Star page"}
            >
              <span className={`material-symbols-outlined text-[18px] ${page.favorite ? 'fill-1' : ''}`}>
                star
              </span>
            </button>
            <button 
              onClick={() => setIsShareOpen(true)}
              className="p-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all cursor-pointer active:scale-95"
              title="More options"
            >
              <span className="material-symbols-outlined text-[18px]">more_horiz</span>
            </button>
          </div>

          <div className="h-4 w-px bg-outline-variant mx-1 hidden sm:block" />

          {/* Action buttons */}
          <button 
            onClick={() => onToggleFavorite(page.id)}
            className={`hidden sm:block px-3 py-1 rounded font-medium text-xs transition-all cursor-pointer active:scale-95 ${
              page.favorite 
                ? 'bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-900/30 dark:text-amber-300' 
                : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
            }`}
          >
            {page.favorite ? '★ Favorited' : 'Favorite'}
          </button>

          <button 
            onClick={() => setIsShareOpen(true)}
            className="px-3 py-1 bg-primary text-on-primary hover:bg-surface-tint rounded font-medium text-xs transition-all shadow-2xs cursor-pointer active:scale-95"
          >
            Share
          </button>

          {/* Profile Picture */}
          <div 
            onClick={() => onSelectPage('profile')}
            className="ml-1 cursor-pointer hover:opacity-80 transition-opacity"
            title="User Profile"
          >
            <Avatar 
              src={user.avatar} 
              name={user.name} 
              size="sm" 
            />
          </div>
        </div>
      </header>

      {/* Share Modal */}
      <Modal 
        isOpen={isShareOpen} 
        onClose={() => setIsShareOpen(false)}
        title={`Share "${page.title}"`}
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-sm text-on-surface-variant">
            Anyone with workspace access can view and edit this document.
          </p>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={window.location.href}
              className="w-full px-3 py-1.5 text-xs bg-surface border border-outline-variant rounded text-on-surface font-mono"
            />
            <Button size="sm" onClick={handleCopyLink}>
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>

          <div className="border-t border-outline-variant/30 pt-3">
            <h4 className="text-xs font-semibold text-on-surface-variant uppercase mb-2">
              Workspace Members
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Avatar src={user.avatar} name={user.name} size="xs" />
                  <span className="font-medium text-on-surface">{user.name} (You)</span>
                </div>
                <span className="text-on-surface-variant">Workspace Owner</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Avatar name="Sarah Jenk" size="xs" />
                  <span className="font-medium text-on-surface">Sarah Jenk</span>
                </div>
                <span className="text-on-surface-variant">Full Access</span>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
