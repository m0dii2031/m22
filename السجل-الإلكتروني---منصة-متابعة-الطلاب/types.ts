
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'assignment' | 'project' | 'achievement';
  mediaUrl?: string; // Base64 string for images/videos
  mediaType?: 'image' | 'video';
  link?: string;
}

export interface DailyFollowUp {
  date: string;
  participation: number;
  homework: number;
  book: number;
  discipline: number;
  notes: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  section: string;
  avatar: string;
  attendanceRate: number;
  averageGrade: number;
  behaviorScore: number; // 0-100
  recentGrades: { subject: string; score: number }[];
  attendanceHistory: { date: string; status: 'present' | 'absent' | 'late' }[];
  behavioralNotes: { 
    date: string; 
    note: string; 
    type: 'positive' | 'negative';
    fileUrl?: string;
    fileName?: string;
    fileType?: string;
  }[];
  parentContact: string;
  email: string;
  portfolioItems: PortfolioItem[];
  dailyFollowUp: DailyFollowUp[]; // New field for historical tracking
}

export interface DashboardStats {
  totalStudents: number;
  averageAttendance: number;
  topPerformers: number;
  criticalStudents: number;
}

export type View = 'dashboard' | 'students' | 'student-detail' | 'attendance' | 'reports' | 'portfolio-public' | 'follow-up';
