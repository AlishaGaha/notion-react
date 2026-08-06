import React, { useState } from 'react';
import { DepartmentCard } from '../../types/workspace';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

interface CompanyWikiViewProps {
  departments: DepartmentCard[];
  onAddDepartment: (dept: Omit<DepartmentCard, 'id'>) => void;
  onSelectDepartment: (deptTitle: string) => void;
}

export const CompanyWikiView: React.FC<CompanyWikiViewProps> = ({
  departments,
  onAddDepartment,
  onSelectDepartment
}) => {
  const [selectedDept, setSelectedDept] = useState<DepartmentCard | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Dept state
  const [newTitle, setNewTitle] = useState('');
  const [newIcon, setNewIcon] = useState('💡');
  const [newDesc, setNewDesc] = useState('');
  const [newPageCount, setNewPageCount] = useState(1);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddDepartment({
      title: newTitle,
      icon: newIcon,
      description: newDesc || 'Department playbooks and guidelines.',
      pageCount: Number(newPageCount) || 1
    });

    setNewTitle('');
    setNewDesc('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="w-full max-w-[content-max-width] mx-auto px-4 sm:px-8 md:px-margin-page py-12 md:py-16">
      {/* Cover / Hero Section */}
      <div className="group relative flex items-end gap-stack-gap mb-8">
        <div className="text-[72px] md:text-[84px] leading-none select-none">
          📚
        </div>
        <div className="flex flex-col justify-end flex-1 pb-2">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-4 text-on-surface-variant font-label-md text-label-md mb-2">
            <button className="hover:bg-surface-container-low px-2 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer">
              <span className="material-symbols-outlined text-[16px]">image</span> Add cover
            </button>
            <button className="hover:bg-surface-container-low px-2 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer">
              <span className="material-symbols-outlined text-[16px]">chat_bubble</span> Add comment
            </button>
          </div>
          <h1 className="font-h1-mobile md:font-h1 text-h1-mobile md:text-h1 text-on-surface outline-none">
            Company Wiki
          </h1>
        </div>
      </div>

      {/* Body Content */}
      <div className="space-y-stack-gap">
        {/* Intro Text Block */}
        <div className="group relative flex items-start -ml-8 pr-4">
          <div className="w-8 shrink-0 flex items-center justify-center pt-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex">
            <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
          </div>
          <p className="font-body-lg text-body-lg text-on-surface-variant flex-1 outline-none">
            Welcome to the central repository for all Acme Corporation knowledge. Here you will find policies, department playbooks, engineering guidelines, and general company information. Use the gallery below to navigate to specific department hubs.
          </p>
        </div>

        <div className="h-4" />

        {/* Gallery Grid Header */}
        <div className="group relative flex items-center justify-between -ml-8 pr-4">
          <div className="flex items-center gap-2 flex-1">
            <div className="w-8 shrink-0 flex items-center justify-center pt-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex">
              <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
            </div>
            <h2 className="font-h2 text-h2 text-on-surface outline-none">
              Departments
            </h2>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            icon="add"
            onClick={() => setIsAddModalOpen(true)}
          >
            Add Department
          </Button>
        </div>

        {/* Bento / Gallery Grid */}
        <div className="group relative flex items-start -ml-8 pr-4">
          <div className="w-8 shrink-0 flex items-center justify-center pt-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex">
            <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
          </div>
          
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((dept) => (
              <div
                key={dept.id}
                onClick={() => setSelectedDept(dept)}
                className="block bg-surface border border-outline-variant rounded-lg p-5 hover:bg-surface-container-low transition-colors duration-200 group/card cursor-pointer shadow-2xs hover:shadow-md"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-[32px] leading-none bg-surface-container-high w-12 h-12 flex items-center justify-center rounded-md border border-outline-variant/30">
                    {dept.icon}
                  </div>
                  <span className="material-symbols-outlined text-outline-variant opacity-0 group-hover/card:opacity-100 transition-opacity">
                    arrow_outward
                  </span>
                </div>
                <h3 className="font-h3 text-h3 text-on-surface mb-1 text-lg">
                  {dept.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-4 line-clamp-2 text-sm">
                  {dept.description}
                </p>
                <div className="flex items-center gap-1.5 text-on-surface-variant font-label-md text-[12px] bg-surface-container-low w-fit px-2 py-0.5 rounded border border-outline-variant/50">
                  <span className="material-symbols-outlined text-[14px]">article</span>
                  {dept.pageCount} pages
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="h-6" />

        {/* Divider */}
        <div className="group relative flex items-center -ml-8 pr-4">
          <div className="w-8 shrink-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-grab text-outline hidden md:flex">
            <span className="material-symbols-outlined text-[18px]">drag_indicator</span>
          </div>
          <hr className="w-full border-t border-outline-variant/50" />
        </div>
      </div>

      {/* Department Detail Modal */}
      {selectedDept && (
        <Modal
          isOpen={!!selectedDept}
          onClose={() => setSelectedDept(null)}
          title={`${selectedDept.icon} ${selectedDept.title} Hub`}
          maxWidth="lg"
        >
          <div className="space-y-4">
            <p className="text-sm text-on-surface-variant">
              {selectedDept.description}
            </p>

            <div className="border-t border-outline-variant/30 pt-4">
              <h4 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-3">
                Featured Pages ({selectedDept.pageCount})
              </h4>
              <div className="space-y-2">
                <div className="p-3 rounded bg-surface border border-outline-variant/40 flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">description</span>
                    <span className="font-medium text-sm text-on-surface">Getting Started Playbook</span>
                  </div>
                  <span className="text-xs text-on-surface-variant">Updated yesterday</span>
                </div>
                <div className="p-3 rounded bg-surface border border-outline-variant/40 flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">description</span>
                    <span className="font-medium text-sm text-on-surface">Standard Operating Procedures</span>
                  </div>
                  <span className="text-xs text-on-surface-variant">Updated 3 days ago</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button onClick={() => setSelectedDept(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Department Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Create Department Hub"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-4 gap-2">
            <Input
              label="Emoji"
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value)}
              className="text-center text-xl"
            />
            <div className="col-span-3">
              <Input
                label="Department Name"
                placeholder="e.g., Product Management"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Brief description of the department knowledge hub..."
              className="w-full px-3 py-1.5 text-sm bg-surface border border-outline-variant/50 rounded focus:border-primary text-on-surface outline-none"
            />
          </div>

          <Input
            label="Initial Page Count"
            type="number"
            value={newPageCount}
            onChange={(e) => setNewPageCount(Number(e.target.value))}
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" type="button" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Hub
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
