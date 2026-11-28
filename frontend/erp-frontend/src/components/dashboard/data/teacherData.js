

export const teacherProfile = {
  name: "Dr. P. Singh",
  title: "Associate Professor",
  department: "Computer Science & Engineering",
  facultyId: "FAC-CSE-2018-042",
  email: "p.singh@orbit.edu",
  phone: "+91 98123 45678",
  office: "Room 402, Admin & Faculty Block B",
  officeHours: "Mon, Wed, Fri: 03:30 PM - 05:00 PM",
  avatar: "",
  currentSemester: "7th Semester",
  currentDate: "Tue, 14 Oct 2025",
  academicYear: "2025 - 2026",
  semesters: ["7th Semester", "6th Semester", "5th Semester", "4th Semester", "3rd Semester", "2nd Semester", "1st Semester"],
  specializations: ["Distributed Systems", "Cloud Computing", "Database Architectures", "Algorithms Design"],
  qualifications: "Ph.D. in Computer Science (IIT Delhi), M.Tech (CSE), B.Tech (CSE)"
};

export const teacherStats = {
  myCourses: {
    count: 4,
    subtitle: "Active this semester"
  },
  totalStudents: {
    count: 186,
    subtitle: "Across all courses"
  },
  pendingAssignments: {
    count: 28,
    subtitle: "Need grading"
  },
  averagePerformance: {
    value: "82%",
    change: "+ 5%",
    subtitle: "Across all courses",
    positive: true
  }
};

export const todayScheduleTeacher = [
  {
    id: 1,
    time: "09:00 AM - 10:00 AM",
    course: "Data Structures",
    code: "CSE301",
    type: "Lecture",
    room: "Room B-201",
    studentsCount: 120,
    status: "ongoing"
  },
  {
    id: 2,
    time: "11:00 AM - 12:00 PM",
    course: "Database Management",
    code: "CSE302",
    type: "Lecture",
    room: "Room B-305",
    studentsCount: 90,
    status: "upcoming"
  },
  {
    id: 3,
    time: "01:00 PM - 02:00 PM",
    course: "Faculty Meeting",
    code: "Department Room",
    type: "Meeting",
    room: "Admin Block",
    studentsCount: null,
    status: "upcoming"
  },
  {
    id: 4,
    time: "02:30 PM - 03:30 PM",
    course: "Operating Systems",
    code: "CSE303",
    type: "Lab",
    room: "Lab-1",
    studentsCount: 95,
    status: "upcoming"
  }
];

export const courseWiseOverviewData = [
  {
    code: "CSE301",
    name: "Data Structures",
    enrolled: 120,
    averageScore: 78
  },
  {
    code: "CSE302",
    name: "DBMS",
    enrolled: 90,
    averageScore: 84
  },
  {
    code: "CSE303",
    name: "Operating Systems",
    enrolled: 95,
    averageScore: 76
  },
  {
    code: "CSE304",
    name: "Computer Networks",
    enrolled: 85,
    averageScore: 88
  }
];

export const upcomingTasksTeacher = [
  {
    id: 1,
    title: "Grade Assignment 2",
    course: "Data Structures",
    code: "CSE301",
    details: "12 submissions",
    due: "Due Today",
    isUrgent: true,
    action: "grade"
  },
  {
    id: 2,
    title: "Prepare Quiz 3",
    course: "Operating Systems",
    code: "CSE303",
    details: "3 days left",
    due: "Due Oct 16",
    isUrgent: false,
    action: "prepare"
  },
  {
    id: 3,
    title: "Update Course Material",
    course: "DBMS",
    code: "CSE302",
    details: "5 days left",
    due: "Due Oct 18",
    isUrgent: false,
    action: "upload"
  },
  {
    id: 4,
    title: "Publish Mid-Sem Marks",
    course: "Computer Networks",
    code: "CSE304",
    details: "7 days left",
    due: "Due Oct 20",
    isUrgent: false,
    hasWarning: true,
    action: "publish"
  }
];

export const teacherCourses = [
  {
    id: "CSE301",
    code: "CSE301",
    title: "Data Structures and Algorithms",
    studentsCount: 120,
    iconType: "layers",
    color: "#FF6500",
    bgColor: "bg-orange-50",
    textColor: "text-orange-600",
    borderColor: "border-orange-200",
    progress: 72,
    credits: 4,
    lecturesCompleted: 26,
    totalLectures: 36,
    semester: "7th Semester",
    nextClass: "Today, 09:00 AM (Room B-201)"
  },
  {
    id: "CSE302",
    code: "CSE302",
    title: "Database Management Systems",
    studentsCount: 90,
    iconType: "database",
    color: "#8B5CF6",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
    borderColor: "border-purple-200",
    progress: 68,
    credits: 4,
    lecturesCompleted: 22,
    totalLectures: 32,
    semester: "7th Semester",
    nextClass: "Today, 11:00 AM (Room B-305)"
  },
  {
    id: "CSE303",
    code: "CSE303",
    title: "Operating Systems",
    studentsCount: 95,
    iconType: "cpu",
    color: "#EF4444",
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    borderColor: "border-red-200",
    progress: 60,
    credits: 4,
    lecturesCompleted: 18,
    totalLectures: 30,
    semester: "7th Semester",
    nextClass: "Today, 02:30 PM (Lab-1)"
  },
  {
    id: "CSE304",
    code: "CSE304",
    title: "Computer Networks",
    studentsCount: 85,
    iconType: "network",
    color: "#10B981",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
    borderColor: "border-emerald-200",
    progress: 80,
    credits: 3,
    lecturesCompleted: 28,
    totalLectures: 35,
    semester: "7th Semester",
    nextClass: "Tomorrow, 10:00 AM (Room B-204)"
  }
];

export const recentSubmissionsTeacher = [
  {
    id: "sub-1",
    student: "Aarav Sharma",
    avatar: "A",
    avatarBg: "bg-indigo-100 text-indigo-700",
    assignment: "Assignment 2",
    course: "CSE301",
    submittedOn: "Oct 14, 10:24 AM",
    status: "Pending",
    statusColor: "bg-amber-50 text-amber-600 border border-amber-200/60",
    score: null,
    maxScore: 20,
    submissionFile: "aarav_avl_tree_impl.zip"
  },
  {
    id: "sub-2",
    student: "Neha Verma",
    avatar: "N",
    avatarBg: "bg-emerald-100 text-emerald-700",
    assignment: "Lab Report 1",
    course: "CSE302",
    submittedOn: "Oct 14, 09:12 AM",
    status: "Submitted",
    statusColor: "bg-teal-50 text-teal-600 border border-teal-200/60",
    score: null,
    maxScore: 25,
    submissionFile: "neha_sql_normalization.pdf"
  },
  {
    id: "sub-3",
    student: "Rohit Kumar",
    avatar: "R",
    avatarBg: "bg-blue-100 text-blue-700",
    assignment: "Quiz 2",
    course: "CSE303",
    submittedOn: "Oct 13, 08:45 PM",
    status: "Graded",
    statusColor: "bg-emerald-50 text-emerald-600 border border-emerald-200/60",
    score: 18,
    maxScore: 20,
    submissionFile: "rohit_cpu_scheduling.pdf"
  },
  {
    id: "sub-4",
    student: "Priya Singh",
    avatar: "P",
    avatarBg: "bg-orange-100 text-orange-700",
    assignment: "Assignment 1",
    course: "CSE301",
    submittedOn: "Oct 13, 07:30 PM",
    status: "Graded",
    statusColor: "bg-emerald-50 text-emerald-600 border border-emerald-200/60",
    score: 19,
    maxScore: 20,
    submissionFile: "priya_linked_lists.pdf"
  },
  {
    id: "sub-5",
    student: "Karan Patel",
    avatar: "K",
    avatarBg: "bg-sky-100 text-sky-700",
    assignment: "Project Proposal",
    course: "CSE304",
    submittedOn: "Oct 13, 05:20 PM",
    status: "Pending",
    statusColor: "bg-amber-50 text-amber-600 border border-amber-200/60",
    score: null,
    maxScore: 30,
    submissionFile: "karan_sdn_controller_doc.pdf"
  }
];

export const performanceTrendTeacher = {
  courseCode: "CSE301",
  classAverage: 78,
  myClassAverage: 82,
  improvement: "+4%",
  assessments: [
    { name: "Quiz 1", classAvg: 68, myClassAvg: 72 },
    { name: "Quiz 2", classAvg: 75, myClassAvg: 79 },
    { name: "Assignment 1", classAvg: 74, myClassAvg: 80 },
    { name: "Mid-Sem", classAvg: 78, myClassAvg: 82 }
  ]
};

export const noticesAnnouncementsTeacher = [
  {
    id: 1,
    title: "Mid-Sem Exam Schedule",
    office: "Academic Office",
    date: "Oct 12, 2025",
    iconType: "megaphone",
    iconBg: "bg-orange-50 text-[#FF6500]"
  },
  {
    id: 2,
    title: "Faculty Meeting",
    office: "CSE Department",
    date: "Oct 10, 2025",
    iconType: "users",
    iconBg: "bg-purple-50 text-purple-600"
  },
  {
    id: 3,
    title: "Syllabus Update for CSE301",
    office: "CSE Department",
    date: "Oct 08, 2025",
    iconType: "file",
    iconBg: "bg-orange-50 text-[#FF6500]"
  },
  {
    id: 4,
    title: "New Lab Session Timing",
    office: "Administration",
    date: "Oct 05, 2025",
    iconType: "clock",
    iconBg: "bg-amber-50 text-amber-600"
  }
];

// Student Roster for Dr. P. Singh's classes (Sample across 186 students)
export const enrolledStudentsTeacher = [
  { id: "STU-001", name: "Aarav Sharma", rollNo: "21BCS101", course: "CSE301", email: "aarav.s@orbit.edu", attendance: "92%", currentGrade: "A", status: "Active" },
  { id: "STU-002", name: "Neha Verma", rollNo: "21BCS102", course: "CSE302", email: "neha.v@orbit.edu", attendance: "96%", currentGrade: "A+", status: "Active" },
  { id: "STU-003", name: "Rohit Kumar", rollNo: "21BCS103", course: "CSE303", email: "rohit.k@orbit.edu", attendance: "84%", currentGrade: "B+", status: "Active" },
  { id: "STU-004", name: "Priya Singh", rollNo: "21BCS104", course: "CSE301", email: "priya.s@orbit.edu", attendance: "94%", currentGrade: "A", status: "Active" },
  { id: "STU-005", name: "Karan Patel", rollNo: "21BCS105", course: "CSE304", email: "karan.p@orbit.edu", attendance: "78%", currentGrade: "B", status: "Warning" },
  { id: "STU-006", name: "Ananya Iyer", rollNo: "21BCS106", course: "CSE301", email: "ananya.i@orbit.edu", attendance: "98%", currentGrade: "A+", status: "Active" },
  { id: "STU-007", name: "Devansh Rastogi", rollNo: "21BCS107", course: "CSE302", email: "devansh.r@orbit.edu", attendance: "88%", currentGrade: "B+", status: "Active" },
  { id: "STU-008", name: "Akhand Mishra", rollNo: "21BCS108", course: "CSE301", email: "akhand.mishra@orbit.edu", attendance: "90%", currentGrade: "A", status: "Active" },
  { id: "STU-009", name: "Sanya Gupta", rollNo: "21BCS109", course: "CSE303", email: "sanya.g@orbit.edu", attendance: "86%", currentGrade: "B+", status: "Active" },
  { id: "STU-010", name: "Vikram Malhotra", rollNo: "21BCS110", course: "CSE304", email: "vikram.m@orbit.edu", attendance: "91%", currentGrade: "A", status: "Active" },
  { id: "STU-011", name: "Meera Nair", rollNo: "21BCS111", course: "CSE301", email: "meera.n@orbit.edu", attendance: "95%", currentGrade: "A+", status: "Active" },
  { id: "STU-012", name: "Kabir Joshi", rollNo: "21BCS112", course: "CSE302", email: "kabir.j@orbit.edu", attendance: "82%", currentGrade: "B", status: "Active" }
];

export const weeklyTimetableTeacher = [
  { day: "Monday", slots: [
    { time: "09:00 - 10:00", subject: "CSE301 Lecture", room: "B-201", type: "lecture" },
    { time: "11:00 - 12:00", subject: "CSE302 Lecture", room: "B-305", type: "lecture" },
    { time: "02:00 - 04:00", subject: "CSE301 Data Structures Lab", room: "Lab-3", type: "lab" }
  ]},
  { day: "Tuesday", slots: [
    { time: "09:00 - 10:00", subject: "CSE301 Lecture", room: "B-201", type: "lecture" },
    { time: "11:00 - 12:00", subject: "CSE302 Lecture", room: "B-305", type: "lecture" },
    { time: "01:00 - 02:00", subject: "Faculty Meeting", room: "Admin Block", type: "meeting" },
    { time: "02:30 - 03:30", subject: "CSE303 Lab Session", room: "Lab-1", type: "lab" }
  ]},
  { day: "Wednesday", slots: [
    { time: "10:00 - 11:00", subject: "CSE304 Networks Lecture", room: "B-204", type: "lecture" },
    { time: "02:00 - 03:30", subject: "Student Office Mentoring", room: "Room 402", type: "office" }
  ]},
  { day: "Thursday", slots: [
    { time: "09:00 - 10:00", subject: "CSE303 Operating Systems", room: "B-202", type: "lecture" },
    { time: "11:00 - 01:00", subject: "CSE302 DBMS Practical", room: "Lab-2", type: "lab" },
    { time: "03:00 - 04:00", subject: "Curriculum Revision Committee", room: "Admin Conf Room", type: "meeting" }
  ]},
  { day: "Friday", slots: [
    { time: "09:00 - 10:00", subject: "CSE304 Computer Networks", room: "B-204", type: "lecture" },
    { time: "10:30 - 11:30", subject: "CSE301 Tutorial & Problem Solving", room: "B-201", type: "lecture" },
    { time: "02:00 - 04:00", subject: "Department Research Colloquium", room: "Seminar Hall 2", type: "meeting" }
  ]}
];
