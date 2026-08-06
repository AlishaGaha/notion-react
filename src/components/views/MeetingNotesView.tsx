import React, { useState } from 'react';
import { MeetingNoteRow } from '../../types/workspace';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';

interface MeetingNotesViewProps {
  notes: MeetingNoteRow[];
  onAddNote: (note: Omit<MeetingNoteRow, 'id'>) => void;
  onDeleteNote: (id: string) => void;
}

export const MeetingNotesView: React.FC<MeetingNotesViewProps> = ({
  notes,
  onAddNote,
  onDeleteNote
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Note state
  const [newName, setNewName] = useState('');
  const [newDate, setNewDate] = useState('Oct 28, 2023');
  const [newType, setNewType] = useState<'Internal' | 'Planning' | 'Review' | 'External'>('Internal');
  const [participantInput, setParticipantInput] = useState('Sarah Jenk, Alex Chen');

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const participantsList = participantInput.split(',').map(p => ({
      name: p.trim()
    })).filter(p => p.name);

    onAddNote({
      name: newName,
      date: newDate,
      type: newType,
      participants: participantsList.length ? participantsList : [{ name: 'Alisha Gaha' }]
    });

    setNewName('');
    setIsAddModalOpen(false);
  };

  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          n.participants.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = filterType === 'all' || n.type === filterType;
    return matchesSearch && matchesType;
  });

  const getTypeBadge = (type: MeetingNoteRow['type']) => {
    switch (type) {
      case 'Internal':
        return <Badge variant="blue">Internal</Badge>;
      case 'Planning':
        return <Badge variant="orange">Planning</Badge>;
      case 'Review':
        return <Badge variant="green">Review</Badge>;
      case 'External':
        return <Badge variant="gray">External</Badge>;
    }
  };

  return (
    <div className="w-full max-w-[900px] mx-auto px-4 md:px-margin-page py-12 pb-32">
      {/* Hero Section */}
      <div className="mb-stack-gap flex flex-col gap-4">
        <div className="text-[72px] leading-none select-none">📅</div>
        <h1 className="font-h1-mobile md:font-h1 text-h1-mobile md:text-h1 text-on-surface font-bold">
          Meeting Notes
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl text-base">
          A centralized repository for all team syncs, client calls, and project kickoffs. Use templates for consistency.
        </p>
      </div>

      {/* Filters & Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between border-b border-outline-variant/40 pb-4 mb-6 gap-3">
        <div className="flex items-center gap-2">
          {/* Filter Dropdown */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="flex items-center gap-1.5 px-3 py-1 rounded text-on-surface-variant hover:bg-surface-container-low font-label-md text-label-md transition-colors border border-outline-variant/50 bg-transparent text-sm outline-none cursor-pointer"
          >
            <option value="all">All Types</option>
            <option value="Internal">Internal</option>
            <option value="Planning">Planning</option>
            <option value="Review">Review</option>
            <option value="External">External</option>
          </select>

          <Button 
            variant="ghost" 
            size="sm" 
            icon="sort"
          >
            Sort
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant pointer-events-none">
              search
            </span>
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1 w-48 text-sm bg-transparent border border-outline-variant/50 rounded focus:border-primary focus:ring-0 focus:outline-none transition-colors placeholder:text-on-surface-variant/60 text-on-surface"
            />
          </div>
          <Button 
            variant="primary" 
            size="sm" 
            icon="add"
            onClick={() => setIsAddModalOpen(true)}
          >
            New Note
          </Button>
        </div>
      </div>

      {/* List View */}
      <div className="flex flex-col">
        {/* Header Row */}
        <div className="grid grid-cols-[1fr_120px_100px_auto] sm:grid-cols-[1fr_150px_150px_auto] gap-4 px-2 py-2 border-b border-outline-variant/30 text-on-surface-variant font-label-md text-label-md uppercase tracking-wider text-xs">
          <div>Name</div>
          <div>Date</div>
          <div>Type</div>
          <div className="w-[100px] text-right">Participants</div>
        </div>

        {/* List Items */}
        {filteredNotes.map((note) => (
          <div 
            key={note.id}
            className="group grid grid-cols-[1fr_120px_100px_auto] sm:grid-cols-[1fr_150px_150px_auto] gap-4 py-3 border-b border-outline-variant/20 hover:bg-surface-container-lowest hover:shadow-2xs transition-all items-center cursor-pointer -mx-2 px-4 rounded-lg"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="material-symbols-outlined text-[20px] text-on-surface-variant group-hover:text-primary transition-colors">
                description
              </span>
              <span className="font-body-md text-body-md text-on-surface font-medium truncate text-sm sm:text-base">
                {note.name}
              </span>
            </div>

            <div className="font-body-md text-body-md text-on-surface-variant text-sm">
              {note.date}
            </div>

            <div>
              {getTypeBadge(note.type)}
            </div>

            <div className="w-[100px] flex items-center justify-end">
              <div className="flex -space-x-2 mr-2">
                {note.participants.map((p, idx) => (
                  <Avatar
                    key={idx}
                    src={p.avatar}
                    name={p.name}
                    initials={p.initials}
                    size="xs"
                    className="border-2 border-surface"
                  />
                ))}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteNote(note.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:text-error transition-opacity"
                title="Delete note"
              >
                <span className="material-symbols-outlined text-[16px]">delete</span>
              </button>
            </div>
          </div>
        ))}

        {filteredNotes.length === 0 && (
          <div className="py-12 text-center text-on-surface-variant text-sm">
            No meeting notes match your search.
          </div>
        )}

        {/* Add New Button */}
        <div className="mt-4 border-t border-transparent pt-2">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low px-3 py-2 rounded-lg transition-colors w-full md:w-auto cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Meeting Note
          </button>
        </div>
      </div>

      {/* Create Meeting Note Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Create Meeting Note"
      >
        <form onSubmit={handleCreateNote} className="space-y-4">
          <Input
            label="Meeting Note Title"
            placeholder="e.g., Q4 Roadmap Kickoff"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
            autoFocus
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
            />

            <div>
              <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block mb-1">
                Type
              </label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as any)}
                className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/50 rounded focus:border-primary text-on-surface outline-none"
              >
                <option value="Internal">Internal</option>
                <option value="Planning">Planning</option>
                <option value="Review">Review</option>
                <option value="External">External</option>
              </select>
            </div>
          </div>

          <Input
            label="Participants (comma separated)"
            placeholder="Sarah Jenk, Alex Chen, Mike Kim"
            value={participantInput}
            onChange={(e) => setParticipantInput(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" type="button" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Note
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
