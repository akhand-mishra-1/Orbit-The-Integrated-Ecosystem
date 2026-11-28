

export const studentProfile = {
  name: "Akhand Mishra",
  role: "Student",
  email: "akhand.mishra@orbit.edu",
  phone: "+91 98765 43210",
  rollNo: "21BCS108",
  regNo: "ORB-2021-CS-0492",
  program: "Bachelor of Technology (B.Tech)",
  department: "Computer Science & Engineering",
  currentSemester: "7th Semester",
  currentDate: "Tue, 14 Oct 2025",
  academicYear: "2025 - 2026",
  batch: "2022 - 2026",
  cgpa: "8.4",
  cgpaMax: "10",
  creditsEarned: "96",
  totalCredits: "120",
  enrolledSubjects: 5,
  rank: "Top 12%",
  avatar: "",
  semesters: ["7th Semester", "6th Semester", "5th Semester", "4th Semester", "3rd Semester", "2nd Semester", "1st Semester"]
};

export const dashboardStats = {
  myCourses: {
    count: 5,
    subtitle: "Active this semester"
  },
  attendance: {
    percentage: 87,
    change: "↑ 2%",
    subtitle: "Overall attendance",
    positive: true
  },
  pendingAssignments: {
    count: 3,
    subtitle: "Due this week"
  },
  cgpa: {
    value: "8.4",
    subtitle: "Out of 10"
  }
};

export const todaySchedule = [
  {
    id: 1,
    time: "09:00 AM",
    subject: "Data Structures",
    code: "CS301",
    room: "Room B-201",
    type: "lecture",
    status: "done"
  },
  {
    id: 2,
    time: "11:00 AM",
    subject: "Computer Networks",
    code: "CS304",
    room: "Room B-305",
    type: "lecture",
    status: "ongoing"
  },
  {
    id: 3,
    time: "01:00 PM",
    subject: "Lunch Break",
    code: "BREAK",
    room: "Cafeteria",
    type: "break",
    status: "upcoming"
  },
  {
    id: 4,
    time: "02:00 PM",
    subject: "Project Discussion",
    code: "CS305",
    room: "Room A-105",
    type: "discussion",
    status: "upcoming"
  }
];

export const recentActivities = [
  {
    id: 1,
    title: "New assignment posted",
    subject: "Operating Systems",
    time: "2 hours ago",
    type: "assignment",
    iconType: "doc"
  },
  {
    id: 2,
    title: "Your attendance was marked",
    subject: "Database Management",
    time: "5 hours ago",
    type: "attendance",
    iconType: "check"
  },
  {
    id: 3,
    title: "Notice: Mid-Sem Exam Schedule",
    subject: "Academic",
    time: "1 day ago",
    type: "notice",
    iconType: "megaphone"
  },
  {
    id: 4,
    title: "Grade released",
    subject: "Data Structures",
    time: "2 days ago",
    type: "grade",
    iconType: "award"
  }
];

export const miniCalendar = {
  month: "October 2025",
  activeDay: 14,
  daysWithDots: [9, 20],
  // Grid layout for October 2025 (starts on Wednesday, so Sun/Mon/Tue of prev month 28, 29, 30)
  calendarGrid: [
    { day: 28, isPrevMonth: true },
    { day: 29, isPrevMonth: true },
    { day: 30, isPrevMonth: true },
    { day: 1, isCurrent: true },
    { day: 2, isCurrent: true },
    { day: 3, isCurrent: true },
    { day: 4, isCurrent: true },
    { day: 5, isCurrent: true },
    { day: 6, isCurrent: true },
    { day: 7, isCurrent: true },
    { day: 8, isCurrent: true },
    { day: 9, isCurrent: true, hasDot: true },
    { day: 10, isCurrent: true },
    { day: 11, isCurrent: true },
    { day: 12, isCurrent: true },
    { day: 13, isCurrent: true },
    { day: 14, isCurrent: true, isToday: true },
    { day: 15, isCurrent: true },
    { day: 16, isCurrent: true },
    { day: 17, isCurrent: true },
    { day: 18, isCurrent: true },
    { day: 19, isCurrent: true },
    { day: 20, isCurrent: true, hasDot: true },
    { day: 21, isCurrent: true },
    { day: 22, isCurrent: true },
    { day: 23, isCurrent: true },
    { day: 24, isCurrent: true },
    { day: 25, isCurrent: true },
    { day: 26, isCurrent: true },
    { day: 27, isCurrent: true },
    { day: 28, isCurrent: true },
    { day: 29, isCurrent: true },
    { day: 30, isCurrent: true },
    { day: 31, isCurrent: true },
    { day: 1, isNextMonth: true }
  ]
};

export const coursesList = [
  {
    id: "CS301",
    code: "CS301",
    title: "Data Structures and Algorithms",
    faculty: "Prof. R. Sharma",
    credits: 4,
    progress: 78,
    grade: "A-",
    gradeLabel: "Current Grade",
    themeColor: "orange",
    colorHex: "#FF6500",
    barBg: "bg-[#FF6500]",
    overview: "This course covers fundamental data structures and algorithms including arrays, linked lists, trees, graphs, and their applications.",
    topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "Sorting", "Searching"],
    materials: [
      { id: "m1", title: "Lecture 1 - Introduction to Data Structures", type: "PDF", size: "2.4 MB", date: "Oct 10, 2025" },
      { id: "m2", title: "Arrays and Linked Lists", type: "Video", size: "45 min", date: "Oct 08, 2025" },
      { id: "m3", title: "Recursion and Backtracking", type: "PDF", size: "3.1 MB", date: "Oct 05, 2025" },
      { id: "m4", title: "Graph Algorithms", type: "Video", size: "58 min", date: "Oct 01, 2025" }
    ],
    upcoming: [
      { title: "Assignment 3", due: "Due Oct 16, 2025" },
      { title: "Quiz 2", due: "Due Oct 22, 2025" },
      { title: "Project Submission", due: "Due Nov 05, 2025" }
    ]
  },
  {
    id: "CS302",
    code: "CS302",
    title: "Database Management Systems",
    faculty: "Prof. A. Verma",
    credits: 4,
    progress: 65,
    grade: "B+",
    gradeLabel: "Current Grade",
    themeColor: "coral",
    colorHex: "#FF6500",
    barBg: "bg-[#FF6500]",
    overview: "Relational models, SQL optimization, ACID transactions, normalization, and distributed NoSQL databases.",
    topics: ["Relational Model", "SQL Queries", "3NF/BCNF", "Transactions", "Indexing", "NoSQL"],
    materials: [
      { id: "m5", title: "Relational Algebra and Advanced SQL", type: "PDF", size: "3.8 MB", date: "Oct 11, 2025" },
      { id: "m6", title: "Indexing and B+ Tree Implementation", type: "PDF", size: "1.9 MB", date: "Oct 07, 2025" }
    ],
    upcoming: [
      { title: "Final Report", due: "Due Nov 05, 2025" }
    ]
  },
  {
    id: "CS303",
    code: "CS303",
    title: "Operating Systems",
    faculty: "Prof. S. Sen",
    credits: 4,
    progress: 42,
    grade: "B",
    gradeLabel: "Current Grade",
    themeColor: "coral",
    colorHex: "#FF6500",
    barBg: "bg-[#FF6500]",
    overview: "Processes, threads, CPU scheduling, semaphores, memory paging, file systems, and concurrency.",
    topics: ["Processes", "CPU Scheduling", "Mutex", "Deadlocks", "Virtual Memory"],
    materials: [
      { id: "m7", title: "Process Synchronization & Semaphores", type: "PDF", size: "4.1 MB", date: "Oct 09, 2025" }
    ],
    upcoming: [
      { title: "Assignment 2", due: "Due Oct 16, 2025" }
    ]
  },
  {
    id: "CS304",
    code: "CS304",
    title: "Computer Networks",
    faculty: "Prof. K. Iyer",
    credits: 3,
    progress: 85,
    grade: "A",
    gradeLabel: "Current Grade",
    themeColor: "green",
    colorHex: "#10B981",
    barBg: "bg-[#10B981]",
    overview: "OSI and TCP/IP stack, socket programming, routing protocols, and network architecture.",
    topics: ["OSI/TCP", "Routing", "TCP Congestion", "DNS & HTTP/3", "Security"],
    materials: [
      { id: "m8", title: "Wireshark Packet Analysis Guide", type: "PDF", size: "5.2 MB", date: "Oct 12, 2025" }
    ],
    upcoming: [
      { title: "Lab Report", due: "Due Oct 18, 2025" }
    ]
  }
];

export const upcomingDeadlines = [
  {
    id: "d1",
    title: "Assignment 2",
    course: "Operating Systems",
    code: "CS303",
    dueDate: "Oct 16, 2025",
    badge: "2 days left",
    badgeType: "urgent",
    iconType: "doc"
  },
  {
    id: "d2",
    title: "Lab Report",
    course: "Computer Networks",
    code: "CS304",
    dueDate: "Oct 18, 2025",
    badge: "4 days left",
    badgeType: "warning",
    iconType: "doc"
  },
  {
    id: "d3",
    title: "Project Submission",
    course: "Software Engineering",
    code: "CS305",
    dueDate: "Oct 25, 2025",
    badge: "11 days left",
    badgeType: "normal",
    iconType: "globe"
  }
];

export const attendanceOverview = {
  percentage: 87,
  label: "Overall",
  present: "42/48",
  absent: "3/48",
  leave: "1/48",
  notMarked: "2/48"
};

export const performanceOverview = {
  currentCgpa: "8.4 / 10",
  creditsEarned: "96 / 120",
  subjectsCount: 5,
  rank: "Top 12%",
  monthlyPoints: [
    { month: "Aug", score: 4.8 },
    { month: "Sep", score: 6.2 },
    { month: "Oct", score: 7.5 },
    { month: "Nov", score: 6.9 },
    { month: "Dec", score: 8.8 }
  ]
};

export const cgpaTrendData = [
  { semester: "1st", gpa: 7.8 },
  { semester: "2nd", gpa: 8.0 },
  { semester: "3rd", gpa: 7.9 },
  { semester: "4th", gpa: 8.1 },
  { semester: "5th", gpa: 8.2 },
  { semester: "6th", gpa: 8.3 },
  { semester: "7th", gpa: 8.4 }
];

export const noticesBrief = [
  {
    id: "nb1",
    title: "Mid-Sem Examination Schedule",
    office: "Academic Office",
    date: "Oct 12",
    iconType: "megaphone",
    iconBg: "bg-orange-50 text-[#FF6500]"
  },
  {
    id: "nb2",
    title: "Workshop on AI & ML",
    office: "Computer Science Dept.",
    date: "Oct 10",
    iconType: "info",
    iconBg: "bg-blue-50 text-blue-600"
  },
  {
    id: "nb3",
    title: "Library Timing Update",
    office: "Administration",
    date: "Oct 08",
    iconType: "bell",
    iconBg: "bg-emerald-50 text-emerald-600"
  }
];

export const noticesList = [
  {
    id: "n1",
    title: "Mid-Sem Examination Schedule",
    office: "Academic Office",
    date: "Oct 12, 2025",
    category: "Examination",
    isImportant: true,
    content: "The Mid-Semester Examinations for B.Tech 7th Semester will commence from November 10, 2025. All students are advised to check their room allocations and ensure clear fee dues prior to downloading hall tickets."
  },
  {
    id: "n2",
    title: "Workshop on AI & ML",
    office: "Computer Science Dept.",
    date: "Oct 10, 2025",
    category: "Academic",
    isImportant: false,
    content: "Department of CSE is organizing a 3-day practical hands-on workshop on Large Language Models, Fine-tuning, and Agentic Workflows in collaboration with industry partners on October 22-24 in Lab 4."
  },
  {
    id: "n3",
    title: "Library Timing Update",
    office: "Administration",
    date: "Oct 08, 2025",
    category: "General",
    isImportant: false,
    content: "In light of upcoming mid-semester examinations, the Central Library will remain open 24/7 with dedicated study halls and high-speed Wi-Fi starting from October 20 through November 20."
  },
  {
    id: "n4",
    title: "Placement Drive - Infosys",
    office: "Training & Placement Cell",
    date: "Oct 05, 2025",
    category: "Placement",
    isImportant: true,
    content: "Infosys Specialist Programmer and Digital Specialist Engineer drive registration closes on October 18, 2025. Eligible branches: CSE, IT, ECE with CGPA 7.0 and above with zero active backlogs."
  },
  {
    id: "n5",
    title: "College Fest Registration Open",
    office: "Student Affairs",
    date: "Oct 02, 2025",
    category: "General",
    isImportant: false,
    content: "Annual cultural and technical festival 'ORBITRON 2025' is scheduled for December 15-18. Student club registration for hackathons, robowars, and music competitions is now open."
  }
];

export const feeDetails = {
  semesterLabel: "7th Semester",
  totalFee: 12400,
  paidAmount: 10000,
  pendingAmount: 2400,
  dueDate: "Oct 30, 2025",
  history: [
    {
      id: "f1",
      title: "Semester Fee (Part 1)",
      date: "Jul 12, 2025",
      amount: "₹ 5,000",
      status: "Paid",
      receiptNo: "REC-2025-0789",
      mode: "UPI (Google Pay)"
    },
    {
      id: "f2",
      title: "Library Fee",
      date: "Jul 12, 2025",
      amount: "₹ 1,000",
      status: "Paid",
      receiptNo: "REC-2025-0790",
      mode: "Net Banking"
    },
    {
      id: "f3",
      title: "Lab Fee",
      date: "Jul 12, 2025",
      amount: "₹ 1,500",
      status: "Paid",
      receiptNo: "REC-2025-0791",
      mode: "Net Banking"
    },
    {
      id: "f4",
      title: "Semester Fee (Part 2)",
      date: "Pending",
      amount: "₹ 2,400",
      status: "Pending",
      dueDate: "Oct 30, 2025",
      receiptNo: null,
      mode: null
    }
  ]
};

export const assignmentsList = [
  {
    id: "a1",
    title: "Assignment 2",
    course: "Operating Systems",
    courseCode: "CS303",
    due: "Due Oct 16, 2025",
    daysLeft: "2 days left",
    status: "Pending",
    urgent: true,
    description: "Implement multi-threaded producer-consumer problem using POSIX semaphores and mutex locks with starvation prevention.",
    points: 100
  },
  {
    id: "a2",
    title: "Lab Report",
    course: "Computer Networks",
    courseCode: "CS304",
    due: "Due Oct 18, 2025",
    daysLeft: "4 days left",
    status: "Pending",
    urgent: false,
    description: "Submit detailed trace analysis of DNS queries and TCP 3-way handshakes captured using Wireshark on university LAN.",
    points: 50
  },
  {
    id: "a3",
    title: "Project Submission",
    course: "Software Engineering",
    courseCode: "CS305",
    due: "Due Oct 25, 2025",
    daysLeft: "11 days left",
    status: "Pending",
    urgent: false,
    description: "Submit Sprint 2 deliverables including OpenAPI schema documentation, GitHub PR links, and Docker Compose deployment script.",
    points: 150
  },
  {
    id: "a4",
    title: "Quiz 3",
    course: "Data Structures",
    courseCode: "CS301",
    due: "Due Oct 28, 2025",
    daysLeft: "14 days left",
    status: "Pending",
    urgent: false,
    description: "Online timed assessment covering Red-Black Trees, AVL tree rotations, and Disjoint Set Union (DSU) operations.",
    points: 30
  },
  {
    id: "a5",
    title: "Final Report",
    course: "Database Management",
    courseCode: "CS302",
    due: "Due Nov 05, 2025",
    daysLeft: "22 days left",
    status: "Pending",
    urgent: false,
    description: "Complete relational database architecture report for campus event reservation system including BCNF normalization proofs.",
    points: 100
  },
  {
    id: "a6",
    title: "Assignment 1",
    course: "Data Structures",
    courseCode: "CS301",
    due: "Submitted Oct 02, 2025",
    daysLeft: "Completed",
    status: "Submitted",
    score: "96 / 100",
    description: "Implement custom sorting comparison benchmark and asymptotic execution timer.",
    points: 100
  }
];

export const attendanceDetails = {
  percentage: 87,
  change: "+ 2%",
  totalClasses: 48,
  present: 42,
  absent: 3,
  leave: 1,
  notMarked: 2,
  courseWise: [
    { name: "Data Structures", code: "CS301", percentage: 90, attended: 27, total: 30, color: "#10B981" },
    { name: "DBMS", code: "CS302", percentage: 82, attended: 23, total: 28, color: "#10B981" },
    { name: "Operating Systems", code: "CS303", percentage: 78, attended: 21, total: 27, color: "#F59E0B" },
    { name: "Computer Networks", code: "CS304", percentage: 88, attended: 23, total: 26, color: "#10B981" },
    { name: "Software Engineering", code: "CS305", percentage: 89, attended: 25, total: 28, color: "#10B981" }
  ]
};

export const weeklyTimetable = {
  dateRange: "Oct 13 - Oct 19, 2025",
  timeSlots: [
    "08:00 - 09:00",
    "09:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 01:00",
    "01:00 - 02:00",
    "02:00 - 03:00",
    "03:00 - 04:00"
  ],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  schedule: {
    Mon: [
      { type: "free", label: "Self Study / Library" },
      { type: "class", subject: "Data Structures", code: "CS301", room: "B-201", color: "indigo" },
      { type: "class", subject: "DBMS", code: "CS302", room: "B-301", color: "orange" },
      { type: "class", subject: "Computer Networks", code: "CS304", room: "B-305", color: "amber" },
      { type: "break", label: "Lunch Break", room: "Cafeteria" },
      { type: "free" },
      { type: "class", subject: "Operating Systems Lab", code: "CS303", room: "Lab 2", color: "rose" },
      { type: "class", subject: "Operating Systems Lab", code: "CS303", room: "Lab 2", color: "rose" }
    ],
    Tue: [
      { type: "free" },
      { type: "free" },
      { type: "class", subject: "DBMS", code: "CS302", room: "B-301", color: "orange" },
      { type: "free" },
      { type: "break", label: "Lunch Break", room: "Cafeteria" },
      { type: "class", subject: "Data Structures", code: "CS301", room: "B-201", color: "indigo" },
      { type: "class", subject: "Operating Systems", code: "CS303", room: "A-404", color: "rose" },
      { type: "free" }
    ],
    Wed: [
      { type: "free" },
      { type: "free" },
      { type: "free" },
      { type: "class", subject: "Computer Networks", code: "CS304", room: "B-305", color: "amber" },
      { type: "break", label: "Lunch Break", room: "Cafeteria" },
      { type: "class", subject: "Operating Systems", code: "CS303", room: "A-404", color: "rose" },
      { type: "free" },
      { type: "class", subject: "Operating Systems", code: "CS303", room: "A-404", color: "rose" }
    ],
    Thu: [
      { type: "free" },
      { type: "free" },
      { type: "free" },
      { type: "free" },
      { type: "break", label: "Lunch Break", room: "Cafeteria" },
      { type: "free" },
      { type: "class", subject: "Operating Systems", code: "CS303", room: "A-404", color: "rose" },
      { type: "free" }
    ],
    Fri: [
      { type: "free" },
      { type: "free" },
      { type: "free" },
      { type: "free" },
      { type: "break", label: "Lunch Break", room: "Cafeteria" },
      { type: "free" },
      { type: "free" },
      { type: "class", subject: "AI Elective Seminar", code: "CS308", room: "Auditorium", color: "emerald" }
    ],
    Sat: [
      { type: "free" },
      { type: "free" },
      { type: "free" },
      { type: "free" },
      { type: "break", label: "Lunch Break", room: "Cafeteria" },
      { type: "free" },
      { type: "free" },
      { type: "free" }
    ]
  }
};
