import React, { useState } from 'react';
import { ProjectRow } from '../../types/workspace';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';

interface ProjectTrackerViewProps {
  projects: ProjectRow[];
  onAddProject: (project: Omit<ProjectRow, 'id'>) => void;
  onUpdateProject: (id: string, updates: Partial<ProjectRow>) => void;
  onDeleteProject: (id: string) => void;
}

export const ProjectTrackerView: React.FC<ProjectTrackerViewProps> = ({
  projects,
  onAddProject,
  onUpdateProject,
  onDeleteProject
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortField, setSortField] = useState<'name' | 'priority' | 'status'>('name');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Project Form State
  const [newName, setNewName] = useState('');
  const [newStatus, setNewStatus] = useState<'In Progress' | 'Backlog' | 'Done' | 'In Review'>('In Progress');
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [newOwner, setNewOwner] = useState('Alisha Gaha');
  const [newTimeline, setNewTimeline] = useState('Nov 1 - Dec 15');

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    onAddProject({
      name: newName,
      status: newStatus,
      priority: newPriority,
      owner: { name: newOwner },
      timeline: newTimeline
    });

    setNewName('');
    setIsAddModalOpen(false);
  };

  // Filter & Sort Logic
  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.owner.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (sortField === 'name') return a.name.localeCompare(b.name);
    if (sortField === 'priority') return a.priority.localeCompare(b.priority);
    return a.status.localeCompare(b.status);
  });

  const getStatusBadge = (status: ProjectRow['status']) => {
    switch (status) {
      case 'In Progress':
        return <Badge variant="blue">In Progress</Badge>;
      case 'Backlog':
        return <Badge variant="gray">Backlog</Badge>;
      case 'Done':
        return <Badge variant="outline">Done</Badge>;
      case 'In Review':
        return <Badge variant="green">In Review</Badge>;
      default:
        return <Badge variant="gray">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: ProjectRow['priority']) => {
    switch (priority) {
      case 'High':
        return <Badge variant="red">High</Badge>;
      case 'Medium':
        return <Badge variant="orange">Medium</Badge>;
      case 'Low':
        return <Badge variant="gray">Low</Badge>;
    }
  };

  return (
    <div className="w-full max-w-[content-max-width] mx-auto px-4 md:px-margin-page py-12 flex flex-col gap-stack-gap">
      {/* Page Header */}
      <div className="flex flex-col gap-gutter-block relative group">
        <div className="absolute -left-8 top-2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:block">
          <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
        </div>
        <h1 className="font-h1 text-h1-mobile md:text-h1 text-on-surface outline-none">
          Project Tracker
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant outline-none">
          Track ongoing initiatives, statuses, and team assignments across Q3.
        </p>
      </div>

      {/* Database Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pb-4 border-b border-surface-container-high relative group">
        <div className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:block">
          <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Status Filter Dropdown */}
          <div className="relative">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-on-surface-variant hover:bg-surface-container-low rounded font-label-md text-label-md transition-colors border border-outline-variant/50 bg-transparent cursor-pointer appearance-none pr-7"
            >
              <option value="all">All Statuses</option>
              <option value="In Progress">In Progress</option>
              <option value="Backlog">Backlog</option>
              <option value="Done">Done</option>
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[16px] pointer-events-none text-on-surface-variant">
              filter_list
            </span>
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortField}
              onChange={(e) => setSortField(e.target.value as any)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-on-surface-variant hover:bg-surface-container-low rounded font-label-md text-label-md transition-colors border border-outline-variant/50 bg-transparent cursor-pointer appearance-none pr-7"
            >
              <option value="name">Sort by Name</option>
              <option value="priority">Sort by Priority</option>
              <option value="status">Sort by Status</option>
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[16px] pointer-events-none text-on-surface-variant">
              sort
            </span>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[160px]">
            <span className="material-symbols-outlined text-[16px] absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
              search
            </span>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1 text-xs bg-transparent border border-outline-variant/30 rounded focus:border-primary outline-none text-on-surface"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary hover:bg-primary/20 rounded font-label-md text-label-md transition-colors font-medium cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            New
          </button>
        </div>
      </div>

      {/* Table View */}
      <div className="w-full overflow-x-auto pb-8 group relative">
        <div className="absolute -left-8 top-2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline z-10 hidden md:block">
          <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
        </div>

        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="text-on-surface-variant font-label-md text-label-md border-b border-surface-container-high">
              <th className="py-3 px-2 font-medium sticky left-0 bg-surface-container-lowest flex items-center gap-1.5 w-64">
                Aa Project Name
              </th>
              <th className="py-3 px-2 font-medium w-32">Status</th>
              <th className="py-3 px-2 font-medium w-32">Priority</th>
              <th className="py-3 px-2 font-medium w-48">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">person</span> Owner
                </div>
              </th>
              <th className="py-3 px-2 font-medium w-48">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">calendar_month</span> Timeline
                </div>
              </th>
            </tr>
          </thead>

          <tbody className="font-body-md text-body-md text-on-surface divide-y divide-surface-container-high/50">
            {filteredProjects.map((project) => (
              <tr 
                key={project.id} 
                className="hover:bg-surface-container-low/50 transition-colors group/row"
              >
                {/* Checkbox + Project Name */}
                <td className="py-2.5 px-2 font-medium sticky left-0 bg-surface-container-lowest group-hover/row:bg-surface-container-low/50 transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={project.status === 'Done'}
                      onChange={(e) => onUpdateProject(project.id, { 
                        status: e.target.checked ? 'Done' : 'In Progress' 
                      })}
                      className="w-4 h-4 rounded border-outline-variant/50 text-primary cursor-pointer accent-primary"
                    />
                    <span 
                      className={`truncate outline-none ${
                        project.status === 'Done' ? 'line-through text-on-surface-variant' : ''
                      }`}
                    >
                      {project.name}
                    </span>
                  </div>
                </td>

                {/* Status */}
                <td className="py-2.5 px-2">
                  {getStatusBadge(project.status)}
                </td>

                {/* Priority */}
                <td className="py-2.5 px-2">
                  {getPriorityBadge(project.priority)}
                </td>

                {/* Owner */}
                <td className="py-2.5 px-2">
                  <div className="flex items-center gap-2">
                    <Avatar 
                      src={project.owner.avatar}
                      name={project.owner.name}
                      initials={project.owner.initials}
                      size="xs"
                    />
                    <span className="text-sm truncate">{project.owner.name}</span>
                  </div>
                </td>

                {/* Timeline & Actions */}
                <td className="py-2.5 px-2 text-sm text-on-surface-variant">
                  <div className="flex items-center justify-between">
                    <span>{project.timeline}</span>
                    <button
                      onClick={() => onDeleteProject(project.id)}
                      className="opacity-0 group-hover/row:opacity-100 p-1 hover:text-error transition-all"
                      title="Delete row"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Clickable New Row */}
            <tr className="hover:bg-surface-container-low/50 transition-colors text-on-surface-variant">
              <td 
                onClick={() => setIsAddModalOpen(true)}
                className="py-2.5 px-2 font-medium sticky left-0 bg-surface-container-lowest group-hover:bg-surface-container-low/50 transition-colors cursor-pointer"
                colSpan={5}
              >
                <div className="flex items-center gap-2 text-outline">
                  <span className="material-symbols-outlined text-[16px]">add</span>
                  <span>New Row</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Add Project Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        title="Create New Project Row"
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <Input
            label="Project Name"
            placeholder="e.g., Mobile App Launch"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
            autoFocus
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block mb-1">
                Status
              </label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as any)}
                className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/50 rounded focus:border-primary text-on-surface outline-none"
              >
                <option value="In Progress">In Progress</option>
                <option value="Backlog">Backlog</option>
                <option value="In Review">In Review</option>
                <option value="Done">Done</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block mb-1">
                Priority
              </label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as any)}
                className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/50 rounded focus:border-primary text-on-surface outline-none"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <Input
            label="Owner Name"
            value={newOwner}
            onChange={(e) => setNewOwner(e.target.value)}
          />

          <Input
            label="Timeline"
            placeholder="e.g., Nov 1 - Dec 15"
            value={newTimeline}
            onChange={(e) => setNewTimeline(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" type="button" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Add Row
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
