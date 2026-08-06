import React, { useState, useEffect } from 'react';
import {
  WorkspacePage,
  ProjectRow,
  MeetingNoteRow,
  UserProfile,
  OnboardingTask,
  DepartmentCard,
  WorkspaceTask,
  CalendarEvent
} from './types/workspace';
import {
  initialPages,
  initialProjects,
  initialMeetingNotes,
  initialUser,
  initialOnboardingTasks,
  initialDepartments,
  initialWorkspaceTasks,
  initialCalendarEvents
} from './data/initialData';

import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { SearchModal } from './components/ui/SearchModal';

import { DashboardView } from './components/views/DashboardView';
import { GettingStartedView } from './components/views/GettingStartedView';
import { ProjectTrackerView } from './components/views/ProjectTrackerView';
import { CompanyWikiView } from './components/views/CompanyWikiView';
import { MeetingNotesView } from './components/views/MeetingNotesView';
import { TasksView } from './components/views/TasksView';
import { CalendarView } from './components/views/CalendarView';
import { AiAssistantView } from './components/views/AiAssistantView';
import { SettingsView } from './components/views/SettingsView';
import { ProfileView } from './components/views/ProfileView';
import { DocumentsView } from './components/views/DocumentsView';

export default function App() {
  // State initialization
  const [user, setUser] = useState<UserProfile>(initialUser);
  const [pages, setPages] = useState<WorkspacePage[]>(initialPages);
  const [projects, setProjects] = useState<ProjectRow[]>(initialProjects);
  const [meetingNotes, setMeetingNotes] = useState<MeetingNoteRow[]>(initialMeetingNotes);
  const [tasks, setTasks] = useState<WorkspaceTask[]>(initialWorkspaceTasks);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(initialCalendarEvents);
  const [onboardingTasks, setOnboardingTasks] = useState<OnboardingTask[]>(initialOnboardingTasks);
  const [departments, setDepartments] = useState<DepartmentCard[]>(initialDepartments);

  const [currentPageId, setCurrentPageId] = useState<string>('dashboard');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Global Keyboard Shortcuts (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handlers for Pages
  const handleToggleFavorite = (pageId: string) => {
    setPages(prev =>
      prev.map(p => (p.id === pageId ? { ...p, favorite: !p.favorite } : p))
    );
  };

  const handleCreateNewPage = () => {
    const newId = `page-${Date.now()}`;
    const newPage: WorkspacePage = {
      id: newId,
      title: 'Untitled Document',
      icon: 'description',
      isEmoji: false,
      category: 'workspace',
      type: 'documents',
      favorite: false,
      updatedAt: 'Just now',
      breadcrumbs: ['Workspace', 'Untitled Document']
    };
    setPages(prev => [newPage, ...prev]);
    setCurrentPageId(newId);
  };

  // Handlers for Projects
  const handleAddProject = (newProject: Omit<ProjectRow, 'id'>) => {
    const proj: ProjectRow = {
      ...newProject,
      id: `proj-${Date.now()}`
    };
    setProjects(prev => [proj, ...prev]);
  };

  const handleUpdateProject = (id: string, updates: Partial<ProjectRow>) => {
    setProjects(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const handleDeleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  // Handlers for Meeting Notes
  const handleAddMeetingNote = (newNote: Omit<MeetingNoteRow, 'id'>) => {
    const note: MeetingNoteRow = {
      ...newNote,
      id: `note-${Date.now()}`
    };
    setMeetingNotes(prev => [note, ...prev]);
  };

  const handleDeleteMeetingNote = (id: string) => {
    setMeetingNotes(prev => prev.filter(n => n.id !== id));
  };

  // Handlers for Tasks
  const handleAddTask = (newTask: Omit<WorkspaceTask, 'id'>) => {
    const task: WorkspaceTask = {
      ...newTask,
      id: `task-${Date.now()}`
    };
    setTasks(prev => [task, ...prev]);
  };

  const handleUpdateTask = (id: string, updates: Partial<WorkspaceTask>) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // Handlers for Calendar
  const handleAddCalendarEvent = (newEvent: Omit<CalendarEvent, 'id'>) => {
    const evt: CalendarEvent = {
      ...newEvent,
      id: `evt-${Date.now()}`
    };
    setCalendarEvents(prev => [...prev, evt]);
  };

  const handleDeleteCalendarEvent = (id: string) => {
    setCalendarEvents(prev => prev.filter(e => e.id !== id));
  };

  // Handlers for Onboarding Tasks
  const handleToggleOnboardingTask = (id: string) => {
    setOnboardingTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // Handlers for Departments
  const handleAddDepartment = (newDept: Omit<DepartmentCard, 'id'>) => {
    const dept: DepartmentCard = {
      ...newDept,
      id: `dept-${Date.now()}`
    };
    setDepartments(prev => [...prev, dept]);
  };

  // Get active page object
  const activePage = pages.find(p => p.id === currentPageId) || {
    id: currentPageId,
    title:
      currentPageId === 'dashboard'
        ? 'Workspace Updates'
        : currentPageId === 'project-tracker'
        ? 'Project Tracker'
        : currentPageId === 'company-wiki'
        ? 'Company Wiki'
        : currentPageId === 'meeting-notes'
        ? 'Meeting Notes'
        : currentPageId === 'tasks'
        ? 'Tasks & Board'
        : currentPageId === 'calendar'
        ? 'Workspace Calendar'
        : currentPageId === 'ai-assistant'
        ? 'AI Assistant'
        : currentPageId === 'settings'
        ? 'Settings'
        : currentPageId === 'profile'
        ? 'Profile'
        : currentPageId === 'documents'
        ? 'Templates & Gallery'
        : 'Document',
    icon: 'grid_view',
    updatedAt: 'Just now',
    breadcrumbs: ['Workspace', currentPageId]
  };

  // Render current view
  const renderView = () => {
    switch (currentPageId) {
      case 'dashboard':
        return (
          <DashboardView
            user={user}
            pages={pages}
            projects={projects}
            meetingNotes={meetingNotes}
            onSelectPage={setCurrentPageId}
          />
        );
      case 'getting-started':
        return (
          <GettingStartedView
            tasks={onboardingTasks}
            onToggleTask={handleToggleOnboardingTask}
            onSelectPage={setCurrentPageId}
          />
        );
      case 'project-tracker':
        return (
          <ProjectTrackerView
            projects={projects}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
          />
        );
      case 'company-wiki':
        return (
          <CompanyWikiView
            departments={departments}
            onAddDepartment={handleAddDepartment}
            onSelectDepartment={(dept) => {}}
          />
        );
      case 'meeting-notes':
        return (
          <MeetingNotesView
            notes={meetingNotes}
            onAddNote={handleAddMeetingNote}
            onDeleteNote={handleDeleteMeetingNote}
          />
        );
      case 'tasks':
        return (
          <TasksView
            tasks={tasks}
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        );
      case 'calendar':
        return (
          <CalendarView
            events={calendarEvents}
            onAddEvent={handleAddCalendarEvent}
            onDeleteEvent={handleDeleteCalendarEvent}
          />
        );
      case 'ai-assistant':
        return <AiAssistantView onSelectPage={setCurrentPageId} />;
      case 'settings':
        return (
          <SettingsView
            user={user}
            onUpdateUser={(updates) => setUser(prev => ({ ...prev, ...updates }))}
          />
        );
      case 'profile':
        return (
          <ProfileView
            user={user}
            onUpdateUser={(updates) => setUser(prev => ({ ...prev, ...updates }))}
          />
        );
      case 'documents':
        return (
          <DocumentsView
            pages={pages}
            onSelectPage={setCurrentPageId}
            onNewPage={handleCreateNewPage}
          />
        );
      default:
        // Generic page view for custom pages
        return (
          <div className="w-full max-w-[800px] mx-auto px-4 md:px-margin-page py-12 pb-32">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">📄</span>
              <h1 className="text-3xl font-bold text-on-surface">{activePage.title}</h1>
            </div>
            <div className="p-6 bg-surface border border-outline-variant rounded-lg text-on-surface-variant space-y-4">
              <p>This is a new document page in your workspace.</p>
              <textarea
                placeholder="Start typing or use '/' for commands..."
                className="w-full h-48 bg-transparent border border-outline-variant/40 rounded p-3 text-on-surface outline-none focus:border-primary"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface font-body-md flex selection:bg-primary/20 selection:text-primary">
      {/* Sidebar navigation */}
      <Sidebar
        currentPageId={currentPageId}
        pages={pages}
        user={user}
        onSelectPage={setCurrentPageId}
        onOpenSearch={() => setIsSearchOpen(true)}
        onNewPage={handleCreateNewPage}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main content wrapper */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-[240px]">
        {/* Navbar */}
        <Navbar
          page={activePage}
          user={user}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(prev => !prev)}
          onToggleFavorite={handleToggleFavorite}
          onSelectPage={setCurrentPageId}
        />

        {/* View container */}
        <main className="flex-1 overflow-y-auto">
          {renderView()}
        </main>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        pages={pages}
        projects={projects}
        meetingNotes={meetingNotes}
        onSelectPage={setCurrentPageId}
      />
    </div>
  );
}
