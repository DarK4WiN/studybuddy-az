import type {
  Booking,
  CommissionSettings,
  PaymentRecord,
  PlanTier,
  Review,
  StudyGroup,
  TutorProfile,
  UserAccount,
  WaitlistEntry,
} from '../types';

export interface RegistrationInput {
  fullName: string;
  email: string;
  university: string;
  studentId?: string;
  password: string;
  role?: 'student' | 'tutor';
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  requiresKhazarId: boolean;
}

export const isKhazarUser = (email: string, university: string): boolean => {
  const normalizedEmail = email.trim().toLowerCase();
  return (
    normalizedEmail.endsWith('@khazar.org') ||
    university.toLowerCase().includes('xəzər') ||
    university.toLowerCase().includes('khazar')
  );
};

export const isOfficialUniversityEmail = (email: string): boolean => {
  const normalized = email.trim().toLowerCase();
  const allowedEndings = ['.edu.az', '@khazar.org', '@ufaz.az', '@ada.edu.az', '@unec.edu.az', '@bsu.edu.az', '@asoiu.edu.az', '@bhos.edu.az'];
  return allowedEndings.some((ending) => normalized.endsWith(ending));
};

export function validateRegistration(input: RegistrationInput): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim().toLowerCase();
  const trimmedId = (input.studentId || '').trim().toUpperCase();
  const khazarCheck = isKhazarUser(trimmedEmail, input.university);

  if (trimmedName.length < 3 || !trimmedName.includes(' ')) {
    errors.fullName = 'Zəhmət olmasa ad və soyadınızı tam daxil edin.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Düzgün e-poçt ünvanı daxil edin.';
  }

  if (!input.university.trim()) {
    errors.university = 'Universitetinizi seçin.';
  }

  if (khazarCheck) {
    if (!trimmedEmail.endsWith('@khazar.org')) {
      errors.email = 'Xəzər Universiteti üçün @khazar.org e-poçtu tələb olunur.';
    }
    if (!/^B\d{6,10}$/.test(trimmedId)) {
      errors.studentId = 'Xəzər ID "B" hərfi ilə başlamalı və ardınca 6–10 rəqəm olmalıdır (məs: B23456789).';
    }
  } else if (trimmedId && trimmedId.length < 4) {
    errors.studentId = 'Tələbə bileti / ID nömrəsi düzgün formatda deyil.';
  }

  if (input.password.length < 10) {
    errors.password = 'Şifrə ən azı 10 simvoldan ibarət olmalıdır.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    requiresKhazarId: khazarCheck,
  };
}

export function getFeeRateForPlan(
  plan: PlanTier,
  settings: CommissionSettings,
  isMutualFree = false
): number {
  if (isMutualFree) {
    return plan === 'standard' ? settings.standardMutualFeeRate : 0;
  }
  if (plan === 'pilot') return settings.pilotFeeRate;
  if (plan === 'premium') return settings.premiumFeeRate;
  return settings.standardFeeRate;
}

export interface SessionPriceBreakdown {
  grossAmount: number;
  commissionRate: number;
  platformFee: number;
  tutorNet: number;
  planApplied: PlanTier;
}

export function calculateSessionCommission(
  hourlyRate: number,
  hours: number,
  plan: PlanTier,
  settings: CommissionSettings,
  isMutualFree = false
): SessionPriceBreakdown {
  const commissionRate = getFeeRateForPlan(plan, settings, isMutualFree);
  if (hourlyRate <= 0) {
    return {
      grossAmount: 0,
      commissionRate,
      platformFee: 0,
      tutorNet: 0,
      planApplied: plan,
    };
  }
  const safeHours = Math.max(1, hours);
  const grossAmount = roundMoney(hourlyRate * safeHours);
  const platformFee = roundMoney(grossAmount * commissionRate);
  const tutorNet = roundMoney(grossAmount - platformFee);

  return {
    grossAmount,
    commissionRate,
    platformFee,
    tutorNet,
    planApplied: plan,
  };
}

export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatAzn(amount: number): string {
  if (Number.isInteger(amount)) {
    return `${amount} AZN`;
  }
  return `${amount.toFixed(2)} AZN`;
}

export function calculateMonthlyEarnings(
  weeklyHours: number,
  hourlyRate: number,
  settings: CommissionSettings
): {
  grossMonthly: number;
  pilotNet: number;
  standardNet: number;
  premiumNet: number;
  standardFee: number;
  premiumFee: number;
} {
  const grossMonthly = roundMoney(weeklyHours * hourlyRate * 4);
  const pilotFee = roundMoney(grossMonthly * settings.pilotFeeRate);
  const standardFee = roundMoney(grossMonthly * settings.standardFeeRate);
  const premiumFee = roundMoney(grossMonthly * settings.premiumFeeRate);
  return {
    grossMonthly,
    pilotNet: roundMoney(grossMonthly - pilotFee),
    standardNet: roundMoney(grossMonthly - standardFee),
    premiumNet: roundMoney(grossMonthly - premiumFee - settings.premiumMonthlyPrice),
    standardFee,
    premiumFee,
  };
}

export function computeTutorStats(
  tutor: TutorProfile,
  reviews: Review[],
  bookings: Booking[]
): {
  rating: number;
  reviewCount: number;
  completedSessions: number;
} {
  const tutorReviews = reviews.filter((r) => r.tutorId === tutor.id);
  const completedFromBookings = bookings.filter(
    (b) => b.tutorId === tutor.id && b.status === 'completed'
  ).length;
  const reviewCount = tutorReviews.length;
  const avg =
    reviewCount > 0
      ? Math.round((tutorReviews.reduce((acc, r) => acc + r.rating, 0) / reviewCount) * 10) / 10
      : 5.0;
  return {
    rating: avg,
    reviewCount,
    completedSessions: tutor.baseCompletedSessions + completedFromBookings,
  };
}

export interface TutorFilterParams {
  query: string;
  university: string;
  category: string;
  format: 'all' | 'paid' | 'free';
  sortBy: 'rating' | 'price_asc' | 'experience';
  onlyBookmarked: boolean;
  bookmarks: string[];
}

export function filterAndSortTutors(
  tutors: TutorProfile[],
  reviews: Review[],
  bookings: Booking[],
  params: TutorFilterParams
): TutorProfile[] {
  const q = params.query.trim().toLowerCase();

  const filtered = tutors.filter((tutor) => {
    if (params.onlyBookmarked && !params.bookmarks.includes(tutor.id)) {
      return false;
    }
    if (params.university && params.university !== 'all' && tutor.university !== params.university) {
      return false;
    }
    if (params.category && params.category !== 'all' && tutor.category !== params.category) {
      return false;
    }
    if (params.format === 'paid' && tutor.isMutualFree) {
      return false;
    }
    if (params.format === 'free' && !tutor.isMutualFree) {
      return false;
    }
    if (q) {
      const haystack = [
        tutor.name,
        tutor.university,
        tutor.major,
        tutor.category,
        tutor.bio,
        ...tutor.subjects,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    // Premium tutors get slight priority when ratings tie
    const statsA = computeTutorStats(a, reviews, bookings);
    const statsB = computeTutorStats(b, reviews, bookings);
    if (params.sortBy === 'price_asc') {
      if (a.hourlyRate !== b.hourlyRate) return a.hourlyRate - b.hourlyRate;
      return statsB.rating - statsA.rating;
    }
    if (params.sortBy === 'experience') {
      return statsB.completedSessions - statsA.completedSessions;
    }
    if (statsB.rating !== statsA.rating) return statsB.rating - statsA.rating;
    if (a.plan === 'premium' && b.plan !== 'premium') return -1;
    if (b.plan === 'premium' && a.plan !== 'premium') return 1;
    return statsB.reviewCount - statsA.reviewCount;
  });
}

export interface AdminMetrics {
  totalUsers: number;
  verifiedUsers: number;
  suspendedUsers: number;
  totalTutors: number;
  activeGroups: number;
  waitlistCount: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  totalGMV: number;
  platformCommissionRevenue: number;
  subscriptionRevenue: number;
  totalTutorPayouts: number;
  byUniversity: Array<{ university: string; users: number; revenue: number; bookings: number }>;
  byPlan: Array<{ name: string; count: number; revenue: number }>;
}

export function computeAdminMetrics(data: {
  users: UserAccount[];
  tutors: TutorProfile[];
  bookings: Booking[];
  payments: PaymentRecord[];
  groups: StudyGroup[];
  waitlist: WaitlistEntry[];
  premiumMonthlyPrice: number;
}): AdminMetrics {
  const verifiedUsers = data.users.filter((u) => u.verified).length;
  const suspendedUsers = data.users.filter((u) => u.status === 'suspended').length;
  const premiumUsers = data.users.filter((u) => u.plan === 'premium').length;

  const paidPayments = data.payments.filter((p) => p.status === 'paid');
  const totalGMV = roundMoney(paidPayments.reduce((sum, p) => sum + p.grossAmount, 0));
  const platformCommissionRevenue = roundMoney(paidPayments.reduce((sum, p) => sum + p.platformFee, 0));
  const totalTutorPayouts = roundMoney(paidPayments.reduce((sum, p) => sum + p.tutorNet, 0));
  const subscriptionRevenue = roundMoney(premiumUsers * data.premiumMonthlyPrice);

  const uniMap = new Map<string, { users: number; revenue: number; bookings: number }>();
  const shortUni = (name: string) => {
    if (name.includes('ADA')) return 'ADA';
    if (name.includes('BDU') || name.includes('Bakı Dövlət')) return 'BDU';
    if (name.includes('UNEC')) return 'UNEC';
    if (name.includes('ADNSU')) return 'ADNSU';
    if (name.includes('Xəzər')) return 'Xəzər';
    if (name.includes('BANM')) return 'BANM';
    if (name.includes('AzTU')) return 'AzTU';
    if (name.includes('UFAZ')) return 'UFAZ';
    return name;
  };

  for (const u of data.users) {
    const key = shortUni(u.university);
    const entry = uniMap.get(key) ?? { users: 0, revenue: 0, bookings: 0 };
    entry.users += 1;
    uniMap.set(key, entry);
  }
  for (const b of data.bookings) {
    const key = shortUni(b.university);
    const entry = uniMap.get(key) ?? { users: 0, revenue: 0, bookings: 0 };
    entry.bookings += 1;
    uniMap.set(key, entry);
  }
  for (const p of paidPayments) {
    const key = shortUni(p.university);
    const entry = uniMap.get(key) ?? { users: 0, revenue: 0, bookings: 0 };
    entry.revenue = roundMoney(entry.revenue + p.grossAmount);
    uniMap.set(key, entry);
  }

  const byUniversity = Array.from(uniMap.entries())
    .map(([university, vals]) => ({ university, ...vals }))
    .sort((a, b) => b.revenue - a.revenue || b.users - a.users);

  const planCounts: Record<PlanTier, { count: number; revenue: number }> = {
    pilot: { count: 0, revenue: 0 },
    standard: { count: 0, revenue: 0 },
    premium: { count: 0, revenue: 0 },
  };
  for (const u of data.users) {
    planCounts[u.plan].count += 1;
  }
  for (const p of paidPayments) {
    planCounts[p.plan].revenue = roundMoney(planCounts[p.plan].revenue + p.platformFee);
  }

  const byPlan = [
    { name: 'Pilot (0%)', count: planCounts.pilot.count, revenue: planCounts.pilot.revenue },
    { name: 'Standart (10%)', count: planCounts.standard.count, revenue: planCounts.standard.revenue },
    {
      name: 'Premium (5%)',
      count: planCounts.premium.count,
      revenue: roundMoney(planCounts.premium.revenue + subscriptionRevenue),
    },
  ];

  return {
    totalUsers: data.users.length,
    verifiedUsers,
    suspendedUsers,
    totalTutors: data.tutors.length,
    activeGroups: data.groups.length,
    waitlistCount: data.waitlist.length,
    totalBookings: data.bookings.length,
    pendingBookings: data.bookings.filter((b) => b.status === 'pending').length,
    confirmedBookings: data.bookings.filter((b) => b.status === 'confirmed').length,
    completedBookings: data.bookings.filter((b) => b.status === 'completed').length,
    cancelledBookings: data.bookings.filter((b) => b.status === 'cancelled').length,
    totalGMV,
    platformCommissionRevenue,
    subscriptionRevenue,
    totalTutorPayouts,
    byUniversity,
    byPlan,
  };
}

export function buildCsvContent(headers: string[], rows: Array<Array<string | number | boolean>>): string {
  const escapeCell = (value: string | number | boolean): string => {
    const str = String(value ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  return [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
}

export function getInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}
