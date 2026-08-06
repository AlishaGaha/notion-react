import React, { useState } from 'react';
import { OnboardingTask } from '../../types/workspace';
import { Button } from '../ui/Button';

interface GettingStartedViewProps {
  tasks: OnboardingTask[];
  onToggleTask: (id: string) => void;
  onSelectPage: (pageId: string) => void;
}

export const GettingStartedView: React.FC<GettingStartedViewProps> = ({
  tasks,
  onToggleTask,
  onSelectPage
}) => {
  const [welcomeText, setWelcomeText] = useState(
    'Welcome to your new workspace. This is a blank canvas designed to adapt to your workflow. Start typing to create text, or use the menu commands to add different types of blocks like checklists, images, and databases.'
  );

  return (
    <div className="w-full max-w-[content-max-width] mx-auto px-4 md:px-margin-page py-12 md:py-20 pb-32">
      {/* Page Header Block */}
      <div className="mb-stack-gap flex flex-col gap-2 group relative">
        <div className="absolute -left-8 top-2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex items-center justify-center p-1 hover:bg-surface-container-low rounded">
          <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
        </div>
        <div className="text-[72px] leading-none mb-4 select-none">👋</div>
        <h1 className="font-h1 text-h1-mobile md:text-h1 text-on-surface outline-none">
          Getting Started
        </h1>
      </div>

      {/* Text Block: Introduction */}
      <div className="mb-stack-gap group relative">
        <div className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex items-center justify-center p-1 hover:bg-surface-container-low rounded">
          <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
        </div>
        <textarea
          value={welcomeText}
          onChange={(e) => setWelcomeText(e.target.value)}
          rows={3}
          className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl outline-none bg-transparent border-none resize-none w-full focus:ring-1 focus:ring-primary/30 p-1 rounded"
        />
      </div>

      <div className="h-6" />

      {/* Bento Grid / Actionable Blocks Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Callout Block */}
        <div className="col-span-1 md:col-span-2 group relative">
          <div className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex items-center justify-center p-1 hover:bg-surface-container-low rounded">
            <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
          </div>
          <div className="bg-surface-container-low rounded-lg p-4 flex gap-4 items-start border border-outline-variant/50 shadow-2xs">
            <div className="text-xl shrink-0 mt-0.5">💡</div>
            <div className="flex flex-col gap-1 w-full">
              <h3 className="font-label-md text-label-md text-on-surface font-semibold text-base">
                Pro Tip: The Slash Command
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed">
                Type <code className="font-code-sm text-code-sm bg-surface-container px-1.5 py-0.5 rounded border border-outline-variant/50">/</code> anywhere on a new line to quickly open the block menu and insert headers, lists, or media without lifting your hands from the keyboard.
              </p>
            </div>
          </div>
        </div>

        {/* Checklist Block */}
        <div className="col-span-1 group relative">
          <div className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex items-center justify-center p-1 hover:bg-surface-container-low rounded">
            <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
          </div>
          <div className="h-full border border-outline-variant/30 rounded-lg p-5 bg-surface hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-[20px]">
                check_box
              </span>
              <h3 className="font-label-md text-label-md text-on-surface font-semibold text-base">
                Onboarding Tasks
              </h3>
            </div>
            <div className="flex flex-col gap-gutter-block">
              {tasks.map((t) => (
                <div key={t.id} className="flex items-start gap-3 py-1.5 group/item">
                  <input
                    type="checkbox"
                    id={t.id}
                    checked={t.completed}
                    onChange={() => onToggleTask(t.id)}
                    className="mt-1 w-4 h-4 rounded border-outline text-primary focus:ring-primary focus:ring-offset-0 bg-transparent cursor-pointer transition-colors accent-primary"
                  />
                  <label
                    htmlFor={t.id}
                    className={`font-body-md text-body-md text-on-surface cursor-pointer select-none text-sm ${
                      t.completed ? 'line-through text-on-surface-variant opacity-70' : ''
                    }`}
                  >
                    {t.label}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Explore Block */}
        <div className="col-span-1 group relative">
          <div className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex items-center justify-center p-1 hover:bg-surface-container-low rounded">
            <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
          </div>
          <div className="h-full border border-outline-variant/30 rounded-lg p-5 bg-surface hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  explore
                </span>
                <h3 className="font-label-md text-label-md text-on-surface font-semibold text-base">
                  Explore Templates
                </h3>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-6 leading-relaxed">
                Not sure where to start? Browse our gallery of pre-built templates for project management, meeting notes, and knowledge bases.
              </p>
            </div>
            <div>
              <Button
                variant="primary"
                onClick={() => onSelectPage('documents')}
              >
                Browse Gallery
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
