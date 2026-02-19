
import { Student } from './types';

export const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'أحمد محمد علي',
    grade: 'العاشر',
    section: 'أ',
    avatar: 'https://picsum.photos/seed/stu1/200',
    attendanceRate: 95,
    averageGrade: 88,
    behaviorScore: 92,
    recentGrades: [
      { subject: 'الرياضيات', score: 85 },
      { subject: 'العلوم', score: 90 },
      { subject: 'اللغة العربية', score: 92 }
    ],
    attendanceHistory: [
      { date: '2024-05-01', status: 'present' },
      { date: '2024-05-02', status: 'present' }
    ],
    behavioralNotes: [
      { date: '2024-04-20', note: 'مشاركة متميزة في الإذاعة المدرسية', type: 'positive' }
    ],
    parentContact: '0501234567',
    email: 'ahmed.m@example.com',
    portfolioItems: [
      { id: 'p1', title: 'مشروع البحث العلمي', description: 'بحث حول الطاقة المتجددة في المملكة العربية السعودية', date: '2024-03-12', type: 'project' },
      { id: 'p2', title: 'واجب الرياضيات المتقدمة', description: 'حل مسائل التفاضل والتكامل للمستوى المتقدم', date: '2024-04-05', type: 'assignment' }
    ],
    dailyFollowUp: []
  },
  {
    id: '2',
    name: 'سارة خالد محمود',
    grade: 'العاشر',
    section: 'ب',
    avatar: 'https://picsum.photos/seed/stu2/200',
    attendanceRate: 82,
    averageGrade: 75,
    behaviorScore: 85,
    recentGrades: [
      { subject: 'الرياضيات', score: 70 },
      { subject: 'العلوم', score: 78 },
      { subject: 'اللغة العربية', score: 80 }
    ],
    attendanceHistory: [
      { date: '2024-05-01', status: 'absent' },
      { date: '2024-05-02', status: 'present' }
    ],
    behavioralNotes: [
      { date: '2024-04-15', note: 'تأخر متكرر في تسليم الواجبات', type: 'negative' }
    ],
    parentContact: '0507654321',
    email: 'sara.k@example.com',
    portfolioItems: [
      { id: 'p3', title: 'قصيدة لغتي هويتي', description: 'كتابة قصيدة بمناسبة اليوم العالمي للغة العربية', date: '2023-12-18', type: 'achievement' }
    ],
    dailyFollowUp: []
  },
  {
    id: '3',
    name: 'يوسف إبراهيم العتيبي',
    grade: 'الحادي عشر',
    section: 'أ',
    avatar: 'https://picsum.photos/seed/stu3/200',
    attendanceRate: 98,
    averageGrade: 94,
    behaviorScore: 98,
    recentGrades: [
      { subject: 'الفيزياء', score: 96 },
      { subject: 'الكيمياء', score: 92 },
      { subject: 'اللغة الإنجليزية', score: 95 }
    ],
    attendanceHistory: [
      { date: '2024-05-01', status: 'present' },
      { date: '2024-05-02', status: 'present' }
    ],
    behavioralNotes: [
      { date: '2024-04-25', note: 'قائد بالفطرة في الأنشطة الجماعية', type: 'positive' }
    ],
    parentContact: '0555555555',
    email: 'yousef.e@example.com',
    portfolioItems: [],
    dailyFollowUp: []
  }
];
