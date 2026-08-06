import React, { useState } from 'react';
import { CalendarEvent } from '../../types/workspace';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';

interface CalendarViewProps {
  events: CalendarEvent[];
  onAddEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  onDeleteEvent: (id: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  events,
  onAddEvent,
  onDeleteEvent
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-08-10');
  const [time, setTime] = useState('11:00 AM - 12:00 PM');
  const [type, setType] = useState<'meeting' | 'deadline' | 'review' | 'release'>('meeting');
  const [location, setLocation] = useState('Google Meet');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddEvent({
      title,
      date,
      time,
      type,
      location
    });

    setTitle('');
    setIsModalOpen(false);
  };

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="w-full max-w-[900px] mx-auto px-4 md:px-margin-page py-10 pb-32">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">calendar_month</span>
            Workspace Calendar
          </h1>
          <p className="text-sm text-on-surface-variant">
            August 2026 • Scheduled team syncs, sprint deadlines, and reviews.
          </p>
        </div>
        <Button icon="add" onClick={() => setIsModalOpen(true)}>
          New Event
        </Button>
      </div>

      {/* Calendar Grid & Events list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Month Grid View */}
        <div className="lg:col-span-2 bg-surface border border-outline-variant rounded-lg p-5">
          <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs text-on-surface-variant uppercase tracking-wider mb-2">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {daysInMonth.map((day) => {
              const dayStr = `2026-08-${day < 10 ? '0' + day : day}`;
              const dayEvents = events.filter(e => e.date === dayStr);
              const isToday = day === 7;

              return (
                <div
                  key={day}
                  className={`min-h-[64px] p-1.5 border border-outline-variant/30 rounded flex flex-col justify-between hover:bg-surface-container-low transition-colors ${
                    isToday ? 'bg-primary/10 border-primary font-bold' : ''
                  }`}
                >
                  <span className={`text-xs ${isToday ? 'text-primary' : 'text-on-surface-variant'}`}>
                    {day}
                  </span>
                  {dayEvents.length > 0 && (
                    <div className="space-y-1">
                      {dayEvents.map((evt) => (
                        <div
                          key={evt.id}
                          className="text-[10px] px-1 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed truncate font-medium"
                          title={evt.title}
                        >
                          {evt.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Events List */}
        <div className="bg-surface border border-outline-variant rounded-lg p-5">
          <h3 className="font-bold text-base text-on-surface mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary">event</span>
            Upcoming Events
          </h3>
          <div className="space-y-3">
            {events.map((evt) => (
              <div key={evt.id} className="p-3 rounded border border-outline-variant/30 hover:bg-surface-container-low transition-colors group">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-sm text-on-surface">{evt.title}</h4>
                  <button onClick={() => onDeleteEvent(evt.id)} className="opacity-0 group-hover:opacity-100 p-1 hover:text-error">
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                  </button>
                </div>
                <p className="text-xs text-on-surface-variant mt-1">
                  📅 {evt.date} • {evt.time}
                </p>
                {evt.location && (
                  <p className="text-xs text-primary mt-0.5 font-medium">📍 {evt.location}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Event">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Event Title"
            placeholder="e.g., Sprint Planning"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            autoFocus
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Date (YYYY-MM-DD)"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <Input
              label="Time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>

          <Input
            label="Location / Meeting Link"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Event
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
