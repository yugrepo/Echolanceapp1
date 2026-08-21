import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  Role,
  Student,
  Batch,
  FeeRecord,
  AttendanceRecord,
  AttendanceStatus,
  Exam,
  TimetableSlot,
  Announcement,
  FAQRule,
  ChatMessage,
  InstituteProfile,
  AdminClient,
  ClientStage,
  ClientPlan,
  SupportTicket,
  TeamMember,
  AdminProfile,
} from '../types';
import {
  initialInstituteProfile,
  initialBatches,
  initialStudents,
  initialFeeRecords,
  initialAttendanceRecords,
  initialExams,
  initialTimetable,
  initialAnnouncements,
  initialFAQRules,
  initialChatMessages,
  initialAdminProfile,
  initialAdminClients,
  initialSupportTickets,
  initialTeamMembers,
} from '../data/initialData';

interface AppContextType {
  // Auth state
  isFirstOpen: boolean;
  role: Role;
  userEmail: string;
  isTransitionLoading: boolean;
  completeOnboarding: () => void;
  login: (selectedRole: 'institute' | 'admin', email?: string, password?: string) => void;
  logout: () => void;
  setRoleDirectly: (selectedRole: Role) => void;

  // Institute state & actions
  instituteProfile: InstituteProfile;
  updateInstituteProfile: (updated: Partial<InstituteProfile>) => void;
  batches: Batch[];
  addBatch: (batch: Omit<Batch, 'id' | 'studentCount'>) => void;
  students: Student[];
  addStudent: (student: Omit<Student, 'id' | 'rollNo' | 'attendancePercent' | 'feeStatus' | 'amountDue' | 'totalFees'> & { totalFees?: number }) => void;
  updateStudent: (id: string, updated: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  fees: FeeRecord[];
  recordFeePayment: (studentId: string, amount: number, paymentMethod: string) => void;
  attendanceRecords: AttendanceRecord[];
  markAttendance: (date: string, batchId: string, studentId: string, status: AttendanceStatus) => void;
  markBatchAll: (date: string, batchId: string, status: AttendanceStatus) => void;
  getAttendanceForBatchDate: (date: string, batchId: string) => { [studentId: string]: AttendanceStatus };
  exams: Exam[];
  addExam: (exam: Omit<Exam, 'id' | 'scores'>) => void;
  updateExamScore: (examId: string, studentId: string, marksObtained: number) => void;
  timetable: TimetableSlot[];
  addTimetableSlot: (slot: Omit<TimetableSlot, 'id'>) => void;
  deleteTimetableSlot: (slotId: string) => void;
  announcements: Announcement[];
  postAnnouncement: (announcement: Omit<Announcement, 'id' | 'date'>) => void;
  deleteAnnouncement: (id: string) => void;
  faqRules: FAQRule[];
  addFAQRule: (rule: Omit<FAQRule, 'id'>) => void;
  updateFAQRule: (id: string, updated: Partial<FAQRule>) => void;
  deleteFAQRule: (id: string) => void;
  chatMessages: ChatMessage[];
  sendAIChatMessage: (userText: string) => void;
  clearAIChat: () => void;

  // Admin state & actions
  adminProfile: AdminProfile;
  adminClients: AdminClient[];
  addAdminClient: (client: Omit<AdminClient, 'id' | 'joinDate' | 'storageUsedMB' | 'chatbotQueriesMonth' | 'lastActive'>) => void;
  updateClientStage: (clientId: string, newStage: ClientStage) => void;
  updateClientPlan: (clientId: string, newPlan: ClientPlan) => void;
  supportTickets: SupportTicket[];
  toggleTicketStatus: (ticketId: string) => void;
  addTicketReply: (ticketId: string, text: string, isAdmin?: boolean) => void;
  teamMembers: TeamMember[];
  addTeamMember: (member: Omit<TeamMember, 'id' | 'joinedDate'>) => void;
  removeTeamMember: (memberId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Auth state
  const [isFirstOpen, setIsFirstOpen] = useState<boolean>(true);
  const [role, setRole] = useState<Role>(null);
  const [userEmail, setUserEmail] = useState<string>('');
  const [isTransitionLoading, setIsTransitionLoading] = useState<boolean>(false);

  // Institute state
  const [instituteProfile, setInstituteProfile] = useState<InstituteProfile>(initialInstituteProfile);
  const [batches, setBatches] = useState<Batch[]>(initialBatches);
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [fees, setFees] = useState<FeeRecord[]>(initialFeeRecords);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(initialAttendanceRecords);
  const [exams, setExams] = useState<Exam[]>(initialExams);
  const [timetable, setTimetable] = useState<TimetableSlot[]>(initialTimetable);
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [faqRules, setFaqRules] = useState<FAQRule[]>(initialFAQRules);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);

  // Admin state
  const [adminProfile] = useState<AdminProfile>(initialAdminProfile);
  const [adminClients, setAdminClients] = useState<AdminClient[]>(initialAdminClients);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(initialSupportTickets);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers);

  // Auth Handlers
  const completeOnboarding = () => {
    setIsFirstOpen(false);
  };

  const login = (selectedRole: 'institute' | 'admin', email: string = '', _password: string = '') => {
    setIsTransitionLoading(true);
    setUserEmail(email || (selectedRole === 'institute' ? 'director@apexacademy.edu' : 'marcus@echolance.io'));
    
    // Simulate brief smooth loading splash
    setTimeout(() => {
      setRole(selectedRole);
      setIsTransitionLoading(false);
    }, 600);
  };

  const logout = () => {
    setIsTransitionLoading(true);
    setTimeout(() => {
      setRole(null);
      setUserEmail('');
      setIsTransitionLoading(false);
    }, 400);
  };

  const setRoleDirectly = (selectedRole: Role) => {
    setRole(selectedRole);
  };

  // Institute Actions
  const updateInstituteProfile = (updated: Partial<InstituteProfile>) => {
    setInstituteProfile((prev) => ({ ...prev, ...updated }));
  };

  const addBatch = (newBatch: Omit<Batch, 'id' | 'studentCount'>) => {
    const id = `batch-${Date.now()}`;
    const batch: Batch = {
      ...newBatch,
      id,
      studentCount: 0,
    };
    setBatches((prev) => [...prev, batch]);
  };

  const addStudent = (studentData: Omit<Student, 'id' | 'rollNo' | 'attendancePercent' | 'feeStatus' | 'amountDue' | 'totalFees'> & { totalFees?: number }) => {
    const nextNum = students.length + 101;
    const batch = batches.find((b) => b.id === studentData.batchId);
    const totalFees = studentData.totalFees || 480;
    const newStudent: Student = {
      ...studentData,
      id: `stu-${Date.now()}`,
      rollNo: `APX-${nextNum}`,
      batchName: batch ? batch.name : 'Unassigned',
      attendancePercent: 100,
      feeStatus: 'due',
      amountDue: totalFees,
      totalFees,
    };

    setStudents((prev) => [newStudent, ...prev]);

    // Create fee record for this student
    const newFeeRecord: FeeRecord = {
      id: `fee-${Date.now()}`,
      studentId: newStudent.id,
      studentName: newStudent.name,
      batchName: newStudent.batchName,
      amount: totalFees,
      totalAmount: totalFees,
      status: 'due',
      dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
      invoiceNo: `INV-2026-${String(fees.length + 1).padStart(3, '0')}`,
    };
    setFees((prev) => [newFeeRecord, ...prev]);

    // Update batch student count
    setBatches((prev) =>
      prev.map((b) => (b.id === studentData.batchId ? { ...b, studentCount: b.studentCount + 1 } : b))
    );
  };

  const updateStudent = (id: string, updated: Partial<Student>) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const updatedStudent = { ...s, ...updated };
          if (updated.batchId && updated.batchId !== s.batchId) {
            const b = batches.find((b) => b.id === updated.batchId);
            if (b) updatedStudent.batchName = b.name;
          }
          return updatedStudent;
        }
        return s;
      })
    );
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setFees((prev) => prev.filter((f) => f.studentId !== id));
  };

  const recordFeePayment = (studentId: string, amount: number, paymentMethod: string) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Update student fee status
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          const newAmountDue = Math.max(0, s.amountDue - amount);
          return {
            ...s,
            amountDue: newAmountDue,
            feeStatus: newAmountDue === 0 ? 'paid' : 'due',
          };
        }
        return s;
      })
    );

    // Update or add fee record
    setFees((prev) =>
      prev.map((f) => {
        if (f.studentId === studentId) {
          return {
            ...f,
            amount,
            status: 'paid',
            lastPaymentDate: today,
            paymentMethod,
          };
        }
        return f;
      })
    );
  };

  const markAttendance = (date: string, batchId: string, studentId: string, status: AttendanceStatus) => {
    setAttendanceRecords((prev) => {
      const existingIndex = prev.findIndex((r) => r.date === date && r.batchId === batchId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          records: {
            ...updated[existingIndex].records,
            [studentId]: status,
          },
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            date,
            batchId,
            records: {
              [studentId]: status,
            },
          },
        ];
      }
    });
  };

  const markBatchAll = (date: string, batchId: string, status: AttendanceStatus) => {
    const batchStudents = students.filter((s) => s.batchId === batchId);
    const newRecords: { [id: string]: AttendanceStatus } = {};
    batchStudents.forEach((s) => {
      newRecords[s.id] = status;
    });

    setAttendanceRecords((prev) => {
      const filtered = prev.filter((r) => !(r.date === date && r.batchId === batchId));
      return [...filtered, { date, batchId, records: newRecords }];
    });
  };

  const getAttendanceForBatchDate = (date: string, batchId: string) => {
    const rec = attendanceRecords.find((r) => r.date === date && r.batchId === batchId);
    return rec ? rec.records : {};
  };

  const addExam = (examData: Omit<Exam, 'id' | 'scores'>) => {
    const batch = batches.find((b) => b.id === examData.batchId);
    const batchStudents = students.filter((s) => s.batchId === examData.batchId);
    
    // Seed blank scores for all students in that batch
    const initialScores = batchStudents.map((s) => ({
      studentId: s.id,
      studentName: s.name,
      marksObtained: Math.round(examData.totalMarks * 0.75), // initial sensible placeholder
      maxMarks: examData.totalMarks,
      grade: 'B+',
      passed: true,
    }));

    const newExam: Exam = {
      ...examData,
      id: `exam-${Date.now()}`,
      batchName: batch ? batch.name : 'General',
      scores: initialScores,
    };

    setExams((prev) => [newExam, ...prev]);
  };

  const updateExamScore = (examId: string, studentId: string, marksObtained: number) => {
    setExams((prev) =>
      prev.map((exam) => {
        if (exam.id === examId) {
          const updatedScores = exam.scores.map((score) => {
            if (score.studentId === studentId) {
              const percent = (marksObtained / exam.totalMarks) * 100;
              let grade = 'F';
              if (percent >= 90) grade = 'A+';
              else if (percent >= 80) grade = 'A';
              else if (percent >= 70) grade = 'B+';
              else if (percent >= 60) grade = 'B';
              else if (percent >= 50) grade = 'C';
              else if (percent >= 40) grade = 'D';

              return {
                ...score,
                marksObtained,
                grade,
                passed: marksObtained >= exam.passingMarks,
              };
            }
            return score;
          });
          return { ...exam, scores: updatedScores };
        }
        return exam;
      })
    );
  };

  const addTimetableSlot = (slotData: Omit<TimetableSlot, 'id'>) => {
    const newSlot: TimetableSlot = {
      ...slotData,
      id: `slot-${Date.now()}`,
    };
    setTimetable((prev) => [...prev, newSlot]);
  };

  const deleteTimetableSlot = (slotId: string) => {
    setTimetable((prev) => prev.filter((s) => s.id !== slotId));
  };

  const postAnnouncement = (announcementData: Omit<Announcement, 'id' | 'date'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newAnn: Announcement = {
      ...announcementData,
      id: `ann-${Date.now()}`,
      date: today,
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  const addFAQRule = (ruleData: Omit<FAQRule, 'id'>) => {
    const newRule: FAQRule = {
      ...ruleData,
      id: `faq-${Date.now()}`,
    };
    setFaqRules((prev) => [...prev, newRule]);
  };

  const updateFAQRule = (id: string, updated: Partial<FAQRule>) => {
    setFaqRules((prev) => prev.map((r) => (r.id === id ? { ...r, ...updated } : r)));
  };

  const deleteFAQRule = (id: string) => {
    setFaqRules((prev) => prev.filter((r) => r.id !== id));
  };

  const sendAIChatMessage = (userText: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: timeStr,
    };

    setChatMessages((prev) => [...prev, userMsg]);

    // Match keywords against active FAQ rules
    const lower = userText.toLowerCase();
    let bestMatch: FAQRule | null = null;
    let maxMatchCount = 0;

    for (const rule of faqRules) {
      if (!rule.isActive) continue;
      let count = 0;
      for (const kw of rule.keywords) {
        if (lower.includes(kw.toLowerCase())) {
          count++;
        }
      }
      if (count > maxMatchCount) {
        maxMatchCount = count;
        bestMatch = rule;
      }
    }

    // Generate response after small simulated delay
    setTimeout(() => {
      let botResponseText = '';
      let matchedCategory = undefined;

      if (bestMatch && maxMatchCount > 0) {
        botResponseText = bestMatch.answer;
        matchedCategory = bestMatch.category;
      } else {
        botResponseText =
          "I'm not completely certain about that topic yet. You can contact the institute office directly at " +
          instituteProfile.phone +
          " or edit my knowledge base in the 'Customize Responses' tab!";
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        matchedCategory,
      };

      setChatMessages((prev) => [...prev, botMsg]);
    }, 450);
  };

  const clearAIChat = () => {
    setChatMessages([initialChatMessages[0]]);
  };

  // Admin Handlers
  const addAdminClient = (clientData: Omit<AdminClient, 'id' | 'joinDate' | 'storageUsedMB' | 'chatbotQueriesMonth' | 'lastActive'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newClient: AdminClient = {
      ...clientData,
      id: `client-${Date.now()}`,
      joinDate: today,
      storageUsedMB: 120,
      chatbotQueriesMonth: 15,
      lastActive: 'Just now',
    };
    setAdminClients((prev) => [newClient, ...prev]);
  };

  const updateClientStage = (clientId: string, newStage: ClientStage) => {
    setAdminClients((prev) =>
      prev.map((c) => (c.id === clientId ? { ...c, stage: newStage } : c))
    );
  };

  const updateClientPlan = (clientId: string, newPlan: ClientPlan) => {
    const mrr = newPlan === 'Enterprise' ? 799 : newPlan === 'Pro' ? 449 : 199;
    setAdminClients((prev) =>
      prev.map((c) => (c.id === clientId ? { ...c, plan: newPlan, mrr } : c))
    );
  };

  const toggleTicketStatus = (ticketId: string) => {
    setSupportTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: t.status === 'open' ? 'closed' : 'open',
              updatedAt: 'Just now',
            }
          : t
      )
    );
  };

  const addTicketReply = (ticketId: string, text: string, isAdmin = true) => {
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const newReply = {
      id: `rep-${Date.now()}`,
      author: isAdmin ? 'Marcus Vance (Admin)' : 'Client User',
      text,
      timestamp: nowStr,
      isAdmin,
    };

    setSupportTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              updatedAt: 'Just now',
              replies: [...t.replies, newReply],
            }
          : t
      )
    );
  };

  const addTeamMember = (memberData: Omit<TeamMember, 'id' | 'joinedDate'>) => {
    const newMember: TeamMember = {
      ...memberData,
      id: `team-${Date.now()}`,
      joinedDate: 'Aug 2026',
    };
    setTeamMembers((prev) => [...prev, newMember]);
  };

  const removeTeamMember = (memberId: string) => {
    setTeamMembers((prev) => prev.filter((m) => m.id !== memberId));
  };

  return (
    <AppContext.Provider
      value={{
        isFirstOpen,
        role,
        userEmail,
        isTransitionLoading,
        completeOnboarding,
        login,
        logout,
        setRoleDirectly,

        instituteProfile,
        updateInstituteProfile,
        batches,
        addBatch,
        students,
        addStudent,
        updateStudent,
        deleteStudent,
        fees,
        recordFeePayment,
        attendanceRecords,
        markAttendance,
        markBatchAll,
        getAttendanceForBatchDate,
        exams,
        addExam,
        updateExamScore,
        timetable,
        addTimetableSlot,
        deleteTimetableSlot,
        announcements,
        postAnnouncement,
        deleteAnnouncement,
        faqRules,
        addFAQRule,
        updateFAQRule,
        deleteFAQRule,
        chatMessages,
        sendAIChatMessage,
        clearAIChat,

        adminProfile,
        adminClients,
        addAdminClient,
        updateClientStage,
        updateClientPlan,
        supportTickets,
        toggleTicketStatus,
        addTicketReply,
        teamMembers,
        addTeamMember,
        removeTeamMember,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
