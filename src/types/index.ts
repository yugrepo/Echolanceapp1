export type Role = 'institute' | 'admin' | null;

export interface Student {
  id: string;
  name: string;
  rollNo: string;
  contact: string;
  email: string;
  batchId: string;
  batchName: string;
  joinDate: string;
  attendancePercent: number;
  feeStatus: 'paid' | 'due' | 'overdue';
  amountDue: number;
  totalFees: number;
  parentContact: string;
}

export interface Batch {
  id: string;
  name: string;
  timing: string;
  course: string;
  days: string;
  studentCount: number;
  maxCapacity: number;
  instructor: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  batchName: string;
  amount: number;
  totalAmount: number;
  status: 'paid' | 'due' | 'overdue';
  dueDate: string;
  lastPaymentDate?: string;
  paymentMethod?: string;
  invoiceNo: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late';

export interface AttendanceRecord {
  date: string; // YYYY-MM-DD
  batchId: string;
  records: {
    [studentId: string]: AttendanceStatus;
  };
}

export interface TestScore {
  studentId: string;
  studentName: string;
  marksObtained: number;
  maxMarks: number;
  grade: string;
  passed: boolean;
}

export interface Exam {
  id: string;
  name: string;
  subject: string;
  batchId: string;
  batchName: string;
  date: string;
  totalMarks: number;
  passingMarks: number;
  scores: TestScore[];
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  startTime: string;
  endTime: string;
  subject: string;
  batchId: string;
  batchName: string;
  teacher: string;
  room: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  targetBatchId: string; // 'all' or batchId
  targetBatchName: string;
  date: string;
  author: string;
  isImportant?: boolean;
}

export interface FAQRule {
  id: string;
  category: string;
  keywords: string[];
  answer: string;
  isActive: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  matchedCategory?: string;
}

export interface InstituteProfile {
  name: string;
  code: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  principalName: string;
  establishedYear: string;
  website: string;
  logoPlaceholder: string;
  notifications: {
    pushEnabled: boolean;
    emailAlerts: boolean;
    feeReminders: boolean;
    attendanceAlerts: boolean;
    weeklyDigest: boolean;
  };
}

// ADMIN TYPES
export type ClientStage = 'Lead' | 'Setup' | 'Live' | 'Churned';
export type ClientPlan = 'Starter' | 'Pro' | 'Enterprise';

export interface AdminClient {
  id: string;
  name: string;
  instituteCode: string;
  contactPerson: string;
  email: string;
  phone: string;
  plan: ClientPlan;
  stage: ClientStage;
  joinDate: string;
  mrr: number;
  billingStatus: 'paid' | 'overdue';
  activeStudents: number;
  storageUsedMB: number;
  storageLimitMB: number;
  chatbotQueriesMonth: number;
  queryLimit: number;
  lastActive: string;
}

export interface SupportTicket {
  id: string;
  clientId: string;
  clientName: string;
  subject: string;
  priority: 'high' | 'medium' | 'low';
  status: 'open' | 'closed';
  createdAt: string;
  updatedAt: string;
  description: string;
  replies: {
    id: string;
    author: string;
    text: string;
    timestamp: string;
    isAdmin: boolean;
  }[];
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Support Specialist' | 'Account Manager' | 'Developer';
  status: 'active' | 'away';
  joinedDate: string;
}

export interface AdminProfile {
  name: string;
  email: string;
  role: string;
  appVersion: string;
  environment: string;
}
