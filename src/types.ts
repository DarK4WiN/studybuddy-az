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
  | 'Azərbaycan-Fransız Universiteti (UFAZ)'
  | 'Azərbaycan Tibb Universiteti (ATU)'
  | 'Azərbaycan Memarlıq və İnşaat Universiteti (AzMİU)'
  | 'Azərbaycan Dövlət Pedaqoji Universiteti (ADPU)'
  | 'Azərbaycan Dillər Universiteti (ADU)'
  | 'Bakı Slavyan Universiteti (BSU)'
  | 'Bakı Mühəndislik Universiteti (BMU)'
  | 'Azərbaycan Dövlət Mədəniyyət və İncəsənət Universiteti (ADMİU)'
  | 'Azərbaycan Turizm və Menecment Universiteti (ATMU)'
  | 'Azərbaycan İdman Akademiyası'
  | 'Üzeyir Hacıbəyli adına Bakı Musiqi Akademiyası'
  | 'Azərbaycan Milli Konservatoriyası'
  | 'Azərbaycan Rəssamlıq Akademiyası'
  | 'Azərbaycan Dövlət Dəniz Akademiyası'
  | 'Azərbaycan İlahiyyat İnstitutu'
  | 'Dövlət İdarəçilik Akademiyası (DİA)'
  | 'Milli Aviasiya Akademiyası (MAA)'
  | 'Dövlət Gömrük Komitəsinin Akademiyası'
  | 'Türkiyə-Azərbaycan Universiteti (TAU)'
  | 'İtaliya-Azərbaycan Universiteti'
  | 'M.V. Lomonosov adına MDU-nun Bakı filialı'
  | 'İ.M. Seçenov adına Tibb Universitetinin Bakı filialı'
  | 'Qarabağ Universiteti (Xankəndi)'
  | 'Sumqayıt Dövlət Universiteti (SDU)'
  | 'Gəncə Dövlət Universiteti (GDU)'
  | 'Azərbaycan Dövlət Aqrar Universiteti (ADAU, Gəncə)'
  | 'Azərbaycan Texnologiya Universiteti (ATU, Gəncə)'
  | 'Naxçıvan Dövlət Universiteti (NDU)'
  | 'Naxçıvan Müəllimlər İnstitutu'
  | 'Lənkəran Dövlət Universiteti (LDU)'
  | 'Mingəçevir Dövlət Universiteti (MDU)'
  | 'Qərbi Kaspi Universiteti'
  | 'Azərbaycan Universiteti'
  | 'Bakı Avrasiya Universiteti'
  | 'Bakı Biznes Universiteti'
  | 'Azərbaycan Kooperasiya Universiteti'
  | 'Odlar Yurdu Universiteti'
  | 'Azərbaycan Əmək və Sosial Münasibətlər Akademiyası'
  | 'Polis Akademiyası'
  | 'Fövqəladə Hallar Nazirliyinin Akademiyası'
  | 'Milli Müdafiə Universiteti';

export type SubjectCategory =
  | 'Calculus & Ali Riyaziyyat'
  | 'Proqramlaşdırma (Python, C++, Web)'
  | 'İqtisadiyyat & Maliyyə'
  | 'Fizika & Mühəndislik'
  | 'Xətti Cəbr & Statistika'
  | 'İngilis dili & Akademik Yazı'
  | 'Kibertəhlükəsizlik & Şəbəkə'
  | 'Data Elmi & Süni İntellekt'
  | 'Verilənlər Bazası & SQL'
  | 'Kompüter Mühəndisliyi & Elektronika'
  | 'Neft-Qaz & Kimya Mühəndisliyi'
  | 'Tibb, Anatomiya & Fiziologiya'
  | 'Əczaçılıq & Biologiya'
  | 'Kimya & Biokimya'
  | 'Hüquqşünaslıq'
  | 'Biznes, Menecment & Marketinq'
  | 'Mühasibat & Audit'
  | 'Beynəlxalq Münasibətlər & Siyasət'
  | 'Memarlıq, İnşaat & Dizayn'
  | 'Psixologiya & Sosiologiya'
  | 'Tarix & Fəlsəfə'
  | 'Coğrafiya & Ekologiya'
  | 'Pedaqogika & Metodika'
  | 'Azərbaycan dili & Ədəbiyyat'
  | 'Xarici dillər (Alman, Fransız, Rus, Türk)'
  | 'Jurnalistika, Media & PR'
  | 'Turizm & Qonaqpərvərlik'
  | 'Logistika, Nəqliyyat & Aqrar';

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
