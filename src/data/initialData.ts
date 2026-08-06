import { 
  WorkspacePage, 
  ProjectRow, 
  MeetingNoteRow, 
  DepartmentCard, 
  OnboardingTask,
  WorkspaceTask,
  CalendarEvent,
  UserProfile
} from '../types/workspace';

export const initialUser: UserProfile = {
  name: "Alisha Gaha",
  email: "gahaalisha13@gmail.com",
  workspaceName: "Acme Workspace",
  plan: "Personal Pro Plan",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqclaKqLPwWJXAY_HWKSdy-6pL6Dfc30SyrRheObRJjDYWWHaPYHmcOQbY4IRveQkt_mippqY8TagGxiHDMB9qE796MXVYGuQ5sI8qumAPN6AaLyT-KvwD9_Ysyx9WP0Nmj8S4bQpXZr48M7TAJ1xacE3naGwnnog1hpmLb5CorBdQDH8Hdmi4MY1Os60BrULrYDMuJCB3duhqC8BPWbWeqwNq71WmoqJCPHtfJhCAdEDjvcoPIbLa",
  role: "Lead Product Designer",
  darkTheme: false
};

export const initialPages: WorkspacePage[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    subtitle: "Welcome to your new workspace. This is a blank canvas designed to adapt to your workflow.",
    icon: "👋",
    isEmoji: true,
    category: "workspace",
    type: "getting-started",
    breadcrumbs: ["Acme Workspace", "Getting Started"],
    favorite: false,
    updatedAt: "Just now"
  },
  {
    id: "project-tracker",
    title: "Project Tracker",
    subtitle: "Track ongoing initiatives, statuses, and team assignments across Q3.",
    icon: "grid_view",
    isEmoji: false,
    category: "workspace",
    type: "project-tracker",
    breadcrumbs: ["Acme Docs", "Breadcrumbs", "Shared"],
    favorite: true,
    updatedAt: "5m ago"
  },
  {
    id: "company-wiki",
    title: "Company Wiki",
    subtitle: "Welcome to the central repository for all Acme Corporation knowledge.",
    icon: "📚",
    isEmoji: true,
    category: "favorites",
    type: "company-wiki",
    breadcrumbs: ["Acme Docs", "Company Wiki"],
    favorite: true,
    updatedAt: "2m ago"
  },
  {
    id: "meeting-notes",
    title: "Meeting Notes",
    subtitle: "A centralized repository for all team syncs, client calls, and project kickoffs. Use templates for consistency.",
    icon: "📅",
    isEmoji: true,
    category: "favorites",
    type: "meeting-notes",
    breadcrumbs: ["Acme Workspace", "Meeting Notes"],
    favorite: true,
    updatedAt: "10m ago"
  },
  {
    id: "q3-marketing-plan",
    title: "Q3 Marketing Plan",
    subtitle: "Strategy and budget allocation for Q3 campaigns.",
    icon: "description",
    isEmoji: false,
    category: "favorites",
    type: "documents",
    breadcrumbs: ["Acme Docs", "Marketing"],
    favorite: true,
    updatedAt: "1h ago"
  }
];

export const initialProjects: ProjectRow[] = [
  {
    id: "proj-1",
    name: "Website Redesign",
    status: "In Progress",
    priority: "High",
    owner: {
      name: "Sarah Jenk",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBX0csGMBgUWz5P47NDX08vjNiWTC-3H_ZvuOWDPs10vBXadyCo8j4mc0KLHkRtEuxrtyFkj43Er0phE61nJakeUeAVapr4OaI2-6pE4Y8HW1uDCUnZ7SrEAQ0UtA-1cp150Q6hp2cN4lSDqberChK1SYYWVNUvbEXK_6V5_9O56cTUPAfRafNaek8lcYGFfwPirQpGe0nQN7ANarSWOEGeowI-rtiVNBDi_p1qHftRtRtPeEmihqL-"
    },
    timeline: "Oct 1 - Nov 15"
  },
  {
    id: "proj-2",
    name: "Q4 Marketing Campaign",
    status: "Backlog",
    priority: "Medium",
    owner: {
      name: "Mike Kim",
      initials: "MK"
    },
    timeline: "Nov 1 - Dec 31"
  },
  {
    id: "proj-3",
    name: "API V2 Migration",
    status: "Done",
    priority: "High",
    owner: {
      name: "Alex Chen",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQAmJSKeUs2JzUAZQ0XaHR9ls6Sl5zLLlyvwoP-eoSsgA3vL4dP2l19ck5oBYOKjWhFczS4Ko2oQJrAN7anBzq_7wnjleAUkDZajilqxVTovHYm0VnaNJDyzH6Vr82pRNYB5_8jLaaymj-O-KnT2ccbzTUr0M9watwU8L7qi7E8l0SZFWZYJ5QvAR_V3sifCHEzULSJdEM7j0qb02jeHZM2oUXEh89Qq3ZVSIIy7sG9WnqJM5cuaB-"
    },
    timeline: "Aug 15 - Sep 30",
    isCompleted: true
  }
];

export const initialDepartments: DepartmentCard[] = [
  {
    id: "dept-1",
    icon: "⚙️",
    title: "Engineering",
    description: "Architecture docs, API references, sprint planning, and technical onboarding.",
    pageCount: 42
  },
  {
    id: "dept-2",
    icon: "🎨",
    title: "Design",
    description: "Design system specs, brand guidelines, asset libraries, and user research.",
    pageCount: 18
  },
  {
    id: "dept-3",
    icon: "🚀",
    title: "Marketing",
    description: "Campaign plans, social media calendars, SEO strategy, and press kits.",
    pageCount: 24
  },
  {
    id: "dept-4",
    icon: "🤝",
    title: "HR & Ops",
    description: "Benefits information, employee handbook, holiday calendar, and policies.",
    pageCount: 12
  }
];

export const initialOnboardingTasks: OnboardingTask[] = [
  { id: "task-1", label: "Set up your profile", completed: false },
  { id: "task-2", label: "Create your first page", completed: true },
  { id: "task-3", label: "Invite a team member", completed: false },
  { id: "task-4", label: "Download desktop app", completed: false }
];

export const initialMeetingNotes: MeetingNoteRow[] = [
  {
    id: "note-1",
    name: "Weekly Product Sync",
    date: "Oct 24, 2023",
    type: "Internal",
    participants: [
      { name: "Sarah Jenk", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCG081XrA9BKLDcrQIr2wcIDL3Fq9p5tmgsA8di5oLn2cnVtjR4vAVHWi60QOfex-75xhA6PXp8ZXNP2oLvBKR2OYSa4Jeqo9BrOXJTs5TktF3040TJxmDL6xqM3chN-l7IM99NjGZquMmmBm2_mYzSj2px9ls4etmnczpz4VapLZwirD9pIJEi4pUhD8AdIpMVxdeiPXT4xsrmP_JEI96g6eHQld81m31PgH6sa2xS3bikUx0H1iM4" },
      { name: "Alex Chen", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqTYbOPNWxYv1SCRDESHBIoAntUrpEiYBIo54K-4In0ZJv1IREOutHh9AT7s5v60iLv9oNRXfFeIGxRAn5Kkm4xBlnsUBjH_cC6YPqBSuHZQE-vsfLB1wUoXDy3UKNTyFfdcgG4EU2TaqG1BcwwnWe-qkSCh_o67NGh66Wxpq--yx1ife--gOKTne6nAaggiYgMy9sUzBeaaEEeEtCXdMfR36DWGji_ElGcDxOaU45DZl7y1qZx2tW" },
      { name: "Mike Kim", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQq4-CmIu9WG02CkaA5XTiLH7ouWfSB7aTUCDkkt_p_8iyyfd-VR-0DvTbGl29lx3YybFrdLwZRTnswFwyZnf7lqAuw1qTnv15Ai1EE79BKcp1zfs2BQAx6orKpr18XtJblDrGJP-S_NUaCGMa4wgXHH7quHjV5b4PuyTLmlmR-6DC0rDlP7erF2e3-DxUHE1HeGJZSleZNHDRIWapeP3V8lcWuPSPlyTIif0tHC6tadSgx3Jo-shs" }
    ]
  },
  {
    id: "note-2",
    name: "Q4 Planning & OKRs",
    date: "Oct 22, 2023",
    type: "Planning",
    participants: [
      { name: "David Miller", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUiFPlcMjaWDbbL1t1EDbbA8EyRMCnSj-6nQC9EqYYnq20T3W7ss6JJmme-Q82bwKL_1lBShWZMaKF9cgBqCk5BIe_3JBmC8gaw2iauVVJzQODpJOr_XtUY_BhjI0nnTCl0gpMPcHh9NvSXfEqoE16DPvAx3lYG-ElubVSXIVZxy0rJe-beqfNaLUQkVbciU67J3ccUqhx6nTSv_VdfCQcONrsbG_tccRMj_K_5ezLcmnhL-Zwj-E4" },
      { name: "Emily Watson", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9qIMEYYg9WOQTRxObPIezTTPBnkKENHq6x7SuVxljcyFDBNgEheCOz4XkiSyqtUiFtivMaAWWQ_tQHjsVpLskIphJcSmDLz47atTBmzqYFPX72QA6zm98ZbK1LdhBxEpmqFRm0qj3JnrfCPyOQGmQxGUnZL90bRJIgV3O74I-q6Mkrz6QMw-ODzh9Rs9LFohPFz-QlwXLBLahB4-NFm00krxFEQGT4X56dbOw2sj7hcbYmjkYz-8j" },
      { name: "Team (+4)", initials: "+4" }
    ]
  },
  {
    id: "note-3",
    name: "Design Review: Acme App V2",
    date: "Oct 20, 2023",
    type: "Review",
    participants: [
      { name: "Sarah Jenk", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUK4rqoyzDcQwDGv3UJBz84QGCa2WfUVHckni4flJFXAp-iBvcifiJWS2-7laRj9arjmSkTNqcWsIWmwz1LftJAjBPVS_ReC6fDZCeRQUhFyEBAMPPXJlca2w7TvAfFzNz-pVnieCZUYuCpNM1BpQtXvYYz9L98e_RmAeSbD4qhP1TS0Z4sp2-Qs_d9yNse7o0kjGznKhStw6G86x2Fw2WjMgoX8pbv_uafxiC4tlYd98wCXyqL7OX" },
      { name: "Chris Vance", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ-wkItBWOssaOEOMc5l3L6jZvHCKTaDAKSd454aRYSrJAz3FF_rDenAsL2qnphYo1sVGQKlEtgaBUiQEK2QrqKoBz4NE_lsGULsKlbHM1AcIupI6DQR-8wDbf1tqajbyRn8NSLKpZdqgka6UNTG48XmdiUKzjxHztorYq395-uqZ38j-B8zDJiJOjcDMiEQ8qoADxQiWjk22EmvlobGlE6L6OmhpnsToPkVpfu09wufNkoiwS-QfE" }
    ]
  },
  {
    id: "note-4",
    name: "Client Kickoff: Globex Corp",
    date: "Oct 18, 2023",
    type: "External",
    participants: [
      { name: "Jason Roy", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOrxUvz88WaErgNi0bW9mVCA7jmTdqFnXyD-5blUVXRd5lQ1MvhKbxc3YgI3pxrFII4JhvJmd3IeXU-cSWRrmoJzzUOGyjthPP_VjBYkliHeanq54up5Ory2wl1LH6kmHH5QmwQok5SZY0AllSYi2RF8Rr2dn5jgSHxmwAHFv1qfVhHMru5ijxrBT8EtL2MdvVIsaHoa2eA8iIVJ4HL6oVNHiLiZN3QW_NG-S2hjs6jnDxqq_ew6n7" },
      { name: "Client Lead (+1)", initials: "+1" }
    ]
  }
];

export const initialWorkspaceTasks: WorkspaceTask[] = [
  {
    id: "w-task-1",
    title: "Finalize design system components for V2",
    project: "Website Redesign",
    status: "in_progress",
    priority: "High",
    assignee: { name: "Sarah Jenk" },
    dueDate: "Oct 30"
  },
  {
    id: "w-task-2",
    title: "Draft copy for Q4 social ads",
    project: "Q4 Marketing Campaign",
    status: "todo",
    priority: "Medium",
    assignee: { name: "Mike Kim" },
    dueDate: "Nov 5"
  },
  {
    id: "w-task-3",
    title: "Audit legacy REST endpoints",
    project: "API V2 Migration",
    status: "done",
    priority: "High",
    assignee: { name: "Alex Chen" },
    dueDate: "Sep 25"
  },
  {
    id: "w-task-4",
    title: "Configure OAuth consent screen in Cloud Console",
    project: "API V2 Migration",
    status: "done",
    priority: "Medium",
    assignee: { name: "Alex Chen" },
    dueDate: "Sep 28"
  }
];

export const initialCalendarEvents: CalendarEvent[] = [
  {
    id: "evt-1",
    title: "Weekly Product Sync",
    date: "2026-08-07",
    time: "10:00 AM - 11:00 AM",
    type: "meeting",
    location: "Google Meet / Room 4B"
  },
  {
    id: "evt-2",
    title: "Design Review: Acme App V2",
    date: "2026-08-08",
    time: "02:00 PM - 03:00 PM",
    type: "review",
    location: "Virtual Stage"
  },
  {
    id: "evt-3",
    title: "Website Redesign Sprint Milestone",
    date: "2026-08-12",
    time: "All day",
    type: "deadline",
    location: "Project Board"
  },
  {
    id: "evt-4",
    title: "Q4 Marketing Strategy All-Hands",
    date: "2026-08-15",
    time: "11:00 AM - 12:30 PM",
    type: "meeting",
    location: "Auditorium A"
  }
];
