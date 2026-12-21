export type Language = 'az' | 'en' | 'ru';

export type RoutePath =
  | '/'
  | '/tutors'
  | '/groups'
  | '/become-a-buddy'
  | '/messages'
  | '/profile'
  | '/faq'
  | '/admin'
  | '/about'
  | '/contact'
  | '/privacy'
  | '/terms';

export type UniversityKey =
  | 'ADA Universiteti'
  | 'Bakı Dövlət Universiteti (BDU)'
  | 'UNEC (İqtisad Universiteti)'
  | 'ADNSU (Neft və Sənaye)'
  | 'Xəzər Universiteti'
  | 'Bakı Ali Neft Məktəbi (BANM)'
  | 'Azərbaycan Texniki Universiteti (AzTU)'
  | 'Azərbaycan-Fransız Universiteti (UFAZ)';

export type SubjectCategory =
  | 'Calculus & Ali Riyaziyyat'
  | 'Proqramlaşdırma (Python, C++, Web)'
  | 'İqtisadiyyat & Maliyyə'
  | 'Fizika & Mühəndislik'
  | 'Xətti Cəbr & Statistika'
  | 'İngilis dili & Akademik Yazı';

export type PlanTier = 'pilot' | 'standard' | 'premium';
export type UserRole = 'student' | 'tutor' | 'admin';
export type UserStatus = 'active' | 'pending' | 'suspended';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type PaymentStatus = 'paid' | 'pending' | 'refunded';
export type SessionFormat = 'online' | 'campus' | 'hybrid';

export interface WeeklySlot {
  id: string;
  day: string; // e.g. 'B.e', 'Ç.a', 'Ç.', 'C.a', 'C.', 'Ş.', 'B.'
  dayFull: string; // e.g. 'Bazar ertəsi'
  time: string; // e.g. '14:00'
  booked?: boolean;
}

export interface Review {
  id: string;
  tutorId: string;
  authorName: string;
  authorUniversity: string;
  rating: number;
  comment: string;
  createdAt: string;
  verifiedBookingId?: string;
}

export interface TutorProfile {
  id: string;
  ownerId?: string;
  name: string;
  initials: string;
  avatarUrl?: string;
  university: UniversityKey;
  major: string;
  year: string;
  category: SubjectCategory;
  subjects: string[];
  bio: string;
  hourlyRate: number; // 0 for mutual support (free)
  isMutualFree: boolean;
  format: SessionFormat;
  locationNote: string;
  responseTime: string;
  verified: boolean;
  plan: PlanTier;
  baseCompletedSessions: number;
  weeklySlots: WeeklySlot[];
  joinedAt: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  studentId?: string;
  university: UniversityKey | string;
  role: UserRole;
  plan: PlanTier;
  verified: boolean;
  status: UserStatus;
  createdAt: string;
  totalSpent: number;
  totalEarned: number;
}

export interface Booking {
  id: string;
  tutorId: string;
  tutorName: string;
  studentId: string;
  studentName: string;
  university: string;
  subject: string;
  slotId: string;
  slotDay: string;
  slotTime: string;
  hours: number;
  format: 'online' | 'campus';
  note: string;
  grossAmount: number;
  commissionRate: number; // 0, 0.05, 0.10
  platformFee: number;
  tutorNet: number;
  planApplied: PlanTier;
  status: BookingStatus;
  createdAt: string;
  reviewed?: boolean;
}

export interface StudyGroup {
  id: string;
  title: string;
  university: string;
  subject: string;
  category: SubjectCategory;
  organizerName: string;
  meetingTime: string;
  location: string;
  capacity: number;
  joinedMembers: string[]; // member names / IDs
  memberIds?: string[]; // auth UIDs synced to Firestore
  pricePerPerson: number; // 0 for free
  description: string;
  status: 'active' | 'full';
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface ChatConversation {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorInitials: string;
  tutorAvatarUrl?: string;
  tutorUniversity: string;
  participantName: string;
  lastMessageAt: string;
  messages: ChatMessage[];
}

export interface PaymentRecord {
  id: string;
  bookingId: string;
  studentName: string;
  tutorName: string;
  university: string;
  plan: PlanTier;
  grossAmount: number;
  platformFee: number;
  tutorNet: number;
  status: PaymentStatus;
  method: string;
  createdAt: string;
}

export interface WaitlistEntry {
  id: string;
  fullName: string;
  university: string;
  contact: string;
  goal: 'learn' | 'teach' | 'both';
  subjectInterest: string;
  planInterest: PlanTier;
  createdAt: string;
}

export interface CommissionSettings {
  activeGlobalMode: PlanTier; // Controls default checkout commission preview: pilot (0%) | standard (10%) | premium (5%)
  pilotActive: boolean;
  pilotSpotsTotal: number;
  pilotSpotsTaken: number;
  pilotFeeRate: number; // 0
  standardFeeRate: number; // 0.1
  standardMutualFeeRate: number; // 0.05
  premiumFeeRate: number; // 0.05
  premiumMonthlyPrice: number; // 10
}

export interface AppState {
  tutors: TutorProfile[];
  reviews: Review[];
  users: UserAccount[];
  bookings: Booking[];
  groups: StudyGroup[];
  conversations: ChatConversation[];
  payments: PaymentRecord[];
  waitlist: WaitlistEntry[];
  bookmarks: string[];
  currentUserId: string | null;
  commission: CommissionSettings;
}
