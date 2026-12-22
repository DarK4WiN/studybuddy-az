import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCsvContent,
  calculateMonthlyEarnings,
  calculateSessionCommission,
  computeAdminMetrics,
  computeTutorStats,
  filterAndSortTutors,
  validateRegistration,
} from './studybuddy';
import { createSeedState } from '../data/seed';

const defaultCommission = {
  activeGlobalMode: 'standard' as const,
  pilotActive: true,
  pilotSpotsTotal: 200,
  pilotSpotsTaken: 148,
  pilotFeeRate: 0,
  standardFeeRate: 0.1,
  standardMutualFeeRate: 0.05,
  premiumFeeRate: 0.05,
  premiumMonthlyPrice: 10,
};

test('validateRegistration enforces Khazar @khazar.org and B-starting ID', () => {
  const badKhazar = validateRegistration({
    fullName: 'Kamran Əliyev',
    email: 'kamran@gmail.com',
    university: 'Xəzər Universiteti',
    studentId: '1234567',
    password: 'short',
  });
  assert.equal(badKhazar.valid, false);
  assert.equal(badKhazar.requiresKhazarId, true);
  assert.ok(badKhazar.errors.email);
  assert.ok(badKhazar.errors.studentId);
  assert.ok(badKhazar.errors.password);

  const validKhazar = validateRegistration({
    fullName: 'Kamran Əliyev',
    email: 'kamran.aliyev@khazar.org',
    university: 'Xəzər Universiteti',
    studentId: 'B23456789',
    password: 'strongpassword123',
  });
  assert.equal(validKhazar.valid, true);
  assert.deepEqual(validKhazar.errors, {});
});

test('validateRegistration allows general Baku universities with min 10 char password', () => {
  const res = validateRegistration({
    fullName: 'Aysel Həsənova',
    email: 'aysel@ada.edu.az',
    university: 'ADA Universiteti',
    password: 'longenoughpassword',
  });
  assert.equal(res.valid, true);
  assert.equal(res.requiresKhazarId, false);
});

test('calculateSessionCommission handles pilot (0%), standard (10%), premium (5%), and free mutual support', () => {
  const pilot = calculateSessionCommission(10, 2, 'pilot', defaultCommission);
  assert.equal(pilot.grossAmount, 20);
  assert.equal(pilot.platformFee, 0);
  assert.equal(pilot.tutorNet, 20);

  const standard = calculateSessionCommission(10, 2, 'standard', defaultCommission);
  assert.equal(standard.platformFee, 2);
  assert.equal(standard.tutorNet, 18);

  const premium = calculateSessionCommission(10, 2, 'premium', defaultCommission);
  assert.equal(premium.platformFee, 1);
  assert.equal(premium.tutorNet, 19);

  const mutualStandardFree = calculateSessionCommission(0, 2, 'standard', defaultCommission, true);
  assert.equal(mutualStandardFree.grossAmount, 0);
  assert.equal(mutualStandardFree.commissionRate, 0.05);
  assert.equal(mutualStandardFree.platformFee, 0);

  const mutualStandardPaid = calculateSessionCommission(10, 2, 'standard', defaultCommission, true);
  assert.equal(mutualStandardPaid.commissionRate, 0.05);
  assert.equal(mutualStandardPaid.platformFee, 1);
  assert.equal(mutualStandardPaid.tutorNet, 19);

  const mutualPremium = calculateSessionCommission(10, 2, 'premium', defaultCommission, true);
  assert.equal(mutualPremium.commissionRate, 0);
  assert.equal(mutualPremium.platformFee, 0);
});

test('calculateMonthlyEarnings calculates 4-week breakdown accurately', () => {
  const res = calculateMonthlyEarnings(6, 10, defaultCommission);
  assert.equal(res.grossMonthly, 240);
  assert.equal(res.pilotNet, 240);
  assert.equal(res.standardFee, 24);
  assert.equal(res.standardNet, 216);
  assert.equal(res.premiumFee, 12);
  assert.equal(res.premiumNet, 218); // 240 - 12 - 10 AZN subscription
});

test('computeTutorStats and filterAndSortTutors stay consistent with bookings and reviews', () => {
  const state = createSeedState();
  const ali = state.tutors[0];
  const stats = computeTutorStats(ali, state.reviews, state.bookings);
  assert.ok(stats.reviewCount >= 2);
  assert.ok(stats.completedSessions >= ali.baseCompletedSessions);

  const freeOnly = filterAndSortTutors(state.tutors, state.reviews, state.bookings, {
    query: '',
    university: 'all',
    category: 'all',
    format: 'free',
    sortBy: 'rating',
    onlyBookmarked: false,
    bookmarks: [],
  });
  assert.ok(freeOnly.length > 0);
  assert.ok(freeOnly.every((t) => t.isMutualFree));
});

test('computeAdminMetrics and buildCsvContent aggregate financial totals cleanly', () => {
  const state = createSeedState();
  const metrics = computeAdminMetrics({
    users: state.users,
    tutors: state.tutors,
    bookings: state.bookings,
    payments: state.payments,
    groups: state.groups,
    waitlist: state.waitlist,
    premiumMonthlyPrice: 10,
  });
  assert.equal(metrics.totalUsers, state.users.length);
  assert.ok(metrics.totalGMV > 0);
  assert.ok(metrics.byUniversity.length >= 4);

  const csv = buildCsvContent(['Ad', 'Qeyd'], [['Əli, M.', 'Test "OK"']]);
  assert.equal(csv, 'Ad,Qeyd\n"Əli, M.","Test ""OK"""');
});
