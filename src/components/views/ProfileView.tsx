import React, { useState } from 'react';
import { UserProfile } from '../../types/workspace';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface ProfileViewProps {
  user: UserProfile;
  onUpdateUser: (updates: Partial<UserProfile>) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdateUser }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [title, setTitle] = useState(user.title);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ name, email, title });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="w-full max-w-[800px] mx-auto px-4 md:px-margin-page py-10 pb-32 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">account_circle</span>
          User Profile
        </h1>
        <p className="text-sm text-on-surface-variant">
          Manage your personal details, avatar, and notification settings.
        </p>
      </div>

      <div className="bg-surface border border-outline-variant rounded-lg p-6 space-y-6">
        <div className="flex items-center gap-4 pb-4 border-b border-outline-variant/30">
          <Avatar src={user.avatar} name={user.name} size="lg" />
          <div>
            <h2 className="font-bold text-lg text-on-surface">{user.name}</h2>
            <p className="text-xs text-on-surface-variant">{user.title} • {user.email}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit">
              Update Profile
            </Button>
            {isSaved && (
              <span className="text-xs font-semibold text-green-600">
                ✓ Profile updated successfully!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
