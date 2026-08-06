import React, { useState } from 'react';
import { UserProfile } from '../../types/workspace';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface SettingsViewProps {
  user: UserProfile;
  onUpdateUser: (updates: Partial<UserProfile>) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ user, onUpdateUser }) => {
  const [workspaceName, setWorkspaceName] = useState(user.workspaceName);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ workspaceName });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="w-full max-w-[800px] mx-auto px-4 md:px-margin-page py-10 pb-32 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">settings</span>
          Workspace Settings
        </h1>
        <p className="text-sm text-on-surface-variant">
          Manage your organization preferences, subscription, and member permissions.
        </p>
      </div>

      <div className="bg-surface border border-outline-variant rounded-lg p-6 space-y-6">
        <form onSubmit={handleSave} className="space-y-4">
          <h3 className="font-bold text-base text-on-surface border-b border-outline-variant/30 pb-2">
            General Configuration
          </h3>

          <Input
            label="Workspace Name"
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
          />

          <div>
            <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block mb-1">
              Current Subscription
            </label>
            <div className="p-3 bg-surface-container-low rounded border border-outline-variant/40 flex items-center justify-between">
              <div>
                <span className="font-bold text-sm text-on-surface">{user.plan}</span>
                <p className="text-xs text-on-surface-variant">Unlimited pages, AI assistant access, and team collaboration.</p>
              </div>
              <Button size="sm" variant="outline">Upgrade Plan</Button>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit">
              Save Changes
            </Button>
            {isSaved && (
              <span className="text-xs font-semibold text-green-600">
                ✓ Settings saved successfully!
              </span>
            )}
          </div>
        </form>

        <div className="border-t border-outline-variant/30 pt-4 space-y-3">
          <h3 className="font-bold text-base text-on-surface">Team Members</h3>
          <div className="space-y-2">
            <div className="p-3 bg-surface-container-lowest rounded border border-outline-variant/40 flex items-center justify-between text-sm">
              <div>
                <span className="font-semibold text-on-surface">{user.name}</span>
                <span className="text-xs text-on-surface-variant block">{user.email}</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-medium">
                Owner
              </span>
            </div>
            <div className="p-3 bg-surface-container-lowest rounded border border-outline-variant/40 flex items-center justify-between text-sm">
              <div>
                <span className="font-semibold text-on-surface">Sarah Jenk</span>
                <span className="text-xs text-on-surface-variant block">sarah@acme.co</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-medium">
                Admin
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
