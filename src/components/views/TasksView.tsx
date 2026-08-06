import React, { useState } from 'react';
import { WorkspaceTask } from '../../types/workspace';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';

interface TasksViewProps {
  tasks: WorkspaceTask[];
  onAddTask: (task: Omit<WorkspaceTask, 'id'>) => void;
  onUpdateTask: (id: string, updates: Partial<WorkspaceTask>) => void;
  onDeleteTask: (id: string) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask
}) => {
  const [viewMode, setViewMode] = useState<'board' | 'list'>('board');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [project, setProject] = useState('Website Redesign');
  const [status, setStatus] = useState<'todo' | 'in_progress' | 'done'>('todo');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [dueDate, setDueDate] = useState('Nov 10');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title,
      project,
      status,
      priority,
      assignee: { name: 'Alisha Gaha' },
      dueDate
    });

    setTitle('');
    setIsModalOpen(false);
  };

  const columns = [
    { id: 'todo', label: 'To Do', color: 'border-amber-400' },
    { id: 'in_progress', label: 'In Progress', color: 'border-blue-400' },
    { id: 'done', label: 'Completed', color: 'border-green-400' }
  ];

  return (
    <div className="w-full max-w-[900px] mx-auto px-4 md:px-margin-page py-10 pb-32">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">check_box</span>
            Workspace Tasks
          </h1>
          <p className="text-sm text-on-surface-variant">
            Manage initiative deliverables, assignees, and progress.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-surface-container border border-outline-variant/40 rounded p-0.5">
            <button
              onClick={() => setViewMode('board')}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                viewMode === 'board' ? 'bg-surface text-on-surface shadow-2xs font-bold' : 'text-on-surface-variant'
              }`}
            >
              Board
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                viewMode === 'list' ? 'bg-surface text-on-surface shadow-2xs font-bold' : 'text-on-surface-variant'
              }`}
            >
              List
            </button>
          </div>

          <Button icon="add" onClick={() => setIsModalOpen(true)}>
            Add Task
          </Button>
        </div>
      </div>

      {/* Board View */}
      {viewMode === 'board' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.id);
            return (
              <div
                key={col.id}
                className="bg-surface-container-low border border-outline-variant/40 rounded-lg p-4 flex flex-col gap-3 min-h-[350px]"
              >
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
                  <h3 className="font-bold text-sm text-on-surface flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full border-2 ${col.color}`} />
                    {col.label}
                  </h3>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-bold">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto">
                  {colTasks.map((t) => (
                    <div
                      key={t.id}
                      className="p-4 bg-surface border border-outline-variant rounded-lg shadow-2xs hover:shadow-sm transition-all group"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-semibold text-primary">{t.project}</span>
                        <Badge variant={t.priority === 'High' ? 'red' : t.priority === 'Medium' ? 'orange' : 'gray'}>
                          {t.priority}
                        </Badge>
                      </div>

                      <h4 className="font-semibold text-sm text-on-surface mb-3 line-clamp-2">
                        {t.title}
                      </h4>

                      <div className="flex items-center justify-between text-xs text-on-surface-variant pt-2 border-t border-outline-variant/30">
                        <span>Due {t.dueDate}</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              const nextStatus = t.status === 'todo' ? 'in_progress' : t.status === 'in_progress' ? 'done' : 'todo';
                              onUpdateTask(t.id, { status: nextStatus });
                            }}
                            className="p-1 hover:text-primary transition-colors"
                            title="Move status"
                          >
                            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                          </button>
                          <button
                            onClick={() => onDeleteTask(t.id)}
                            className="p-1 hover:text-error transition-colors opacity-0 group-hover:opacity-100"
                            title="Delete task"
                          >
                            <span className="material-symbols-outlined text-[16px]">delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {colTasks.length === 0 && (
                    <div className="py-8 text-center text-xs text-on-surface-variant border border-dashed border-outline-variant/40 rounded-lg">
                      No tasks in {col.label}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="bg-surface border border-outline-variant rounded-lg divide-y divide-outline-variant/30">
          {tasks.map((t) => (
            <div key={t.id} className="p-4 flex items-center justify-between gap-4 hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={t.status === 'done'}
                  onChange={(e) => onUpdateTask(t.id, { status: e.target.checked ? 'done' : 'in_progress' })}
                  className="w-4 h-4 text-primary rounded border-outline-variant cursor-pointer"
                />
                <div className="min-w-0">
                  <h4 className={`text-sm font-semibold text-on-surface truncate ${t.status === 'done' ? 'line-through text-on-surface-variant' : ''}`}>
                    {t.title}
                  </h4>
                  <p className="text-xs text-on-surface-variant">{t.project} • Due {t.dueDate}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Badge variant={t.priority === 'High' ? 'red' : 'orange'}>{t.priority}</Badge>
                <button onClick={() => onDeleteTask(t.id)} className="p-1 hover:text-error">
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Task Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Workspace Task">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Task Title"
            placeholder="e.g., Finalize design components"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            autoFocus
          />

          <Input
            label="Project Name"
            value={project}
            onChange={(e) => setProject(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/50 rounded focus:border-primary text-on-surface outline-none"
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Completed</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/50 rounded focus:border-primary text-on-surface outline-none"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <Input
            label="Due Date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Task
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
