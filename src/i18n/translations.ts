import type { Language } from '../types';

export interface Translations {
  meta: {
    title: string;
    description: string;
    langName: string;
    langSwitchedToast: string;
  };
  common: {
    loading: string;
    close: string;
    free: string;
    hour: string;
    hourShort: string;
    month: string;
    person: string;
    all: string;
    selectPlaceholder: string;
    verifiedStudent: string;
    verified: string;
    online: string;
    campus: string;
    reset: string;
    save: string;
    cancel: string;
    delete: string;
    search: string;
    reviews: string;
    sessions: string;
    yes: string;
    no: string;
    active: string;
    pending: string;
    suspended: string;
    confirmed: string;
    completed: string;
    cancelled: string;
    paid: string;
    refunded: string;
    pilot: string;
    standard: string;
    premium: string;
    mutualSupport: string;
    studentRole: string;
    tutorRole: string;
    adminRole: string;
    backHome: string;
  };
  header: {
    navAria: string;
    findBuddy: string;
    groups: string;
    becomeBuddy: string;
    messages: string;
    admin: string;
    profile: string;
    myLessons: string;
    signIn: string;
    signInRegister: string;
    openMenu: string;
    closeMenu: string;
  };
  footer: {
    navAria: string;
    langAria: string;
    tagline: string;
    findBuddy: string;
    groups: string;
    becomeBuddy: string;
    faq: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
  };
  toasts: {
    welcome: (name: string) => string;
    loggedOut: string;
    booked: (day: string, time: string) => string;
    sessionConfirmed: string;
    sessionCompleted: string;
    sessionCancelled: string;
    reviewPublished: string;
    groupMembershipUpdated: string;
    groupCreated: string;
    tutorPublished: string;
    waitlistSuccess: string;
    waitlistError: string;
    userUpdated: string;
    userDeleted: string;
    paymentUpdated: string;
    commissionSaved: string;
    catalogSeeded: (count: number) => string;
    catalogRefreshed: string;
    profileSaved: string;
    profileSaveError: string;
    demoRestored: string;
    demoCleared: string;
    seedRemoved: (count: number) => string;
  };
  profile: {
    title: string;
    subtitle: string;
    signInTitle: string;
    signInDesc: string;
    editTitle: string;
    editSubtitle: string;
    fullNameLabel: string;
    universityLabel: string;
    studentIdLabel: string;
    studentIdPlaceholder: string;
    roleLabel: string;
    roleAdminLocked: string;
    saveChanges: string;
    savedNote: string;
    errFullName: string;
    errUniversity: string;
    errStudentId: string;
    accountSummary: string;
    emailLabel: string;
    planLabel: string;
    statusLabel: string;
    memberSinceLabel: string;
    totalSpentLabel: string;
    totalEarnedLabel: string;
    statsBookings: string;
    statsCompleted: string;
    statsGroups: string;
    statsSavedTutors: string;
    recentBookingsTitle: string;
    recentBookingsEmpty: string;
    viewAllBookings: string;
    myGroupsTitle: string;
    myGroupsEmpty: string;
    browseGroups: string;
    savedTutorsTitle: string;
    savedTutorsEmpty: string;
    browseTutors: string;
    openAdminPanel: string;
  };
  errors: {
    title: string;
    description: string;
    reload: string;
    adminNoAccess: string;
    popupClosed: string;
    popupBlocked: string;
    unauthorizedDomain: (hostname: string) => string;
    operationNotAllowed: string;
    networkError: string;
    redirectFailed: string;
    redirectSignInBtn: string;
    openNewTab: string;
    googleSignInError: string;
  };
  auth: {
    modalTitleSignIn: string;
    modalTitleOnboarding: string;
    introPrefix: string;
    introSuffix: string;
    googleBtn: string;
    verificationNote: string;
    accountLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    universityLabel: string;
    studentIdOptionalLabel: string;
    studentIdPlaceholder: string;
    goalLabel: string;
    goalStudent: string;
    goalTutor: string;
    saveContinue: string;
    errSuspended: string;
    errFullName: string;
    errUniversity: string;
    errStudentId: string;
    errSaveProfile: string;
  };
  bookingsDrawer: {
    ariaLabel: string;
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    confirm: string;
    markCompleted: string;
    cancel: string;
    writeReview: string;
    planLabel: string;
    logout: string;
    signInRegister: string;
    hoursUnit: (h: number) => string;
    planFeeLabel: (plan: 'pilot' | 'standard' | 'premium', ratePct: number) => string;
  };
  home: {
    heroImageAlt: string;
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaFindBuddy: string;
    ctaGroups: string;
    sampleProfile: string;
    nextFreeSlot: string;
    sessionFee: string;
    viewScheduleBook: string;
    marqueePause: string;
    marqueeResume: string;
    marqueePauseLabel: string;
    marqueeResumeLabel: string;
    metrics: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
    howEyebrow: string;
    howTitle: string;
    steps: Array<{ title: string; desc: string }>;
    compareEyebrow: string;
    compareTitle: string;
    compareHeaders: [string, string, string, string];
    compareRows: Array<[string, string, string, string]>;
    pricingEyebrow: string;
    pricingTitle: string;
    activeGlobalMode: string;
    commissionSuffix: string;
    pilotBadge: string;
    pilotDesc: (spots: number) => string;
    pilotFeatures: (ratePct: number) => string[];
    pilotCta: string;
    standardDesc: string;
    standardFeatures: (paidPct: number, mutualPct: number) => string[];
    standardCta: string;
    premiumBadge: string;
    premiumDesc: string;
    premiumFeatures: (paidPct: number) => string[];
    premiumCta: string;
    waitlistTaken: (taken: number, total: number) => string;
    waitlistTitle: string;
    waitlistDesc: (total: number) => string;
    waitlistDoneTitle: string;
    waitlistDoneDesc: string;
    waitlistAddAnother: string;
    wlNameLabel: string;
    wlNamePlaceholder: string;
    wlUniLabel: string;
    wlContactLabel: string;
    wlContactPlaceholder: string;
    wlGoalLabel: string;
    wlGoalLearn: string;
    wlGoalTeach: string;
    wlGoalBoth: string;
    wlSubjectLabel: string;
    wlSubjectPlaceholder: string;
    wlSubmit: string;
    wlErrName: string;
    wlErrUni: string;
    wlErrContact: string;
    defaultSubject: string;
  };
  tutors: {
    eyebrow: string;
    title: string;
    subtitle: string;
    savedCount: (n: number) => string;
    reset: string;
    searchAria: string;
    searchPlaceholder: string;
    uniAria: string;
    allUnis: string;
    categoryAria: string;
    allSubjects: string;
    sortAria: string;
    sortRating: string;
    sortPriceAsc: string;
    sortExperience: string;
    formatAria: string;
    formatAll: string;
    formatPaid: string;
    formatFree: string;
    matchingCount: (n: number) => string;
    emptyTitle: string;
    emptyDesc: string;
    emptyReset: string;
    nextFreeSlot: (day: string, time: string) => string;
    checkSchedule: string;
    reviewCountShort: (n: number) => string;
    lessonCountShort: (n: number) => string;
    scheduleAndProfile: string;
    messageAria: (name: string) => string;
    saveAria: (name: string, saved: boolean) => string;
    hourAbbrev: string;
  };
  tutorProfile: {
    backToAll: string;
    saved: string;
    save: string;
    reviewsLabel: (n: number) => string;
    completedLessons: string;
    avgResponse: string;
    aboutHeading: string;
    subjectsHeading: string;
    studentReviews: (n: number) => string;
    verifiedSessionsOnly: string;
    addReview: string;
    reviewSuccess: string;
    reviewUnlockedPrefix: (subject: string, day: string, time: string) => string;
    ratingAria: string;
    ratingOptions: Array<{ value: number; label: string }>;
    reviewPlaceholder: string;
    publishReview: string;
    reviewLockedHint: string;
    sessionFee: string;
    writeMessage: string;
    pickSlotHeading: string;
    slotsAria: string;
    bookedSuffix: string;
    subjectLabel: string;
    durationLabel: string;
    hoursOption: (h: number) => string;
    formatLabel: string;
    online: string;
    campus: string;
    noteLabel: string;
    notePlaceholder: string;
    feeLine: (h: number) => string;
    platformFeeLabel: string;
    mutualStandardLabel: (pct: number) => string;
    tutorNetLabel: string;
    bookingCreatedHint: string;
    reserveCta: (day: string, time: string) => string;
    chooseFreeSlot: string;
  };
  groups: {
    eyebrow: string;
    title: string;
    subtitle: string;
    createBtn: string;
    uniFilterAria: string;
    all: string;
    activeCount: (n: number) => string;
    emptyTitle: string;
    emptyDesc: string;
    organizer: (name: string) => string;
    leaveGroup: string;
    full: string;
    joinGroup: string;
    modalAria: string;
    modalTitle: string;
    titleLabel: string;
    titlePlaceholder: string;
    uniLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    timeLabel: string;
    timeDefault: string;
    locationLabel: string;
    locationDefault: string;
    categoryLabel: string;
    capacityLabel: string;
    priceLabel: string;
    descLabel: string;
    descPlaceholder: string;
    descDefault: string;
    publishBtn: string;
    errRequired: string;
  };
  becomeBuddy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    calcTitle: string;
    calcPeriod: string;
    weeklyHoursLabel: string;
    hoursPerWeek: (h: number) => string;
    hourlyRateLabel: string;
    aznPerHour: (r: number) => string;
    commissionZero: string;
    feePrefix: string;
    subIncluded: (price: number) => string;
    publishedTitle: string;
    publishedDesc: string;
    viewTutorsBtn: string;
    formTitle: string;
    formDesc: string;
    nameLabel: string;
    namePlaceholder: string;
    uniLabel: string;
    majorLabel: string;
    majorPlaceholder: string;
    yearLabel: string;
    categoryLabel: string;
    formatLabel: string;
    formatPaid: string;
    formatFree: string;
    rateLabel: string;
    subjectsLabel: string;
    subjectsPlaceholder: string;
    slotsLabel: string;
    bioLabel: string;
    bioPlaceholder: string;
    submitBtn: string;
    errFields: string;
    errSlots: string;
    years: string[];
  };
  messages: {
    eyebrow: string;
    title: string;
    activeConversations: (n: number) => string;
    emptyList: string;
    startChatHint: string;
    newMessages: (n: number) => string;
    viewSchedule: string;
    quickReplies: string[];
    inputAria: string;
    inputPlaceholder: string;
    send: string;
    selectConversation: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchAria: string;
    searchPlaceholder: string;
    categoryAria: string;
    empty: string;
    categories: {
      all: string;
      general: string;
      pricing: string;
      safety: string;
    };
    items: Array<{
      id: string;
      categoryKey: 'general' | 'pricing' | 'safety';
      question: string;
      answer: string;
    }>;
  };
  info: {
    about: {
      eyebrow: string;
      title: string;
      missionTitle: string;
      missionBody: string;
      unisTitle: string;
      unisBody: string;
      trustTitle: string;
      trustBody: string;
      ctaFind: string;
      ctaContact: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      phoneLabel: string;
      instagramLabel: string;
      addressLabel: string;
      addressValue: string;
      hoursLabel: string;
      hoursValue: string;
    };
    privacy: {
      title: string;
      p1: string;
      p2: string;
    };
    terms: {
      title: string;
      p1: string;
      p2: string;
    };
  };
  adminGate: {
    backHome: string;
    title: string;
    subtitle: string;
    wrongAccountPrefix: string;
    wrongAccountSuffix: string;
    logoutCurrent: string;
    signInBtn: string;
    noPermission: string;
  };
  admin: {
    panelEyebrow: string;
    panelTitle: string;
    tabs: {
      overview: string;
      users: (n: number) => string;
      bookings: (n: number) => string;
      payments: (n: number) => string;
      groups: string;
      reviews: (n: number) => string;
      settings: string;
    };
    usersCsv: string;
    paymentsCsv: string;
    seedCatalog: string;
    removeSeedCatalog: string;
    showDemoData: string;
    hideDemoData: string;
    demoBannerText: string;
    refreshLocal: string;
    logout: string;
    overviewTitle: string;
    overviewSubtitle: string;
    activeMode: string;
    kpiTotalUsers: string;
    kpiVerifiedCount: (n: number) => string;
    kpiGmv: string;
    kpiPaidSessions: (n: number) => string;
    kpiPlatformRevenue: string;
    kpiRevenueSplit: (fee: string, sub: string) => string;
    kpiBookings: string;
    kpiBookingsSplit: (pending: number, completed: number) => string;
    chartByUni: string;
    chartRevenueLabel: string;
    chartByPlan: string;
    peopleCount: (n: number) => string;
    kpiTutorPayouts: string;
    kpiActiveGroups: string;
    kpiWaitlist: string;
    usersTitle: string;
    usersSearchPlaceholder: string;
    statusFilterAria: string;
    allStatuses: string;
    pendingApproval: string;
    colUser: string;
    colUniId: string;
    colRole: string;
    colPlan: string;
    colStatus: string;
    colAction: string;
    revokeVerify: string;
    verify: string;
    unblock: string;
    suspend: string;
    bookingsTitle: string;
    colSubjectTime: string;
    colStudentTutor: string;
    colAmount: string;
    colManage: string;
    paymentsTitle: string;
    exportCsv: string;
    colIdDate: string;
    colGross: string;
    colCommission: string;
    colNet: string;
    groupsTitle: (n: number) => string;
    membersCount: (joined: number, cap: number) => string;
    waitlistTitle: (n: number) => string;
    colName: string;
    colUni: string;
    colContact: string;
    colSubjectPlan: string;
    reviewsTitle: string;
    settingsTitle: string;
    settingsSubtitle: string;
    globalModeLabel: string;
    modePilotDesc: string;
    modeStandardDesc: string;
    modePremiumDesc: string;
    stdFeeLabel: string;
    stdMutualFeeLabel: string;
    prmFeeLabel: string;
    prmPriceLabel: string;
    pilotSpotsLabel: string;
    pilotCampaignActive: string;
    pilotCampaignPaused: string;
    pauseBtn: string;
    activateBtn: string;
    csvUsersHeaders: string[];
    csvPaymentsHeaders: string[];
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  az: {
    meta: {
      title: 'StudyBuddy — Azərbaycan tələbələri üçün dərs tərəfdaşı platforması',
      description:
        'Azərbaycan universitetlərinin tələbələri üçün tələbədən-tələbəyə öyrənmə, həftəlik cədvəl seçimi, imtahan qrupları və canlı mesajlaşma platforması.',
      langName: 'Azərbaycan',
      langSwitchedToast: 'Dil: Azərbaycan',
    },
    common: {
      loading: 'Yüklənir...',
      close: 'Bağla',
      free: 'Pulsuz',
      hour: 'saat',
      hourShort: 's',
      month: 'ay',
      person: 'nəfər',
      all: 'Hamısı',
      selectPlaceholder: 'Seçin...',
      verifiedStudent: 'Təsdiqli tələbə',
      verified: 'Təsdiqli',
      online: 'Onlayn',
      campus: 'Kampusda',
      reset: 'Sıfırla',
      save: 'Saxla',
      cancel: 'Ləğv et',
      delete: 'Sil',
      search: 'Axtar',
      reviews: 'rəy',
      sessions: 'sessiya',
      yes: 'Bəli',
      no: 'Xeyr',
      active: 'Aktiv',
      pending: 'Gözləyir',
      suspended: 'Dayandırılıb',
      confirmed: 'Təsdiqləndi',
      completed: 'Tamamlandı',
      cancelled: 'Ləğv edildi',
      paid: 'Ödənilib',
      refunded: 'Geri qaytarılıb',
      pilot: 'Pilot',
      standard: 'Standart',
      premium: 'Premium',
      mutualSupport: 'Qarşılıqlı dəstək',
      studentRole: 'Tələbə',
      tutorRole: 'Müəllim',
      adminRole: 'Admin',
      backHome: 'Ana səhifəyə qayıt',
    },
    header: {
      navAria: 'Əsas menyu',
      findBuddy: 'Tərəfdaş tap',
      groups: 'Qruplar',
      becomeBuddy: 'Dərs deyən ol',
      messages: 'Mesajlar',
      admin: 'Admin',
      profile: 'Profil',
      myLessons: 'Dərslərim',
      signIn: 'Giriş',
      signInRegister: 'Giriş / Qeydiyyat',
      openMenu: 'Menyunu aç',
      closeMenu: 'Menyunu bağla',
    },
    footer: {
      navAria: 'Alt menyu',
      langAria: 'Dil seçimi',
      tagline: '© 2026 StudyBuddy · Bakı, Azərbaycan · @studybuddy · +994 50 550 10 03',
      findBuddy: 'Tərəfdaş tap',
      groups: 'İmtahan qrupları',
      becomeBuddy: 'Dərs deyən ol',
      faq: 'FAQ',
      about: 'Haqqımızda',
      contact: 'Əlaqə',
      privacy: 'Məxfilik',
      terms: 'Şərtlər',
    },
    toasts: {
      welcome: (name) => `Xoş gəldiniz, ${name}`,
      loggedOut: 'Hesabdan çıxıldı',
      booked: (day, time) => `Rezervasiya edildi: ${day}, ${time}`,
      sessionConfirmed: 'Sessiya təsdiqləndi',
      sessionCompleted: 'Sessiya tamamlandı — rəy yazmaq açıqdır',
      sessionCancelled: 'Sessiya ləğv edildi',
      reviewPublished: 'Rəyiniz dərc olundu',
      groupMembershipUpdated: 'Qrup üzvlüyü yeniləndi',
      groupCreated: 'Yeni imtahan qrupu yaradıldı və bazaya yazıldı',
      tutorPublished: 'Müəllim profiliniz bazaya yazıldı və yayımlandı',
      waitlistSuccess: 'Erkən siyahıya qeydə alındınız',
      waitlistError: 'Qeydiyyat zamanı xəta baş verdi. Yenidən cəhd edin.',
      userUpdated: 'İstifadəçi yeniləndi',
      userDeleted: 'İstifadəçi silindi',
      paymentUpdated: 'Ödəniş statusu yeniləndi',
      commissionSaved: 'Komissiya ayarları yadda saxlanıldı',
      catalogSeeded: (count) => `${count} sənəd Firestore bazasına yazıldı`,
      catalogRefreshed: 'Məlumatlar Firestore bazasından yeniləndi',
      profileSaved: 'Profil məlumatları yadda saxlanıldı',
      profileSaveError: 'Profil yenilənərkən xəta baş verdi. Yenidən cəhd edin.',
      demoRestored: 'Demo məlumatları müvəqqəti bərpa edildi',
      demoCleared: 'Demo məlumatları gizlədildi — real məlumatlar göstərilir',
      seedRemoved: (count) => `${count} demo sənəd bazadan silindi`,
    },
    profile: {
      title: 'Profilim',
      subtitle: 'Şəxsi məlumatlarınızı, rezervasiyalarınızı və hesab statusunuzu buradan idarə edin.',
      signInTitle: 'Profilə baxmaq üçün daxil olun',
      signInDesc: 'Rezervasiyalarınızı, qoşulduğunuz qrupları və profil ayarlarınızı görmək üçün Google hesabınızla daxil olun.',
      editTitle: 'Profil məlumatlarını redaktə et',
      editSubtitle: 'Dəyişikliklər birbaşa hesabınıza yazılır.',
      fullNameLabel: 'Ad və soyad',
      universityLabel: 'Universitet',
      studentIdLabel: 'Tələbə bileti / ID (istəyə bağlı)',
      studentIdPlaceholder: 'Məs: SB-2026-0412',
      roleLabel: 'Hesab rolu',
      roleAdminLocked: 'Administrator rolu təhlükəsizlik səbəbindən dəyişdirilmir.',
      saveChanges: 'Dəyişiklikləri yadda saxla',
      savedNote: 'Profil yeniləndi.',
      errFullName: 'Ad və soyadınızı tam daxil edin (ən azı 3 simvol).',
      errUniversity: 'Zəhmət olmasa universitetinizi seçin.',
      errStudentId: 'Tələbə ID ən azı 4 simvol olmalıdır.',
      accountSummary: 'Hesab xülasəsi',
      emailLabel: 'E-poçt',
      planLabel: 'Tarif planı',
      statusLabel: 'Status',
      memberSinceLabel: 'Qoşulma tarixi',
      totalSpentLabel: 'Ümumi xərc',
      totalEarnedLabel: 'Ümumi gəlir',
      statsBookings: 'Rezervasiyalar',
      statsCompleted: 'Tamamlanmış',
      statsGroups: 'Qruplarım',
      statsSavedTutors: 'Yadda saxlanan',
      recentBookingsTitle: 'Son rezervasiyalar',
      recentBookingsEmpty: 'Hələ rezervasiyanız yoxdur.',
      viewAllBookings: 'Hamısına bax',
      myGroupsTitle: 'Qoşulduğum qruplar',
      myGroupsEmpty: 'Hələ heç bir imtahan qrupuna qoşulmamısınız.',
      browseGroups: 'Qruplara bax',
      savedTutorsTitle: 'Yadda saxladığım dərs tərəfdaşları',
      savedTutorsEmpty: 'Hələ heç bir profili yadda saxlamamısınız.',
      browseTutors: 'Tərəfdaş tap',
      openAdminPanel: 'Admin panel',
    },
    errors: {
      title: 'Xəta baş verdi',
      description: 'Tətbiqdə müvəqqəti problem yarandı. Səhifəni yeniləyib yenidən cəhd edin.',
      reload: 'Səhifəni yenilə',
      adminNoAccess: 'Bu Google hesabının administrator icazəsi yoxdur.',
      popupClosed: 'Giriş pəncərəsi bağlandı.',
      popupBlocked:
        'Brauzer giriş pəncərəsini blokladı. Ünvan sətrindəki pop-up işarəsinə klikləyib bu sayt üçün icazə verin və yenidən sınayın.',
      unauthorizedDomain: (hostname) =>
        `Bu domen (${hostname}) Firebase Authentication → Settings → Authorized domains siyahısına əlavə edilməyib.`,
      operationNotAllowed:
        'Firebase Console → Authentication → Sign-in method bölməsində Google ilə giriş aktiv edilməyib.',
      networkError: 'Şəbəkə xətası baş verdi. İnternet bağlantınızı yoxlayıb yenidən cəhd edin.',
      redirectFailed:
        'Brauzer Google giriş sessiyasını saxlamadı (üçüncü tərəf cookie/storage məhdudiyyəti). Zəhmət olmasa pop-up icazəsini aktiv edib yenidən daxil olun.',
      redirectSignInBtn: 'Pop-up olmadan daxil ol (yönləndirmə ilə)',
      openNewTab: 'Yeni pəncərədə aç',
      googleSignInError: 'Google ilə giriş zamanı xəta baş verdi.',
    },
    auth: {
      modalTitleSignIn: 'Hesaba daxil ol / Qeydiyyat',
      modalTitleOnboarding: 'Tələbə profilini tamamla',
      introPrefix: 'Universitet hesabınız (',
      introSuffix:
        ') və ya Google hesabınızla birbaşa daxil olun. Qeydiyyatınız real verilənlər bazasında saxlanılır.',
      googleBtn: 'Google ilə daxil ol',
      verificationNote:
        'Azərbaycandakı bütün universitetlərin tələbələri ilk giriş zamanı öz universitetini seçir; tələbə bileti / ID istəyə bağlıdır.',
      accountLabel: 'Giriş hesabı:',
      fullNameLabel: 'Ad və soyad *',
      fullNamePlaceholder: 'Məs: Kamran Əliyev',
      universityLabel: 'Universitet *',
      studentIdOptionalLabel: 'Tələbə bileti / ID (istəyə bağlı)',
      studentIdPlaceholder: 'Məs: 2401552 və ya B23456789',
      goalLabel: 'Məqsədiniz',
      goalStudent: 'Öyrənmək istəyirəm',
      goalTutor: 'Dərs deyib qazanmaq istəyirəm',
      saveContinue: 'Profili saxla və davam et',
      errSuspended: 'Bu hesab müvəqqəti dayandırılıb.',
      errFullName: 'Zəhmət olmasa ad və soyadınızı tam daxil edin.',
      errUniversity: 'Universitetinizi seçin.',
      errStudentId: 'Tələbə bileti / ID nömrəsi düzgün formatda deyil.',
      errSaveProfile: 'Profil bazaya yazılarkən xəta baş verdi. Yenidən cəhd edin.',
    },
    bookingsDrawer: {
      ariaLabel: 'Dərslərim paneli',
      title: 'Dərslərim və Cədvəl',
      emptyTitle: 'Hələ rezervasiya edilmiş dərs yoxdur',
      emptyDesc: 'Tərəfdaş tap bölməsindən həftəlik cədvələ uyğun boş saat seçə bilərsiniz.',
      confirm: 'Təsdiqlə',
      markCompleted: 'Tamamlandı işarələ',
      cancel: 'Ləğv et',
      writeReview: 'Rəy yaz',
      planLabel: 'Plan',
      logout: 'Çıxış',
      signInRegister: 'Giriş / Qeydiyyat',
      hoursUnit: (h) => `${h} saat`,
      planFeeLabel: (plan, ratePct) =>
        plan === 'pilot'
          ? `Pilot (${ratePct}%)`
          : plan === 'premium'
            ? `Premium (${ratePct}%)`
            : `Standart (${ratePct}%)`,
    },
    home: {
      heroImageAlt: 'Bakı universitet kitabxanası',
      heroEyebrow: 'Azərbaycan universitetləri üçün tələbədən-tələbəyə öyrənmə',
      heroTitle: 'Çətin fənləri tək oxuma. Öz dərs tərəfdaşını tap.',
      heroSubtitle:
        'Eyni universitetdə, həmin fənni yüksək qiymətlə keçmiş tələbələrlə həftəlik cədvəl üzrə 1 dəqiqəyə uyğunlaş. Canlı mesajlaş, sərfəli qiymətlə və ya pulsuz qarşılıqlı dəstəklə öyrən.',
      ctaFindBuddy: 'Tərəfdaş tap',
      ctaGroups: 'İmtahan qrupları',
      sampleProfile: 'Canlı nümunə profil',
      nextFreeSlot: 'Növbəti boş saat',
      sessionFee: 'Sessiya haqqı',
      viewScheduleBook: 'Cədvələ bax və rezervasiya et',
      marqueePause: 'Dayandır',
      marqueeResume: 'Davam',
      marqueePauseLabel: 'Hərəkəti dayandır',
      marqueeResumeLabel: 'Hərəkəti davam etdir',
      metrics: [
        { value: '200K+', label: 'Azərbaycan tələbə bazarı' },
        { value: '6–10 AZN', label: 'Orta 1 saatlıq fərdi dərs' },
        { value: '45+', label: 'Azərbaycan universiteti' },
        { value: '4.9 ★', label: 'Təsdiqlənmiş sessiya reytinqi' },
      ],
      howEyebrow: 'Necə işləyir',
      howTitle: 'Dörd addım. Sıfır mürəkkəblik.',
      steps: [
        {
          title: '01. Təsdiqlənmiş profil',
          desc: 'Universitet e-poçtu (.edu.az, @khazar.org, @ufaz.az) və tələbə ID ilə real akademik icmaya qoşulun.',
        },
        {
          title: '02. Dəqiq fənn axtarışı',
          desc: 'Universitet, fənn, büdcə və qarşılıqlı dəstək filtrləri ilə uyğun tərəfdaşı saniyələr içində tapın.',
        },
        {
          title: '03. Həftəlik slot seçimi',
          desc: 'Müəllimin həftəlik cədvəlindən boş saatı seçin, statusu izləyin və daxili çatla detalları razılaşdırın.',
        },
        {
          title: '04. Rəy və gəlir',
          desc: 'Tamamlanmış dərsdən sonra təsdiqli rəy yazın. Güclü olduğunuz fənlərdən dərs deyib gəlir qazanın.',
        },
      ],
      compareEyebrow: 'Niyə StudyBuddy?',
      compareTitle: 'Fərqi bir baxışda görün.',
      compareHeaders: ['Meyar', 'Fərdi müəllim', 'Video / AI', 'StudyBuddy'],
      compareRows: [
        ['Qiymət', '15–30 AZN / saat', 'Pulsuz', '6–10 AZN və ya Pulsuz'],
        ['Canlı fərdi izah', 'Bəli', 'Xeyr', 'Bəli · 1-ə-1 və qrup'],
        ['Eyni universitet və imtahan üslubu', 'Bəzən', 'Xeyr', 'Bəli (həmin fənni keçmiş tələbə)'],
        ['Cədvəl və çat rahatlığı', 'Çətin', 'Passiv', '1 dəqiqəyə slot seçimi və çat'],
      ],
      pricingEyebrow: 'Biznes model və komissiya',
      pricingTitle: 'Pilot, Standart və Premium — şəffaf şərtlər.',
      activeGlobalMode: 'Aktiv qlobal rejim',
      commissionSuffix: 'komissiya',
      pilotBadge: 'İlk buraxılış',
      pilotDesc: (spots) => `İlk ${spots} tələbə üçün komissiyasız buraxılış mərhələsi.`,
      pilotFeatures: (ratePct) => [
        `Ödənişli dərslərdə ${ratePct}% platforma komissiyası`,
        'Qarşılıqlı dəstək sessiyaları (0% komissiya)',
        'Həftəlik cədvəl və daxili çat',
      ],
      pilotCta: 'Pilot ilə başla',
      standardDesc: 'Öyrənməyə və dərs deməyə başlamaq üçün daimi pulsuz hesab.',
      standardFeatures: (paidPct, mutualPct) => [
        'Universitet və fənn üzrə tam axtarış',
        `Qarşılıqlı dəstək sessiyalarında ${mutualPct}% komissiya`,
        `Ödənişli dərslərdə ${paidPct}% platforma xidmət haqqı`,
        'Reytinq, təsdiqli rəy və mesajlaşma',
      ],
      standardCta: 'Tərəfdaş tap',
      premiumBadge: 'Aşağı komissiya',
      premiumDesc: 'Aktiv öyrənən və müntəzəm dərs deyən tələbələr üçün.',
      premiumFeatures: (paidPct) => [
        `Ödənişli dərslərdə aşağı (${paidPct}%) xidmət haqqı`,
        'Axtarış nəticələrində prioritet profil görünməsi',
        'Limitsiz imtahan hazırlıq qrupları yaratmaq',
        'Sürətli çat və həftəlik cədvəl üstünlüyü',
      ],
      premiumCta: 'Premium siyahıya qoşul',
      waitlistTaken: (taken, total) => `${taken} / ${total} erkən yer tutulub`,
      waitlistTitle: 'Pilot buraxılışa erkən qoşulun.',
      waitlistDesc: (total) =>
        `Universitetinizi və fənninizi yazın — uyğun dərs tərəfdaşları aktivləşəndə ilk sizə xəbər verək. İlk ${total} tələbəyə 0% komissiya və 1 ay pulsuz Premium verilir.`,
      waitlistDoneTitle: 'Erkən siyahıya qeydə alındınız',
      waitlistDoneDesc:
        'Məlumatlarınız gözləmə siyahısına əlavə edildi. Uyğun tərəfdaş aktivləşəndə ilk sizə xəbər verəcəyik.',
      waitlistAddAnother: 'Başqa qeydiyyat əlavə et',
      wlNameLabel: 'Ad və soyad *',
      wlNamePlaceholder: 'Məs: Aysel Həsənova',
      wlUniLabel: 'Universitet *',
      wlContactLabel: 'E-poçt və ya WhatsApp *',
      wlContactPlaceholder: 'ad@edu.az və ya +994 50...',
      wlGoalLabel: 'Məqsədiniz',
      wlGoalLearn: 'Öyrənmək istəyirəm',
      wlGoalTeach: 'Dərs deyib qazanmaq istəyirəm',
      wlGoalBoth: 'Hər ikisi (Öyrən + Öyrət)',
      wlSubjectLabel: 'Hansı fənn üzrə tərəfdaş axtarırsınız?',
      wlSubjectPlaceholder: 'Məs: Riyazi analiz II, Python, Makroiqtisadiyyat',
      wlSubmit: 'Gözləmə siyahısına qoşul',
      wlErrName: 'Ad və soyadınızı daxil edin.',
      wlErrUni: 'Universitetinizi seçin.',
      wlErrContact: 'E-poçt və ya WhatsApp nömrənizi daxil edin.',
      defaultSubject: 'Ümumi fənlər',
    },
    tutors: {
      eyebrow: 'Tərəfdaş axtarışı',
      title: 'Tərəfdaşınızı seçin.',
      subtitle: 'Profilə keçərək həftəlik cədvəldən boş saat seçə və ya birbaşa mesaj yaza bilərsiniz.',
      savedCount: (n) => `Yadda saxlananlar (${n})`,
      reset: 'Sıfırla',
      searchAria: 'Fənn, mövzu və ya tələbə adı axtar',
      searchPlaceholder: 'Fənn, mövzu, ad... (⌘K)',
      uniAria: 'Universitet seçin',
      allUnis: 'Bütün universitetlər',
      categoryAria: 'Fənn kateqoriyası',
      allSubjects: 'Bütün fənlər',
      sortAria: 'Sıralama',
      sortRating: 'Ən yüksək reytinq',
      sortPriceAsc: 'Ən sərfəli qiymət',
      sortExperience: 'Ən təcrübəli',
      formatAria: 'Dərs formatı',
      formatAll: 'Hamısı',
      formatPaid: 'Ödənişli (6–10 AZN)',
      formatFree: 'Qarşılıqlı dəstək (Pulsuz)',
      matchingCount: (n) => `${n} uyğun tələbə`,
      emptyTitle: 'Uyğun tələbə tapılmadı',
      emptyDesc: 'Axtarış sözünü və ya filtrləri dəyişib yenidən yoxlayın.',
      emptyReset: 'Filtrləri sıfırla',
      nextFreeSlot: (day, time) => `Növbəti boş saat: ${day}, ${time}`,
      checkSchedule: 'Həftəlik cədvəli yoxlayın',
      reviewCountShort: (n) => `(${n} rəy)`,
      lessonCountShort: (n) => `${n} dərs`,
      scheduleAndProfile: 'Cədvəl və profil',
      messageAria: (name) => `${name} ilə mesajlaş`,
      saveAria: (name, saved) => (saved ? `${name} profilini saxlananlardan sil` : `${name} profilini yadda saxla`),
      hourAbbrev: 's',
    },
    tutorProfile: {
      backToAll: 'Bütün tərəfdaşlara qayıt',
      saved: 'Yadda saxlanıb',
      save: 'Yadda saxla',
      reviewsLabel: (n) => `${n} rəy`,
      completedLessons: 'Keçirilən dərs',
      avgResponse: 'Orta cavab',
      aboutHeading: 'Haqqında',
      subjectsHeading: 'Öyrətdiyi fənlər',
      studentReviews: (n) => `Tələbə rəyləri (${n})`,
      verifiedSessionsOnly: 'Yalnız təsdiqlənmiş sessiyalar',
      addReview: 'Rəy əlavə et',
      reviewSuccess: 'Rəyiniz dərc olundu və profil reytinqi yeniləndi.',
      reviewUnlockedPrefix: (subject, day, time) =>
        `«${subject}» (${day}, ${time}) dərsiniz tamamlanıb — rəy yaza bilərsiniz.`,
      ratingAria: 'Reytinq',
      ratingOptions: [
        { value: 5, label: '5.0 — Əla izah' },
        { value: 4, label: '4.0 — Yaxşı' },
        { value: 3, label: '3.0 — Orta' },
        { value: 2, label: '2.0 — Zəif' },
        { value: 1, label: '1.0 — Qeyri-kafi' },
      ],
      reviewPlaceholder: 'Dərs təcrübəniz necə oldu?',
      publishReview: 'Rəyi paylaş',
      reviewLockedHint:
        'Rəy yalnız bu tələbə ilə «Dərslərim» bölməsində tamamlanmış dərs sessiyasından sonra açılır.',
      sessionFee: 'Sessiya haqqı',
      writeMessage: 'Mesaj yaz',
      pickSlotHeading: 'Həftəlik boş saatı seçin',
      slotsAria: 'Həftəlik dərs saatları',
      bookedSuffix: '· Doludur',
      subjectLabel: 'Fənn',
      durationLabel: 'Müddət',
      hoursOption: (h) => `${h} saat`,
      formatLabel: 'Görüş formatı',
      online: 'Onlayn',
      campus: 'Kampusda',
      noteLabel: 'Qısa qeyd (istəyə bağlı)',
      notePlaceholder: 'Hansı mövzudan başlamaq istəyirsiniz?',
      feeLine: (h) => `Dərs haqqı (${h} saat)`,
      platformFeeLabel: 'Platforma xidmət haqqı',
      mutualStandardLabel: (pct) => `Standart · Qarşılıqlı dəstək ${pct}%`,
      tutorNetLabel: 'Müəllimə xalis ödəniş',
      bookingCreatedHint:
        'Rezervasiya yaradıldı («Gözləyir» statusunda). Yuxarıdakı «Dərslərim» bölməsindən statusu idarə edə bilərsiniz.',
      reserveCta: (day, time) => `Rezervasiya et · ${day}, ${time}`,
      chooseFreeSlot: 'Boş saat seçin',
    },
    groups: {
      eyebrow: 'Birlikdə hazırlıq',
      title: 'İmtahan qrupları.',
      subtitle: 'Eyni fəndən imtahana hazırlaşan aktiv qruplara qoşulun və ya öz qrupunuzu yaradın.',
      createBtn: 'Yeni qrup yarat',
      uniFilterAria: 'Universitet filtri',
      all: 'Hamısı',
      activeCount: (n) => `${n} aktiv qrup`,
      emptyTitle: 'Bu universitet üzrə hələ qrup yoxdur',
      emptyDesc: 'İlk imtahan hazırlıq qrupunu siz yarada bilərsiniz.',
      organizer: (name) => `Təşkilatçı: ${name}`,
      leaveGroup: 'Qrupdan çıx',
      full: 'Yer dolub',
      joinGroup: 'Qrupa qoşul',
      modalAria: 'Yeni qrup yarat',
      modalTitle: 'Yeni imtahan qrupu yarat',
      titleLabel: 'Qrup başlığı *',
      titlePlaceholder: 'Məs: Riyazi analiz II — Final hazırlığı',
      uniLabel: 'Universitet',
      subjectLabel: 'Fənn *',
      subjectPlaceholder: 'Məs: Python',
      timeLabel: 'Görüş vaxtı',
      timeDefault: 'Şənbə, 14:00',
      locationLabel: 'Məkan / Link',
      locationDefault: 'Onlayn (Zoom)',
      categoryLabel: 'Kateqoriya',
      capacityLabel: 'Maks. yer',
      priceLabel: 'Qiymət (AZN)',
      descLabel: 'Təsvir',
      descPlaceholder: 'Hansı mövzuları təkrarlayacaqsınız?',
      descDefault: 'İmtahan mövzularının birlikdə təkrarı və məsələ həlli.',
      publishBtn: 'Qrupu dərc et',
      errRequired: 'Qrup adı və fənn bölməsini doldurun.',
    },
    becomeBuddy: {
      eyebrow: 'Tələbə-müəllimlər üçün',
      title: 'Biliyinizi paylaşın. Öz cədvəlinizlə qazanın.',
      subtitle:
        'Yüksək qiymətlə keçdiyiniz fənləri aşağı kurs tələbələrinə izah edin. Saatlıq qiymətinizi özünüz təyin edin və həftəlik boş vaxtınızı idarə edin.',
      calcTitle: 'Aylıq gəlir kalkulyatoru',
      calcPeriod: '4 həftəlik hesablama',
      weeklyHoursLabel: 'Həftəlik dərs saatı',
      hoursPerWeek: (h) => `${h} saat / həftə`,
      hourlyRateLabel: 'Saatlıq qiymətiniz',
      aznPerHour: (r) => `${r} AZN / saat`,
      commissionZero: 'Komissiya: 0 AZN',
      feePrefix: 'Haqq:',
      subIncluded: (price) => `${price} AZN abunə daxil`,
      publishedTitle: 'Profiliniz canlı yayımlandı',
      publishedDesc:
        'Artıq «Tərəfdaş tap» bölməsində görünürsünüz və tələbələr həftəlik cədvəlinizdən dərs seçə bilərlər.',
      viewTutorsBtn: 'Tərəfdaş siyahısına bax',
      formTitle: 'Profilinizi yaradın və siyahıya düşün',
      formDesc: 'Formu tamamladığınız an profiliniz «Tərəfdaş tap» bölməsində aktiv olacaq.',
      nameLabel: 'Ad və soyad *',
      namePlaceholder: 'Məs: Orxan Vəliyev',
      uniLabel: 'Universitet *',
      majorLabel: 'İxtisas *',
      majorPlaceholder: 'Kompüter Mühəndisliyi',
      yearLabel: 'Kurs',
      categoryLabel: 'Əsas kateqoriya',
      formatLabel: 'Format',
      formatPaid: 'Ödənişli dərs',
      formatFree: 'Qarşılıqlı dəstək (Pulsuz)',
      rateLabel: 'Saatlıq qiymət (AZN)',
      subjectsLabel: 'Fənlər (vergüllə) *',
      subjectsPlaceholder: 'Riyazi analiz I, Python',
      slotsLabel: 'Həftəlik boş dərs saatlarınız *',
      bioLabel: 'Özünüz haqqında qısa məlumat *',
      bioPlaceholder: 'Hansı mövzuları necə izah edirsiniz, imtahan təcrübəniz...',
      submitBtn: 'Profili dərc et',
      errFields: 'Zəhmət olmasa bütün vacib xanaları (ad, ixtisas, fənlər və qısa məlumat) doldurun.',
      errSlots: 'Ən azı 1 həftəlik boş dərs saatı seçin.',
      years: ['2-ci kurs', '3-cü kurs', '4-cü kurs', 'Magistratura'],
    },
    messages: {
      eyebrow: 'Daxili mesajlaşma',
      title: 'Mesajlar',
      activeConversations: (n) => `Aktiv söhbətlər (${n})`,
      emptyList: 'Hələ mesajlaşma yoxdur. Tərəfdaş profilindən «Mesaj yaz» düyməsini sıxın.',
      startChatHint: 'Söhbətə başlayın',
      newMessages: (n) => `${n} yeni mesaj`,
      viewSchedule: 'Cədvələ bax',
      quickReplies: [
        'Salam! Bu həftə boş saatınız varmı?',
        'Onlayn Zoom görüşü uyğundur?',
        'Midterm mövzuları üzrə hazırlıq istəyirəm.',
      ],
      inputAria: 'Mesaj yaz',
      inputPlaceholder: 'Mesajınızı yazın...',
      send: 'Göndər',
      selectConversation: 'Söhbət seçin',
    },
    faq: {
      eyebrow: 'Dəstək mərkəzi',
      title: 'Tez-tez verilən suallar.',
      subtitle: 'Platforma, təsdiqləmə, cədvəl və komissiya haqqında bütün detallar.',
      searchAria: 'Suallar arasında axtar',
      searchPlaceholder: 'Sual axtar... (məs: komissiya, tələbə ID, cədvəl)',
      categoryAria: 'FAQ kateqoriyası',
      empty: 'Bu sorğuya uyğun sual tapılmadı.',
      categories: {
        all: 'Hamısı',
        general: 'Ümumi',
        pricing: 'Ödəniş və Komissiya',
        safety: 'Təhlükəsizlik',
      },
      items: [
        {
          id: 'f1',
          categoryKey: 'general',
          question: 'StudyBuddy ChatGPT və ya YouTube videolarından nə ilə fərqlənir?',
          answer:
            'AI və videolar ümumi nəzəriyyə verir, amma universitetinizdə konkret müəllimin imtahan tərzini və laboratoriya tələblərini bilmir. StudyBuddy-də həmin fənni yenicə yüksək qiymətlə keçmiş real tələbə ilə canlı işləyirsiniz.',
        },
        {
          id: 'f2',
          categoryKey: 'general',
          question: 'Qarşılıqlı dəstək (Mutual Support) necə işləyir?',
          answer:
            'Bəzi tələbələr ödənişsiz bilik mübadiləsi təklif edir. Standart abunəlikdə qarşılıqlı dəstək sessiyalarında 5% komissiya tətbiq olunur; Pilot və Premium planlarda isə bu sessiyalar 0% komissiya ilə keçirilir.',
        },
        {
          id: 'f3',
          categoryKey: 'pricing',
          question: 'Komissiya siyasəti necədir? Pilot, Standart və Premium fərqləri nələrdir?',
          answer:
            'Pilot mərhələsində ilk 200 tələbə üçün ödənişli və qarşılıqlı dəstək dərslərində 0% komissiya tətbiq olunur. Standart planda aylıq abunə 0 AZN, ödənişli dərslərdə 10%, qarşılıqlı dəstək sessiyalarında isə 5% komissiya tutulur. Premium planda (10 AZN/ay) xidmət haqqı 5%-ə enir, axtarışda prioritet və limitsiz imtahan qrupu yaratmaq imkanı verilir.',
        },
        {
          id: 'f4',
          categoryKey: 'safety',
          question: 'Qeydiyyat üçün hansı məlumatlar tələb olunur?',
          answer:
            'Azərbaycandakı bütün universitetlərin tələbələri Google hesabı və ya rəsmi universitet e-poçtu (.edu.az, @ufaz.az, @khazar.org) ilə daxil ola bilər. İlk giriş zamanı universitetinizi seçirsiniz; tələbə bileti / ID əlavə etmək istəyə bağlıdır.',
        },
        {
          id: 'f5',
          categoryKey: 'general',
          question: 'Həftəlik dərs rezervasiyası və ləğvetmə necə işləyir?',
          answer:
            'Tələbənin profilində həftəlik boş saatlardan birini seçib rezervasiya edirsiniz. Sessiya «Gözləyir» → «Təsdiqləndi» → «Tamamlandı» statusları ilə izlənilir. Dərs tamamlandıqdan sonra təsdiqli rəy yaza bilərsiniz.',
        },
        {
          id: 'f6',
          categoryKey: 'safety',
          question: 'Akademik dürüstlük qaydaları necə qorunur?',
          answer:
            'StudyBuddy yalnız mövzuların izahı, məsələ həlli və imtahana hazırlıq üçündür. Köçürmə və ya başqasının əvəzinə imtahan vermək qəti qadağandır.',
        },
      ],
    },
    info: {
      about: {
        eyebrow: 'StudyBuddy haqqında',
        title: 'Azərbaycan tələbələri tərəfindən, Azərbaycan tələbələri üçün.',
        missionTitle: 'Missiyamız',
        missionBody:
          'StudyBuddy Azərbaycan universitetlərində təhsil alan təsdiqlənmiş tələbələri birləşdirir ki, heç kim çətin fənləri tək oxumasın. Bahalı fərdi müəllimlər əvəzinə tələbələr eyni fənni yüksək qiymətlə keçmiş yoldaşlarından 6–10 AZN-ə canlı dərs alır və ya qarşılıqlı dəstəklə bilik mübadiləsi aparırlar.',
        unisTitle: 'Əhatə olunan universitetlər',
        unisBody:
          'BDU, ADA, UNEC, ADNSU, Xəzər, BANM, AzTU, UFAZ, ATU, AzMİU, BMU, ADPU, ADU, Qarabağ Universiteti, SDU, GDU, NDU, LDU, MDU daxil olmaqla Azərbaycandakı 45+ dövlət və özəl ali təhsil müəssisəsinin tələbələri platformada birləşir.',
        trustTitle: 'Etibar və akademik dürüstlük',
        trustBody:
          'Üzvlər rəsmi universitet e-poçtu (.edu.az, @khazar.org, @ufaz.az) və tələbə ID yoxlaması ilə təsdiqlənir. Platforma yalnız canlı izah və imtahan hazırlığı üçündür — köçürmə və ya başqasının əvəzinə imtahan vermək qəti qadağandır.',
        ctaFind: 'Tərəfdaş tap',
        ctaContact: 'Əlaqə',
      },
      contact: {
        eyebrow: 'Əlaqə və dəstək',
        title: 'Bakı dəstək komandamızla əlaqə saxlayın.',
        phoneLabel: 'Telefon / WhatsApp',
        instagramLabel: 'Instagram',
        addressLabel: 'Ünvan',
        addressValue: 'Bakı, Azərbaycan',
        hoursLabel: 'Dəstək saatları',
        hoursValue: 'Bazar ertəsi – Şənbə, 09:00 – 21:00',
      },
      privacy: {
        title: 'Məxfilik siyasəti',
        p1: 'StudyBuddy tələbə məlumatlarını yalnız hesab təsdiqi, dərs uyğunlaşması, rezervasiyalar və daxili mesajlaşma üçün istifadə edir.',
        p2: 'Hesab girişləri və platforma məlumatları Firebase Authentication və Firestore təhlükəsizlik qaydaları ilə qorunur və icazəsiz üçüncü tərəflərlə paylaşılmır.',
      },
      terms: {
        title: 'İstifadə şərtləri',
        p1: 'Platforma canlı fərdi izah, qarşılıqlı dəstək və imtahan hazırlıq qrupları üçündür. Başqasının əvəzinə imtahan vermək, plagiat və akademik pozuntular qadağandır.',
        p2: 'Pilot (0%), Standart (ödənişli 10%, qarşılıqlı dəstək 5%) və Premium (10 AZN/ay, ödənişli 5%) xidmət haqqı şəffaf şəkildə rezervasiya mərhələsində göstərilir.',
      },
    },
    adminGate: {
      backHome: 'Ana səhifəyə qayıt',
      title: 'İdarəetmə panelinə giriş',
      subtitle: 'Bu bölmə yalnız təsdiqlənmiş StudyBuddy administrator hesabı üçün açıqdır.',
      wrongAccountPrefix: 'Hazırda',
      wrongAccountSuffix: 'hesabı ilə daxil olmusunuz. Bu hesabın admin icazəsi yoxdur.',
      logoutCurrent: 'Hesabdan çıxış et',
      signInBtn: 'Administrator Google hesabı ilə daxil ol',
      noPermission: 'Bu hesabın administrator icazəsi yoxdur.',
    },
    admin: {
      panelEyebrow: 'İdarəetmə paneli',
      panelTitle: 'StudyBuddy Admin',
      tabs: {
        overview: 'Ümumi baxış',
        users: (n) => `İstifadəçilər (${n})`,
        bookings: (n) => `Rezervasiyalar (${n})`,
        payments: (n) => `Ödənişlər (${n})`,
        groups: 'Qruplar & Waitlist',
        reviews: (n) => `Rəylər (${n})`,
        settings: 'Komissiya ayarları',
      },
      usersCsv: 'İstifadəçilər CSV',
      paymentsCsv: 'Ödənişlər CSV',
      seedCatalog: 'Demo kataloqu bazaya yaz',
      removeSeedCatalog: 'Demo kataloqu bazadan sil',
      showDemoData: 'Demo məlumatları bərpa et',
      hideDemoData: 'Real məlumatlara qayıt',
      demoBannerText: 'Demo rejimi aktivdir: ekranda müvəqqəti nümunə istifadəçilər göstərilir. Real istifadəçilər yalnız bazadakı real məlumatları görür.',
      refreshLocal: 'Real məlumatları yenilə',
      logout: 'Admin çıxışı',
      overviewTitle: 'Ümumi baxış',
      overviewSubtitle: 'İstifadəçilər, ödəniş dövriyyəsi, komissiya gəliri və universitet paylanmasının canlı statistikası.',
      activeMode: 'Aktiv komissiya rejimi:',
      kpiTotalUsers: 'Ümumi istifadəçi',
      kpiVerifiedCount: (n) => `${n} təsdiqlənmiş tələbə`,
      kpiGmv: 'Ümumi dövriyyə (GMV)',
      kpiPaidSessions: (n) => `${n} ödənilmiş sessiya`,
      kpiPlatformRevenue: 'Platforma gəliri',
      kpiRevenueSplit: (fee, sub) => `${fee} haqq · ${sub} abunə`,
      kpiBookings: 'Rezervasiyalar',
      kpiBookingsSplit: (p, c) => `${p} gözləyir · ${c} tamamlandı`,
      chartByUni: 'Universitetlər üzrə dövriyyə (AZN)',
      chartRevenueLabel: 'Dövriyyə',
      chartByPlan: 'Plan üzrə istifadəçi paylanması',
      peopleCount: (n) => `${n} nəfər`,
      kpiTutorPayouts: 'Müəllimlərə xalis ödəniş',
      kpiActiveGroups: 'Aktiv imtahan qrupları',
      kpiWaitlist: 'Gözləmə siyahısı (Waitlist)',
      usersTitle: 'İstifadəçi idarəetməsi',
      usersSearchPlaceholder: 'Ad, e-poçt, ID...',
      statusFilterAria: 'Status filtri',
      allStatuses: 'Bütün statuslar',
      pendingApproval: 'Təsdiq gözləyir',
      colUser: 'İstifadəçi',
      colUniId: 'Universitet / ID',
      colRole: 'Rol',
      colPlan: 'Plan',
      colStatus: 'Status',
      colAction: 'Əməliyyat',
      revokeVerify: 'Ləğv et',
      verify: 'Təsdiqlə',
      unblock: 'Aç',
      suspend: 'Dayandır',
      bookingsTitle: 'Rezervasiyalar və cədvəl',
      colSubjectTime: 'Fənn / Vaxt',
      colStudentTutor: 'Tələbə → Müəllim',
      colAmount: 'Məbləğ',
      colManage: 'İdarə et',
      paymentsTitle: 'Ödənişlər və komissiya dəftəri',
      exportCsv: 'CSV ixrac et',
      colIdDate: 'ID / Tarix',
      colGross: 'Ümumi',
      colCommission: 'Komissiya',
      colNet: 'Xalis',
      groupsTitle: (n) => `İmtahan qrupları (${n})`,
      membersCount: (joined, cap) => `${joined}/${cap} üzv`,
      waitlistTitle: (n) => `Gözləmə siyahısı / Waitlist (${n})`,
      colName: 'Ad',
      colUni: 'Universitet',
      colContact: 'Əlaqə',
      colSubjectPlan: 'Fənn / Plan',
      reviewsTitle: 'Rəylərin moderasiyası',
      settingsTitle: 'Komissiya və tarif ayarları',
      settingsSubtitle: 'Dəyişikliklər dərhal Ana səhifə, Tələbə profili kalkulyatoru və rezervasiya qiymətlərində tətbiq olunur.',
      globalModeLabel: 'Aktiv qlobal komissiya rejimi',
      modePilotDesc: 'İlk buraxılış',
      modeStandardDesc: 'Əsas bazar',
      modePremiumDesc: 'Endirimli',
      stdFeeLabel: 'Standart komissiya (%)',
      stdMutualFeeLabel: 'Standart qarşılıqlı dəstək (%)',
      prmFeeLabel: 'Premium komissiya (%)',
      prmPriceLabel: 'Premium aylıq qiymət (AZN)',
      pilotSpotsLabel: 'Tutulmuş pilot yerlər',
      pilotCampaignActive: 'Pilot 0% kampaniyası aktivdir',
      pilotCampaignPaused: 'Pilot 0% kampaniyası dayandırılıb',
      pauseBtn: 'Dayandır',
      activateBtn: 'Aktiv et',
      csvUsersHeaders: ['ID', 'Ad Soyad', 'Email', 'Tələbə ID', 'Universitet', 'Rol', 'Plan', 'Təsdiqli', 'Status', 'Tarix'],
      csvPaymentsHeaders: ['ID', 'Rezervasiya', 'Tələbə', 'Müəllim', 'Plan', 'Ümumi (AZN)', 'Komissiya (AZN)', 'Xalis (AZN)', 'Status', 'Üsul', 'Tarix'],
    },
  },
  en: {
    meta: {
      title: 'StudyBuddy — Peer-to-peer tutoring for students in Azerbaijan',
      description:
        'Peer-to-peer learning, weekly slot booking, exam prep groups, and live chat for university students across Azerbaijan.',
      langName: 'English',
      langSwitchedToast: 'Language: English',
    },
    common: {
      loading: 'Loading...',
      close: 'Close',
      free: 'Free',
      hour: 'hr',
      hourShort: 'h',
      month: 'mo',
      person: 'person',
      all: 'All',
      selectPlaceholder: 'Select...',
      verifiedStudent: 'Verified student',
      verified: 'Verified',
      online: 'Online',
      campus: 'On campus',
      reset: 'Reset',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      search: 'Search',
      reviews: 'reviews',
      sessions: 'sessions',
      yes: 'Yes',
      no: 'No',
      active: 'Active',
      pending: 'Pending',
      suspended: 'Suspended',
      confirmed: 'Confirmed',
      completed: 'Completed',
      cancelled: 'Cancelled',
      paid: 'Paid',
      refunded: 'Refunded',
      pilot: 'Pilot',
      standard: 'Standard',
      premium: 'Premium',
      mutualSupport: 'Mutual support',
      studentRole: 'Student',
      tutorRole: 'Tutor',
      adminRole: 'Admin',
      backHome: 'Back to home',
    },
    header: {
      navAria: 'Primary navigation',
      findBuddy: 'Find a buddy',
      groups: 'Groups',
      becomeBuddy: 'Become a tutor',
      messages: 'Messages',
      admin: 'Admin',
      profile: 'Profile',
      myLessons: 'My lessons',
      signIn: 'Sign in',
      signInRegister: 'Sign in / Register',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    footer: {
      navAria: 'Footer navigation',
      langAria: 'Language selector',
      tagline: '© 2026 StudyBuddy · Baku, Azerbaijan · @studybuddy · +994 50 550 10 03',
      findBuddy: 'Find a buddy',
      groups: 'Exam groups',
      becomeBuddy: 'Become a tutor',
      faq: 'FAQ',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
    },
    toasts: {
      welcome: (name) => `Welcome, ${name}`,
      loggedOut: 'Signed out',
      booked: (day, time) => `Booked: ${day}, ${time}`,
      sessionConfirmed: 'Session confirmed',
      sessionCompleted: 'Session completed — you can now leave a review',
      sessionCancelled: 'Session cancelled',
      reviewPublished: 'Your review has been published',
      groupMembershipUpdated: 'Group membership updated',
      groupCreated: 'New exam group created and saved',
      tutorPublished: 'Your tutor profile is now live',
      waitlistSuccess: 'You joined the early access waitlist',
      waitlistError: 'Something went wrong while signing up. Please try again.',
      userUpdated: 'User updated',
      userDeleted: 'User deleted',
      paymentUpdated: 'Payment status updated',
      commissionSaved: 'Commission settings saved',
      catalogSeeded: (count) => `${count} documents written to Firestore`,
      catalogRefreshed: 'Data refreshed from Firestore',
      profileSaved: 'Profile details saved',
      profileSaveError: 'Could not update your profile. Please try again.',
      demoRestored: 'Demo data temporarily restored',
      demoCleared: 'Demo data hidden — showing live data',
      seedRemoved: (count) => `${count} demo documents removed from Firestore`,
    },
    profile: {
      title: 'My profile',
      subtitle: 'Manage your personal details, bookings, and account status here.',
      signInTitle: 'Sign in to view your profile',
      signInDesc: 'Sign in with Google to view your bookings, joined study groups, and profile settings.',
      editTitle: 'Edit profile details',
      editSubtitle: 'Changes are saved directly to your account.',
      fullNameLabel: 'Full name',
      universityLabel: 'University',
      studentIdLabel: 'Student ID (optional)',
      studentIdPlaceholder: 'e.g. SB-2026-0412',
      roleLabel: 'Account role',
      roleAdminLocked: 'Administrator role cannot be changed for security.',
      saveChanges: 'Save changes',
      savedNote: 'Profile updated.',
      errFullName: 'Please enter your full name (at least 3 characters).',
      errUniversity: 'Please select your university.',
      errStudentId: 'Student ID must be at least 4 characters.',
      accountSummary: 'Account summary',
      emailLabel: 'Email',
      planLabel: 'Plan',
      statusLabel: 'Status',
      memberSinceLabel: 'Member since',
      totalSpentLabel: 'Total spent',
      totalEarnedLabel: 'Total earned',
      statsBookings: 'Bookings',
      statsCompleted: 'Completed',
      statsGroups: 'Groups',
      statsSavedTutors: 'Saved tutors',
      recentBookingsTitle: 'Recent bookings',
      recentBookingsEmpty: 'You have no bookings yet.',
      viewAllBookings: 'View all',
      myGroupsTitle: 'Joined study groups',
      myGroupsEmpty: 'You have not joined any study groups yet.',
      browseGroups: 'Browse groups',
      savedTutorsTitle: 'Saved study buddies',
      savedTutorsEmpty: 'You have not saved any tutor profiles yet.',
      browseTutors: 'Find a buddy',
      openAdminPanel: 'Admin panel',
    },
    errors: {
      title: 'Something went wrong',
      description: 'A temporary error occurred in the app. Please reload the page and try again.',
      reload: 'Reload page',
      adminNoAccess: 'This Google account does not have administrator access.',
      popupClosed: 'Sign-in popup was closed.',
      popupBlocked:
        'The browser blocked the sign-in popup. Click the popup icon in the address bar, allow popups for this site, and try again.',
      unauthorizedDomain: (hostname) =>
        `This domain (${hostname}) is not listed under Firebase Authentication → Settings → Authorized domains.`,
      operationNotAllowed:
        'Google sign-in is not enabled under Firebase Console → Authentication → Sign-in method.',
      networkError: 'A network error occurred. Check your internet connection and try again.',
      redirectFailed:
        'Your browser did not preserve the Google sign-in session (third-party cookie/storage restriction). Please allow popups for this site and sign in again.',
      redirectSignInBtn: 'Sign in without popup (redirect)',
      openNewTab: 'Open in new tab',
      googleSignInError: 'An error occurred during Google sign-in.',
    },
    auth: {
      modalTitleSignIn: 'Sign in / Register',
      modalTitleOnboarding: 'Complete your student profile',
      introPrefix: 'Sign in directly with your university account (',
      introSuffix: ') or Google account. Your profile is securely stored in our live database.',
      googleBtn: 'Continue with Google',
      verificationNote:
        'Students from all universities across Azerbaijan select their university on first sign-in; adding a student ID is optional.',
      accountLabel: 'Signed in as:',
      fullNameLabel: 'Full name *',
      fullNamePlaceholder: 'e.g. Kamran Aliyev',
      universityLabel: 'University *',
      studentIdOptionalLabel: 'Student ID (optional)',
      studentIdPlaceholder: 'e.g. 2401552 or B23456789',
      goalLabel: 'Your goal',
      goalStudent: 'I want to learn',
      goalTutor: 'I want to teach and earn',
      saveContinue: 'Save profile and continue',
      errSuspended: 'This account is temporarily suspended.',
      errFullName: 'Please enter your full first and last name.',
      errUniversity: 'Please select your university.',
      errStudentId: 'Student ID format is invalid.',
      errSaveProfile: 'Could not save your profile. Please try again.',
    },
    bookingsDrawer: {
      ariaLabel: 'My lessons panel',
      title: 'My Lessons & Schedule',
      emptyTitle: 'No booked lessons yet',
      emptyDesc: 'Pick a free slot on any tutor’s weekly calendar in Find a buddy.',
      confirm: 'Confirm',
      markCompleted: 'Mark completed',
      cancel: 'Cancel',
      writeReview: 'Write review',
      planLabel: 'Plan',
      logout: 'Sign out',
      signInRegister: 'Sign in / Register',
      hoursUnit: (h) => `${h} ${h === 1 ? 'hr' : 'hrs'}`,
      planFeeLabel: (plan, ratePct) =>
        plan === 'pilot'
          ? `Pilot (${ratePct}%)`
          : plan === 'premium'
            ? `Premium (${ratePct}%)`
            : `Standard (${ratePct}%)`,
    },
    home: {
      heroImageAlt: 'Baku university library',
      heroEyebrow: 'Peer-to-peer learning for Azerbaijan universities',
      heroTitle: 'Don’t study hard courses alone. Find your study buddy.',
      heroSubtitle:
        'Match in one minute with peers at your university who aced the exact same course. Chat live, book a weekly slot, and learn affordably or via mutual support.',
      ctaFindBuddy: 'Find a buddy',
      ctaGroups: 'Exam groups',
      sampleProfile: 'Live sample profile',
      nextFreeSlot: 'Next free slot',
      sessionFee: 'Session rate',
      viewScheduleBook: 'View schedule and book',
      marqueePause: 'Pause',
      marqueeResume: 'Play',
      marqueePauseLabel: 'Pause university marquee',
      marqueeResumeLabel: 'Resume university marquee',
      metrics: [
        { value: '200K+', label: 'University students in Azerbaijan' },
        { value: '6–10 AZN', label: 'Average 1-hour private session' },
        { value: '45+', label: 'Universities across Azerbaijan' },
        { value: '4.9 ★', label: 'Verified session rating' },
      ],
      howEyebrow: 'How it works',
      howTitle: 'Four steps. Zero friction.',
      steps: [
        {
          title: '01. Verified profile',
          desc: 'Join a real academic community using your university email (.edu.az, @khazar.org, @ufaz.az) and student ID.',
        },
        {
          title: '02. Exact subject search',
          desc: 'Find the right peer in seconds using university, subject, budget, and mutual support filters.',
        },
        {
          title: '03. Weekly slot booking',
          desc: 'Select an open time slot on the tutor’s calendar, track status updates, and coordinate in live chat.',
        },
        {
          title: '04. Reviews & earnings',
          desc: 'Leave a verified review after completing a lesson. Teach courses you excelled in and earn on your schedule.',
        },
      ],
      compareEyebrow: 'Why StudyBuddy?',
      compareTitle: 'See the difference at a glance.',
      compareHeaders: ['Criteria', 'Private tutor', 'Video / AI', 'StudyBuddy'],
      compareRows: [
        ['Price', '15–30 AZN / hr', 'Free', '6–10 AZN or Free'],
        ['Live 1-on-1 explanation', 'Yes', 'No', 'Yes · 1-on-1 & group'],
        ['Same campus & exam style', 'Sometimes', 'No', 'Yes (student who passed it)'],
        ['Scheduling & chat', 'Hard', 'Passive', '1-minute slot booking & chat'],
      ],
      pricingEyebrow: 'Business model & commission',
      pricingTitle: 'Pilot, Standard, and Premium — transparent terms.',
      activeGlobalMode: 'Active global mode',
      commissionSuffix: 'fee',
      pilotBadge: 'Launch offer',
      pilotDesc: (spots) => `Zero-commission launch phase for the first ${spots} students.`,
      pilotFeatures: (ratePct) => [
        `${ratePct}% platform commission on paid sessions`,
        'Mutual support sessions (0% commission)',
        'Weekly calendar and live internal chat',
      ],
      pilotCta: 'Start with Pilot',
      standardDesc: 'Always-free account to start learning and teaching.',
      standardFeatures: (paidPct, mutualPct) => [
        'Full search by university and subject',
        `${mutualPct}% commission on mutual support sessions`,
        `${paidPct}% platform fee on paid sessions`,
        'Ratings, verified reviews, and live chat',
      ],
      standardCta: 'Find a buddy',
      premiumBadge: 'Lowest fee',
      premiumDesc: 'For active learners and regular peer tutors.',
      premiumFeatures: (paidPct) => [
        `Lower (${paidPct}%) service fee on paid sessions`,
        'Priority visibility in search results',
        'Create unlimited exam prep groups',
        'Faster chat and weekly scheduling perks',
      ],
      premiumCta: 'Join Premium waitlist',
      waitlistTaken: (taken, total) => `${taken} / ${total} early spots claimed`,
      waitlistTitle: 'Join the pilot launch early.',
      waitlistDesc: (total) =>
        `Enter your university and subject — we’ll notify you first when matching tutors go live. First ${total} students receive 0% commission and 1 month of Premium free.`,
      waitlistDoneTitle: 'You’re on the early waitlist',
      waitlistDoneDesc: 'Your details have been saved. We’ll notify you as soon as matching peers are active.',
      waitlistAddAnother: 'Add another entry',
      wlNameLabel: 'Full name *',
      wlNamePlaceholder: 'e.g. Aysel Hasanova',
      wlUniLabel: 'University *',
      wlContactLabel: 'Email or WhatsApp *',
      wlContactPlaceholder: 'name@edu.az or +994 50...',
      wlGoalLabel: 'Your goal',
      wlGoalLearn: 'I want to learn',
      wlGoalTeach: 'I want to teach and earn',
      wlGoalBoth: 'Both (Learn + Teach)',
      wlSubjectLabel: 'Which subject do you need a buddy for?',
      wlSubjectPlaceholder: 'e.g. Calculus II, Python, Macroeconomics',
      wlSubmit: 'Join waitlist',
      wlErrName: 'Please enter your full name.',
      wlErrUni: 'Please select your university.',
      wlErrContact: 'Please enter your email or WhatsApp number.',
      defaultSubject: 'General subjects',
    },
    tutors: {
      eyebrow: 'Peer directory',
      title: 'Choose your study buddy.',
      subtitle: 'Open a profile to pick an available weekly time slot or start a direct chat.',
      savedCount: (n) => `Saved (${n})`,
      reset: 'Reset',
      searchAria: 'Search by subject, topic, or student name',
      searchPlaceholder: 'Subject, topic, name... (⌘K)',
      uniAria: 'Select university',
      allUnis: 'All universities',
      categoryAria: 'Subject category',
      allSubjects: 'All subjects',
      sortAria: 'Sort by',
      sortRating: 'Highest rating',
      sortPriceAsc: 'Lowest price',
      sortExperience: 'Most experienced',
      formatAria: 'Session format',
      formatAll: 'All',
      formatPaid: 'Paid (6–10 AZN)',
      formatFree: 'Mutual support (Free)',
      matchingCount: (n) => `${n} matching students`,
      emptyTitle: 'No matching students found',
      emptyDesc: 'Try adjusting your search query or filters.',
      emptyReset: 'Reset filters',
      nextFreeSlot: (day, time) => `Next free slot: ${day}, ${time}`,
      checkSchedule: 'Check weekly schedule',
      reviewCountShort: (n) => `(${n} reviews)`,
      lessonCountShort: (n) => `${n} lessons`,
      scheduleAndProfile: 'Schedule & profile',
      messageAria: (name) => `Message ${name}`,
      saveAria: (name, saved) => (saved ? `Remove ${name} from saved` : `Save ${name}`),
      hourAbbrev: 'hr',
    },
    tutorProfile: {
      backToAll: 'Back to all tutors',
      saved: 'Saved',
      save: 'Save',
      reviewsLabel: (n) => `${n} reviews`,
      completedLessons: 'Lessons taught',
      avgResponse: 'Avg. response',
      aboutHeading: 'About',
      subjectsHeading: 'Subjects taught',
      studentReviews: (n) => `Student reviews (${n})`,
      verifiedSessionsOnly: 'Verified sessions only',
      addReview: 'Add a review',
      reviewSuccess: 'Your review is live and the profile rating has been updated.',
      reviewUnlockedPrefix: (subject, day, time) =>
        `Your «${subject}» (${day}, ${time}) lesson is complete — you can leave a review now.`,
      ratingAria: 'Rating',
      ratingOptions: [
        { value: 5, label: '5.0 — Excellent' },
        { value: 4, label: '4.0 — Good' },
        { value: 3, label: '3.0 — Average' },
        { value: 2, label: '2.0 — Fair' },
        { value: 1, label: '1.0 — Poor' },
      ],
      reviewPlaceholder: 'How was your session?',
      publishReview: 'Post review',
      reviewLockedHint: 'Reviews unlock after you complete a booked session with this tutor in My Lessons.',
      sessionFee: 'Session fee',
      writeMessage: 'Message',
      pickSlotHeading: 'Select a weekly free slot',
      slotsAria: 'Weekly lesson slots',
      bookedSuffix: '· Booked',
      subjectLabel: 'Subject',
      durationLabel: 'Duration',
      hoursOption: (h) => `${h} ${h === 1 ? 'hour' : 'hours'}`,
      formatLabel: 'Meeting format',
      online: 'Online',
      campus: 'On campus',
      noteLabel: 'Short note (optional)',
      notePlaceholder: 'Which topic would you like to start with?',
      feeLine: (h) => `Session fee (${h} ${h === 1 ? 'hr' : 'hrs'})`,
      platformFeeLabel: 'Platform service fee',
      mutualStandardLabel: (pct) => `Standard · Mutual support ${pct}%`,
      tutorNetLabel: 'Tutor net payout',
      bookingCreatedHint: 'Booking created with status Pending. Manage status from My Lessons above.',
      reserveCta: (day, time) => `Reserve · ${day}, ${time}`,
      chooseFreeSlot: 'Select a free slot',
    },
    groups: {
      eyebrow: 'Study together',
      title: 'Exam groups.',
      subtitle: 'Join active exam prep groups for your course or create your own.',
      createBtn: 'Create group',
      uniFilterAria: 'University filter',
      all: 'All',
      activeCount: (n) => `${n} active groups`,
      emptyTitle: 'No groups for this university yet',
      emptyDesc: 'Be the first to start an exam prep group here.',
      organizer: (name) => `Host: ${name}`,
      leaveGroup: 'Leave group',
      full: 'Full',
      joinGroup: 'Join group',
      modalAria: 'Create new group',
      modalTitle: 'Create an exam group',
      titleLabel: 'Group title *',
      titlePlaceholder: 'e.g. Calculus II — Final review',
      uniLabel: 'University',
      subjectLabel: 'Subject *',
      subjectPlaceholder: 'e.g. Python',
      timeLabel: 'Meeting time',
      timeDefault: 'Saturday, 14:00',
      locationLabel: 'Location / Link',
      locationDefault: 'Online (Zoom)',
      categoryLabel: 'Category',
      capacityLabel: 'Max seats',
      priceLabel: 'Price (AZN)',
      descLabel: 'Description',
      descPlaceholder: 'Which topics will you review together?',
      descDefault: 'Collaborative exam review and problem solving.',
      publishBtn: 'Publish group',
      errRequired: 'Please enter a group title and subject.',
    },
    becomeBuddy: {
      eyebrow: 'For peer tutors',
      title: 'Share what you know. Earn on your schedule.',
      subtitle:
        'Help younger students master courses you aced. Set your own hourly rate and manage your weekly availability.',
      calcTitle: 'Monthly earnings calculator',
      calcPeriod: '4-week estimate',
      weeklyHoursLabel: 'Weekly teaching hours',
      hoursPerWeek: (h) => `${h} hrs / week`,
      hourlyRateLabel: 'Your hourly rate',
      aznPerHour: (r) => `${r} AZN / hr`,
      commissionZero: 'Commission: 0 AZN',
      feePrefix: 'Fee:',
      subIncluded: (price) => `Incl. ${price} AZN plan`,
      publishedTitle: 'Your profile is live',
      publishedDesc: 'You are now listed in Find a buddy, and students can book slots from your weekly schedule.',
      viewTutorsBtn: 'Browse tutor directory',
      formTitle: 'Create your profile and get listed',
      formDesc: 'As soon as you submit, your profile becomes active in Find a buddy.',
      nameLabel: 'Full name *',
      namePlaceholder: 'e.g. Orkhan Valiyev',
      uniLabel: 'University *',
      majorLabel: 'Major *',
      majorPlaceholder: 'Computer Engineering',
      yearLabel: 'Year',
      categoryLabel: 'Primary category',
      formatLabel: 'Format',
      formatPaid: 'Paid session',
      formatFree: 'Mutual support (Free)',
      rateLabel: 'Hourly rate (AZN)',
      subjectsLabel: 'Subjects (comma-separated) *',
      subjectsPlaceholder: 'Calculus I, Python',
      slotsLabel: 'Weekly available slots *',
      bioLabel: 'Short bio *',
      bioPlaceholder: 'Share which topics you explain best and your exam experience...',
      submitBtn: 'Publish profile',
      errFields: 'Please fill in all required fields (name, major, subjects, and bio).',
      errSlots: 'Select at least 1 weekly available slot.',
      years: ['2nd year', '3rd year', '4th year', 'Master’s'],
    },
    messages: {
      eyebrow: 'Internal messaging',
      title: 'Messages',
      activeConversations: (n) => `Active chats (${n})`,
      emptyList: 'No conversations yet. Click Message on any tutor profile to start chatting.',
      startChatHint: 'Start the conversation',
      newMessages: (n) => `${n} new`,
      viewSchedule: 'View schedule',
      quickReplies: [
        'Hi! Do you have a free slot this week?',
        'Would an online Zoom call work for you?',
        'I’d like to prepare for midterm topics.',
      ],
      inputAria: 'Write a message',
      inputPlaceholder: 'Type your message...',
      send: 'Send',
      selectConversation: 'Select a conversation',
    },
    faq: {
      eyebrow: 'Help center',
      title: 'Frequently asked questions.',
      subtitle: 'Everything about verification, scheduling, groups, and commissions.',
      searchAria: 'Search questions',
      searchPlaceholder: 'Search... (e.g. commission, student ID, schedule)',
      categoryAria: 'FAQ category',
      empty: 'No questions matched your search.',
      categories: {
        all: 'All',
        general: 'General',
        pricing: 'Pricing & Fees',
        safety: 'Safety',
      },
      items: [
        {
          id: 'f1',
          categoryKey: 'general',
          question: 'How is StudyBuddy different from ChatGPT or YouTube videos?',
          answer:
            'AI and videos cover generic theory, not how your specific professor grades exams or runs labs. On StudyBuddy you work live with a real student who recently aced that exact course at your university.',
        },
        {
          id: 'f2',
          categoryKey: 'general',
          question: 'How does Mutual Support work?',
          answer:
            'Some students offer peer-to-peer knowledge exchange at zero hourly rate. Under the Standard plan, mutual support sessions carry a 5% commission; Pilot and Premium plans carry 0% on mutual support.',
        },
        {
          id: 'f3',
          categoryKey: 'pricing',
          question: 'What is the commission policy for Pilot, Standard, and Premium?',
          answer:
            'During Pilot, the first 200 students pay 0% commission on both paid and mutual support sessions. Standard is 0 AZN/month with a 10% fee on paid lessons and 5% on mutual support. Premium (10 AZN/month) lowers the paid fee to 5% and unlocks priority search and unlimited exam groups.',
        },
        {
          id: 'f4',
          categoryKey: 'safety',
          question: 'What is required to sign up?',
          answer:
            'Students from any university in Azerbaijan can sign in via Google or their university email (.edu.az, @ufaz.az, @khazar.org). First-time sign-ins require selecting your university; entering a student ID is optional.',
        },
        {
          id: 'f5',
          categoryKey: 'general',
          question: 'How do weekly slot booking and cancellations work?',
          answer:
            'Pick any open weekly slot on a tutor’s profile to book. Bookings move through Pending → Confirmed → Completed. Once completed, you can leave a verified review.',
        },
        {
          id: 'f6',
          categoryKey: 'safety',
          question: 'How is academic integrity protected?',
          answer:
            'StudyBuddy is strictly for topic explanations, problem solving, and exam preparation. Cheating or taking exams on someone else’s behalf is strictly prohibited.',
        },
      ],
    },
    info: {
      about: {
        eyebrow: 'About StudyBuddy',
        title: 'Built by students in Azerbaijan, for students in Azerbaijan.',
        missionTitle: 'Our mission',
        missionBody:
          'StudyBuddy connects verified students across universities in Azerbaijan so nobody has to tackle difficult courses alone. Instead of costly private tutors, students learn live from peers who recently aced the same course for 6–10 AZN/hr or through mutual support.',
        unisTitle: 'Universities covered',
        unisBody:
          'Students from 45+ public and private universities across Azerbaijan — including BSU, ADA, UNEC, ADNSU, Khazar, BHOS, AzTU, UFAZ, AMU, BMU, AzMIU, Karabakh University, SSU, GSU, NSU, LSU, and MSU — connect on StudyBuddy.',
        trustTitle: 'Trust & academic integrity',
        trustBody:
          'Members verify via official university email (.edu.az, @khazar.org, @ufaz.az) and student ID. The platform is strictly for live explanations and exam prep — cheating or impersonation is strictly prohibited.',
        ctaFind: 'Find a buddy',
        ctaContact: 'Contact',
      },
      contact: {
        eyebrow: 'Contact & support',
        title: 'Reach our Baku support team.',
        phoneLabel: 'Phone / WhatsApp',
        instagramLabel: 'Instagram',
        addressLabel: 'Location',
        addressValue: 'Baku, Azerbaijan',
        hoursLabel: 'Support hours',
        hoursValue: 'Monday – Saturday, 09:00 – 21:00',
      },
      privacy: {
        title: 'Privacy policy',
        p1: 'StudyBuddy uses student data strictly for account verification, tutor matching, bookings, and internal messaging.',
        p2: 'Authentication and platform records are protected by Firebase Authentication and Firestore security rules and are never sold to unauthorized third parties.',
      },
      terms: {
        title: 'Terms of use',
        p1: 'The platform is intended for live tutoring, mutual support, and exam prep groups. Taking exams for someone else, plagiarism, and academic dishonesty are prohibited.',
        p2: 'Pilot (0%), Standard (10% paid, 5% mutual support), and Premium (10 AZN/mo, 5% paid) service fees are shown transparently before booking.',
      },
    },
    adminGate: {
      backHome: 'Back to home',
      title: 'Administrator sign-in',
      subtitle: 'This area is restricted to authorized StudyBuddy administrator accounts.',
      wrongAccountPrefix: 'You are currently signed in as',
      wrongAccountSuffix: '. This account does not have administrator permissions.',
      logoutCurrent: 'Sign out of current account',
      signInBtn: 'Sign in with admin Google account',
      noPermission: 'This account does not have administrator access.',
    },
    admin: {
      panelEyebrow: 'Control center',
      panelTitle: 'StudyBuddy Admin',
      tabs: {
        overview: 'Overview',
        users: (n) => `Users (${n})`,
        bookings: (n) => `Bookings (${n})`,
        payments: (n) => `Payments (${n})`,
        groups: 'Groups & Waitlist',
        reviews: (n) => `Reviews (${n})`,
        settings: 'Commission settings',
      },
      usersCsv: 'Users CSV',
      paymentsCsv: 'Payments CSV',
      seedCatalog: 'Seed demo catalog to DB',
      removeSeedCatalog: 'Remove demo catalog from DB',
      showDemoData: 'Restore demo data',
      hideDemoData: 'Return to live data',
      demoBannerText: 'Demo preview is active: temporary sample users are shown here. Real visitors only see live database records.',
      refreshLocal: 'Refresh live data',
      logout: 'Admin sign out',
      overviewTitle: 'Overview',
      overviewSubtitle: 'Live metrics for users, gross volume, commission revenue, and university distribution.',
      activeMode: 'Active commission mode:',
      kpiTotalUsers: 'Total users',
      kpiVerifiedCount: (n) => `${n} verified students`,
      kpiGmv: 'Gross volume (GMV)',
      kpiPaidSessions: (n) => `${n} paid sessions`,
      kpiPlatformRevenue: 'Platform revenue',
      kpiRevenueSplit: (fee, sub) => `${fee} fee · ${sub} subs`,
      kpiBookings: 'Bookings',
      kpiBookingsSplit: (p, c) => `${p} pending · ${c} completed`,
      chartByUni: 'Revenue by university (AZN)',
      chartRevenueLabel: 'Volume',
      chartByPlan: 'Users by plan',
      peopleCount: (n) => `${n} users`,
      kpiTutorPayouts: 'Net tutor payouts',
      kpiActiveGroups: 'Active exam groups',
      kpiWaitlist: 'Waitlist entries',
      usersTitle: 'User management',
      usersSearchPlaceholder: 'Name, email, ID...',
      statusFilterAria: 'Status filter',
      allStatuses: 'All statuses',
      pendingApproval: 'Pending verification',
      colUser: 'User',
      colUniId: 'University / ID',
      colRole: 'Role',
      colPlan: 'Plan',
      colStatus: 'Status',
      colAction: 'Action',
      revokeVerify: 'Revoke',
      verify: 'Verify',
      unblock: 'Restore',
      suspend: 'Suspend',
      bookingsTitle: 'Bookings & schedule',
      colSubjectTime: 'Subject / Time',
      colStudentTutor: 'Student → Tutor',
      colAmount: 'Amount',
      colManage: 'Manage',
      paymentsTitle: 'Payments & commission ledger',
      exportCsv: 'Export CSV',
      colIdDate: 'ID / Date',
      colGross: 'Gross',
      colCommission: 'Fee',
      colNet: 'Net',
      groupsTitle: (n) => `Exam groups (${n})`,
      membersCount: (joined, cap) => `${joined}/${cap} members`,
      waitlistTitle: (n) => `Waitlist (${n})`,
      colName: 'Name',
      colUni: 'University',
      colContact: 'Contact',
      colSubjectPlan: 'Subject / Plan',
      reviewsTitle: 'Review moderation',
      settingsTitle: 'Commission & plan settings',
      settingsSubtitle: 'Changes apply immediately to the homepage, earnings calculator, and booking checkout.',
      globalModeLabel: 'Active global commission mode',
      modePilotDesc: 'Launch phase',
      modeStandardDesc: 'Core market',
      modePremiumDesc: 'Discounted',
      stdFeeLabel: 'Standard fee (%)',
      stdMutualFeeLabel: 'Standard mutual support (%)',
      prmFeeLabel: 'Premium fee (%)',
      prmPriceLabel: 'Premium monthly price (AZN)',
      pilotSpotsLabel: 'Claimed pilot spots',
      pilotCampaignActive: 'Pilot 0% campaign is active',
      pilotCampaignPaused: 'Pilot 0% campaign is paused',
      pauseBtn: 'Pause',
      activateBtn: 'Activate',
      csvUsersHeaders: ['ID', 'Full Name', 'Email', 'Student ID', 'University', 'Role', 'Plan', 'Verified', 'Status', 'Date'],
      csvPaymentsHeaders: ['ID', 'Booking', 'Student', 'Tutor', 'Plan', 'Gross (AZN)', 'Fee (AZN)', 'Net (AZN)', 'Status', 'Method', 'Date'],
    },
  },
  ru: {
    meta: {
      title: 'StudyBuddy — Платформа для совместной учебы студентов Азербайджана',
      description:
        'Обучение студент-студенту, бронирование слотов по расписанию, группы подготовки к экзаменам и живой чат для вузов Азербайджана.',
      langName: 'Русский',
      langSwitchedToast: 'Язык: Русский',
    },
    common: {
      loading: 'Загрузка...',
      close: 'Закрыть',
      free: 'Бесплатно',
      hour: 'ч',
      hourShort: 'ч',
      month: 'мес',
      person: 'чел',
      all: 'Все',
      selectPlaceholder: 'Выберите...',
      verifiedStudent: 'Подтвержденный студент',
      verified: 'Подтвержден',
      online: 'Онлайн',
      campus: 'В кампусе',
      reset: 'Сбросить',
      save: 'Сохранить',
      cancel: 'Отменить',
      delete: 'Удалить',
      search: 'Поиск',
      reviews: 'отз.',
      sessions: 'сессий',
      yes: 'Да',
      no: 'Нет',
      active: 'Активен',
      pending: 'Ожидает',
      suspended: 'Заблокирован',
      confirmed: 'Подтверждено',
      completed: 'Завершено',
      cancelled: 'Отменено',
      paid: 'Оплачено',
      refunded: 'Возвращено',
      pilot: 'Пилот',
      standard: 'Стандарт',
      premium: 'Премиум',
      mutualSupport: 'Взаимопомощь',
      studentRole: 'Студент',
      tutorRole: 'Репетитор',
      adminRole: 'Админ',
      backHome: 'На главную',
    },
    header: {
      navAria: 'Основное меню',
      findBuddy: 'Найти напарника',
      groups: 'Группы',
      becomeBuddy: 'Стать репетитором',
      messages: 'Сообщения',
      admin: 'Админ',
      profile: 'Профиль',
      myLessons: 'Мои занятия',
      signIn: 'Войти',
      signInRegister: 'Вход / Регистрация',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    footer: {
      navAria: 'Нижнее меню',
      langAria: 'Выбор языка',
      tagline: '© 2026 StudyBuddy · Баку, Азербайджан · @studybuddy · +994 50 550 10 03',
      findBuddy: 'Найти напарника',
      groups: 'Экзаменационные группы',
      becomeBuddy: 'Стать репетитором',
      faq: 'FAQ',
      about: 'О нас',
      contact: 'Контакты',
      privacy: 'Конфиденциальность',
      terms: 'Условия',
    },
    toasts: {
      welcome: (name) => `Добро пожаловать, ${name}`,
      loggedOut: 'Вы вышли из аккаунта',
      booked: (day, time) => `Забронировано: ${day}, ${time}`,
      sessionConfirmed: 'Сессия подтверждена',
      sessionCompleted: 'Сессия завершена — можно оставить отзыв',
      sessionCancelled: 'Сессия отменена',
      reviewPublished: 'Ваш отзыв опубликован',
      groupMembershipUpdated: 'Участие в группе обновлено',
      groupCreated: 'Новая группа создана и сохранена',
      tutorPublished: 'Профиль репетитора опубликован',
      waitlistSuccess: 'Вы добавлены в список раннего доступа',
      waitlistError: 'Ошибка при регистрации. Попробуйте снова.',
      userUpdated: 'Пользователь обновлен',
      userDeleted: 'Пользователь удален',
      paymentUpdated: 'Статус оплаты обновлен',
      commissionSaved: 'Настройки комиссии сохранены',
      catalogSeeded: (count) => `В Firestore записано документов: ${count}`,
      catalogRefreshed: 'Данные обновлены из Firestore',
      profileSaved: 'Данные профиля сохранены',
      profileSaveError: 'Не удалось обновить профиль. Попробуйте снова.',
      demoRestored: 'Демо-данные временно восстановлены',
      demoCleared: 'Демо-данные скрыты — отображаются реальные данные',
      seedRemoved: (count) => `Из Firestore удалено демо-документов: ${count}`,
    },
    profile: {
      title: 'Мой профиль',
      subtitle: 'Управляйте личными данными, бронированиями и статусом аккаунта.',
      signInTitle: 'Войдите, чтобы открыть профиль',
      signInDesc: 'Войдите через Google, чтобы просматривать бронирования, группы и настройки профиля.',
      editTitle: 'Редактировать профиль',
      editSubtitle: 'Изменения сохраняются напрямую в вашем аккаунте.',
      fullNameLabel: 'Имя и фамилия',
      universityLabel: 'Университет',
      studentIdLabel: 'Студенческий ID (необязательно)',
      studentIdPlaceholder: 'Напр.: SB-2026-0412',
      roleLabel: 'Роль аккаунта',
      roleAdminLocked: 'Роль администратора нельзя изменить в целях безопасности.',
      saveChanges: 'Сохранить изменения',
      savedNote: 'Профиль обновлен.',
      errFullName: 'Введите имя и фамилию полностью (минимум 3 символа).',
      errUniversity: 'Пожалуйста, выберите университет.',
      errStudentId: 'Студенческий ID должен содержать минимум 4 символа.',
      accountSummary: 'Сводка аккаунта',
      emailLabel: 'Эл. почта',
      planLabel: 'Тариф',
      statusLabel: 'Статус',
      memberSinceLabel: 'Дата регистрации',
      totalSpentLabel: 'Потрачено',
      totalEarnedLabel: 'Заработано',
      statsBookings: 'Бронирования',
      statsCompleted: 'Завершено',
      statsGroups: 'Группы',
      statsSavedTutors: 'Сохраненные',
      recentBookingsTitle: 'Последние бронирования',
      recentBookingsEmpty: 'У вас пока нет бронирований.',
      viewAllBookings: 'Показать все',
      myGroupsTitle: 'Мои группы',
      myGroupsEmpty: 'Вы еще не присоединились ни к одной группе.',
      browseGroups: 'Смотреть группы',
      savedTutorsTitle: 'Сохраненные напарники',
      savedTutorsEmpty: 'Вы еще не сохранили ни одного профиля.',
      browseTutors: 'Найти напарника',
      openAdminPanel: 'Админ-панель',
    },
    errors: {
      title: 'Произошла ошибка',
      description: 'В приложении возник временный сбой. Обновите страницу и попробуйте снова.',
      reload: 'Обновить страницу',
      adminNoAccess: 'У этого аккаунта Google нет прав администратора.',
      popupClosed: 'Окно входа было закрыто.',
      popupBlocked:
        'Браузер заблокировал окно входа. Нажмите на значок всплывающих окон в адресной строке, разрешите их для этого сайта и повторите.',
      unauthorizedDomain: (hostname) =>
        `Этот домен (${hostname}) не добавлен в Firebase Authentication → Settings → Authorized domains.`,
      operationNotAllowed:
        'Вход через Google не включен в Firebase Console → Authentication → Sign-in method.',
      networkError: 'Ошибка сети. Проверьте подключение к интернету и попробуйте снова.',
      redirectFailed:
        'Браузер не сохранил сессию Google (ограничение сторонних cookie/storage). Разрешите всплывающие окна для сайта и войдите снова.',
      redirectSignInBtn: 'Войти без pop-up (перенаправление)',
      openNewTab: 'Открыть в новой вкладке',
      googleSignInError: 'Ошибка при входе через Google.',
    },
    auth: {
      modalTitleSignIn: 'Вход / Регистрация',
      modalTitleOnboarding: 'Заполните профиль студента',
      introPrefix: 'Войдите напрямую с университетским аккаунтом (',
      introSuffix: ') или аккаунтом Google. Данные надежно сохраняются в реальной базе.',
      googleBtn: 'Войти через Google',
      verificationNote:
        'Студенты всех вузов Азербайджана выбирают свой университет при первом входе; студенческий ID указывается по желанию.',
      accountLabel: 'Аккаунт входа:',
      fullNameLabel: 'Имя и фамилия *',
      fullNamePlaceholder: 'Напр.: Камран Алиев',
      universityLabel: 'Университет *',
      studentIdOptionalLabel: 'Студенческий ID (необязательно)',
      studentIdPlaceholder: 'Напр.: 2401552 или B23456789',
      goalLabel: 'Ваша цель',
      goalStudent: 'Хочу учиться',
      goalTutor: 'Хочу преподавать и зарабатывать',
      saveContinue: 'Сохранить и продолжить',
      errSuspended: 'Этот аккаунт временно заблокирован.',
      errFullName: 'Пожалуйста, введите имя и фамилию полностью.',
      errUniversity: 'Выберите ваш университет.',
      errStudentId: 'Неверный формат студенческого ID.',
      errSaveProfile: 'Не удалось сохранить профиль. Попробуйте снова.',
    },
    bookingsDrawer: {
      ariaLabel: 'Панель моих занятий',
      title: 'Мои занятия и расписание',
      emptyTitle: 'Пока нет забронированных занятий',
      emptyDesc: 'Выберите свободный слот в разделе «Найти напарника».',
      confirm: 'Подтвердить',
      markCompleted: 'Отметить завершенным',
      cancel: 'Отменить',
      writeReview: 'Оставить отзыв',
      planLabel: 'Тариф',
      logout: 'Выйти',
      signInRegister: 'Вход / Регистрация',
      hoursUnit: (h) => `${h} ч`,
      planFeeLabel: (plan, ratePct) =>
        plan === 'pilot'
          ? `Пилот (${ratePct}%)`
          : plan === 'premium'
            ? `Премиум (${ratePct}%)`
            : `Стандарт (${ratePct}%)`,
    },
    home: {
      heroImageAlt: 'Библиотека университета в Баку',
      heroEyebrow: 'Взаимообучение студентов в университетах Азербайджана',
      heroTitle: 'Не учите сложные предметы одни. Найдите напарника.',
      heroSubtitle:
        'Подберите студента своего вуза, который отлично сдал нужный предмет, всего за минуту. Живой чат, удобное расписание, доступные цены или взаимопомощь.',
      ctaFindBuddy: 'Найти напарника',
      ctaGroups: 'Группы к экзаменам',
      sampleProfile: 'Пример живого профиля',
      nextFreeSlot: 'Ближайший слот',
      sessionFee: 'Стоимость занятия',
      viewScheduleBook: 'Расписание и бронь',
      marqueePause: 'Пауза',
      marqueeResume: 'Старт',
      marqueePauseLabel: 'Приостановить список вузов',
      marqueeResumeLabel: 'Возобновить список вузов',
      metrics: [
        { value: '200K+', label: 'Студентов в Азербайджане' },
        { value: '6–10 AZN', label: 'Средний час индивидуального урока' },
        { value: '45+', label: 'Университетов Азербайджана' },
        { value: '4.9 ★', label: 'Рейтинг подтвержденных занятий' },
      ],
      howEyebrow: 'Как это работает',
      howTitle: 'Четыре шага. Никакой сложности.',
      steps: [
        {
          title: '01. Проверенный профиль',
          desc: 'Присоединяйтесь к реальному сообществу через университетскую почту (.edu.az, @khazar.org, @ufaz.az) и студенческий ID.',
        },
        {
          title: '02. Точный поиск по предмету',
          desc: 'Фильтры по вузу, предмету, бюджету и взаимопомощи помогут найти напарника за секунды.',
        },
        {
          title: '03. Бронь по расписанию',
          desc: 'Выбирайте свободное время в недельном календаре, отслеживайте статус и уточняйте детали в чате.',
        },
        {
          title: '04. Отзывы и доход',
          desc: 'Оставляйте проверенный отзыв после урока. Преподавайте любимые предметы и зарабатывайте.',
        },
      ],
      compareEyebrow: 'Почему StudyBuddy?',
      compareTitle: 'Разница видна с первого взгляда.',
      compareHeaders: ['Критерий', 'Репетитор', 'Видео / AI', 'StudyBuddy'],
      compareRows: [
        ['Цена', '15–30 AZN / ч', 'Бесплатно', '6–10 AZN или Бесплатно'],
        ['Живой разбор 1-на-1', 'Да', 'Нет', 'Да · 1-на-1 и группы'],
        ['Свой вуз и стиль экзаменов', 'Иногда', 'Нет', 'Да (студент, сдавший предмет)'],
        ['Расписание и чат', 'Сложно', 'Пассивно', 'Бронь слота и чат за 1 минуту'],
      ],
      pricingEyebrow: 'Бизнес-модель и комиссия',
      pricingTitle: 'Пилот, Стандарт и Премиум — прозрачные условия.',
      activeGlobalMode: 'Активный режим',
      commissionSuffix: 'комиссия',
      pilotBadge: 'Первый запуск',
      pilotDesc: (spots) => `Этап запуска без комиссии для первых ${spots} студентов.`,
      pilotFeatures: (ratePct) => [
        `${ratePct}% комиссия платформы на платных занятиях`,
        'Сессии взаимопомощи (0% комиссия)',
        'Недельное расписание и внутренний чат',
      ],
      pilotCta: 'Начать с Пилота',
      standardDesc: 'Постоянно бесплатный аккаунт для учебы и преподавания.',
      standardFeatures: (paidPct, mutualPct) => [
        'Полный поиск по вузу и предмету',
        `Комиссия ${mutualPct}% на сессиях взаимопомощи`,
        `Сервисный сбор ${paidPct}% на платных занятиях`,
        'Рейтинги, проверенные отзывы и чат',
      ],
      standardCta: 'Найти напарника',
      premiumBadge: 'Низкая комиссия',
      premiumDesc: 'Для активных студентов и постоянных репетиторов.',
      premiumFeatures: (paidPct) => [
        `Сниженная комиссия (${paidPct}%) на платных уроках`,
        'Приоритетное отображение в поиске',
        'Неограниченное создание групп подготовки',
        'Приоритетный чат и расписание',
      ],
      premiumCta: 'В список Премиум',
      waitlistTaken: (taken, total) => `${taken} / ${total} ранних мест занято`,
      waitlistTitle: 'Получите ранний доступ к пилоту.',
      waitlistDesc: (total) =>
        `Укажите свой вуз и предмет — мы сообщим первыми, когда появятся подходящие напарники. Первые ${total} студентов получают 0% комиссии и месяц Премиум бесплатно.`,
      waitlistDoneTitle: 'Вы в списке раннего доступа',
      waitlistDoneDesc: 'Ваши данные сохранены. Мы свяжемся с вами, как только появятся подходящие напарники.',
      waitlistAddAnother: 'Добавить еще заявку',
      wlNameLabel: 'Имя и фамилия *',
      wlNamePlaceholder: 'Напр.: Айсель Гасанова',
      wlUniLabel: 'Университет *',
      wlContactLabel: 'Email или WhatsApp *',
      wlContactPlaceholder: 'name@edu.az или +994 50...',
      wlGoalLabel: 'Ваша цель',
      wlGoalLearn: 'Хочу учиться',
      wlGoalTeach: 'Хочу преподавать и зарабатывать',
      wlGoalBoth: 'И то, и другое (Учиться + Учить)',
      wlSubjectLabel: 'По какому предмету нужен напарник?',
      wlSubjectPlaceholder: 'Напр.: Матанализ II, Python, Макроэкономика',
      wlSubmit: 'Встать в очередь',
      wlErrName: 'Введите имя и фамилию.',
      wlErrUni: 'Выберите университет.',
      wlErrContact: 'Введите email или номер WhatsApp.',
      defaultSubject: 'Общие предметы',
    },
    tutors: {
      eyebrow: 'Поиск напарника',
      title: 'Выберите напарника по учебе.',
      subtitle: 'Откройте профиль, чтобы выбрать свободный слот в календаре или написать напрямую.',
      savedCount: (n) => `Сохраненные (${n})`,
      reset: 'Сбросить',
      searchAria: 'Поиск по предмету, теме или имени',
      searchPlaceholder: 'Предмет, тема, имя... (⌘K)',
      uniAria: 'Выберите университет',
      allUnis: 'Все университеты',
      categoryAria: 'Категория предметов',
      allSubjects: 'Все предметы',
      sortAria: 'Сортировка',
      sortRating: 'Высокий рейтинг',
      sortPriceAsc: 'Сначала дешевле',
      sortExperience: 'Самые опытные',
      formatAria: 'Формат занятия',
      formatAll: 'Все',
      formatPaid: 'Платные (6–10 AZN)',
      formatFree: 'Взаимопомощь (Бесплатно)',
      matchingCount: (n) => `Найдено студентов: ${n}`,
      emptyTitle: 'Подходящие студенты не найдены',
      emptyDesc: 'Попробуйте изменить запрос или сбросить фильтры.',
      emptyReset: 'Сбросить фильтры',
      nextFreeSlot: (day, time) => `Ближайший слот: ${day}, ${time}`,
      checkSchedule: 'Смотреть недельное расписание',
      reviewCountShort: (n) => `(${n} отз.)`,
      lessonCountShort: (n) => `${n} ур.`,
      scheduleAndProfile: 'Расписание и профиль',
      messageAria: (name) => `Написать ${name}`,
      saveAria: (name, saved) => (saved ? `Убрать ${name} из сохраненных` : `Сохранить ${name}`),
      hourAbbrev: 'ч',
    },
    tutorProfile: {
      backToAll: 'Ко всем напарникам',
      saved: 'Сохранено',
      save: 'Сохранить',
      reviewsLabel: (n) => `${n} отзывов`,
      completedLessons: 'Проведено уроков',
      avgResponse: 'Средний ответ',
      aboutHeading: 'О себе',
      subjectsHeading: 'Преподаваемые предметы',
      studentReviews: (n) => `Отзывы студентов (${n})`,
      verifiedSessionsOnly: 'Только подтвержденные сессии',
      addReview: 'Оставить отзыв',
      reviewSuccess: 'Ваш отзыв опубликован, рейтинг профиля обновлен.',
      reviewUnlockedPrefix: (subject, day, time) =>
        `Занятие «${subject}» (${day}, ${time}) завершено — вы можете оставить отзыв.`,
      ratingAria: 'Оценка',
      ratingOptions: [
        { value: 5, label: '5.0 — Отлично' },
        { value: 4, label: '4.0 — Хорошо' },
        { value: 3, label: '3.0 — Средне' },
        { value: 2, label: '2.0 — Слабо' },
        { value: 1, label: '1.0 — Плохо' },
      ],
      reviewPlaceholder: 'Как прошло занятие?',
      publishReview: 'Опубликовать отзыв',
      reviewLockedHint: 'Отзыв открывается только после завершенного занятия с этим студентом в разделе «Мои занятия».',
      sessionFee: 'Стоимость занятия',
      writeMessage: 'Написать',
      pickSlotHeading: 'Выберите свободное время',
      slotsAria: 'Недельные слоты занятий',
      bookedSuffix: '· Занято',
      subjectLabel: 'Предмет',
      durationLabel: 'Длительность',
      hoursOption: (h) => `${h} ч`,
      formatLabel: 'Формат встречи',
      online: 'Онлайн',
      campus: 'В кампусе',
      noteLabel: 'Короткая заметка (необязательно)',
      notePlaceholder: 'С какой темы хотите начать?',
      feeLine: (h) => `Стоимость урока (${h} ч)`,
      platformFeeLabel: 'Сервисный сбор платформы',
      mutualStandardLabel: (pct) => `Стандарт · Взаимопомощь ${pct}%`,
      tutorNetLabel: 'Чистая выплата репетитору',
      bookingCreatedHint: 'Бронь создана (статус «Ожидает»). Управляйте статусом в разделе «Мои занятия».',
      reserveCta: (day, time) => `Забронировать · ${day}, ${time}`,
      chooseFreeSlot: 'Выберите слот',
    },
    groups: {
      eyebrow: 'Учимся вместе',
      title: 'Экзаменационные группы.',
      subtitle: 'Присоединяйтесь к активным группам подготовки или создайте свою.',
      createBtn: 'Создать группу',
      uniFilterAria: 'Фильтр по вузу',
      all: 'Все',
      activeCount: (n) => `Активных групп: ${n}`,
      emptyTitle: 'Для этого вуза пока нет групп',
      emptyDesc: 'Вы можете создать первую группу подготовки.',
      organizer: (name) => `Организатор: ${name}`,
      leaveGroup: 'Покинуть группу',
      full: 'Мест нет',
      joinGroup: 'Присоединиться',
      modalAria: 'Создать новую группу',
      modalTitle: 'Создать экзаменационную группу',
      titleLabel: 'Название группы *',
      titlePlaceholder: 'Напр.: Матанализ II — Подготовка к финалу',
      uniLabel: 'Университет',
      subjectLabel: 'Предмет *',
      subjectPlaceholder: 'Напр.: Python',
      timeLabel: 'Время встречи',
      timeDefault: 'Суббота, 14:00',
      locationLabel: 'Место / Ссылка',
      locationDefault: 'Онлайн (Zoom)',
      categoryLabel: 'Категория',
      capacityLabel: 'Макс. мест',
      priceLabel: 'Цена (AZN)',
      descLabel: 'Описание',
      descPlaceholder: 'Какие темы будете разбирать?',
      descDefault: 'Совместный разбор экзаменационных тем и решение задач.',
      publishBtn: 'Опубликовать группу',
      errRequired: 'Заполните название группы и предмет.',
    },
    becomeBuddy: {
      eyebrow: 'Для студентов-репетиторов',
      title: 'Делитесь знаниями. Зарабатывайте по своему графику.',
      subtitle:
        'Объясняйте предметы, которые вы сдали на отлично. Устанавливайте свою ставку и управляйте недельным расписанием.',
      calcTitle: 'Калькулятор месячного дохода',
      calcPeriod: 'Расчет на 4 недели',
      weeklyHoursLabel: 'Часов преподавания в неделю',
      hoursPerWeek: (h) => `${h} ч / неделю`,
      hourlyRateLabel: 'Ваша ставка за час',
      aznPerHour: (r) => `${r} AZN / ч`,
      commissionZero: 'Комиссия: 0 AZN',
      feePrefix: 'Сбор:',
      subIncluded: (price) => `Вкл. подписку ${price} AZN`,
      publishedTitle: 'Ваш профиль опубликован',
      publishedDesc: 'Вы уже отображаетесь в разделе «Найти напарника», студенты могут бронировать слоты.',
      viewTutorsBtn: 'Перейти к списку',
      formTitle: 'Создайте профиль и попадите в каталог',
      formDesc: 'Сразу после отправки ваш профиль станет активным.',
      nameLabel: 'Имя и фамилия *',
      namePlaceholder: 'Напр.: Орхан Велиев',
      uniLabel: 'Университет *',
      majorLabel: 'Специальность *',
      majorPlaceholder: 'Компьютерная инженерия',
      yearLabel: 'Курс',
      categoryLabel: 'Основная категория',
      formatLabel: 'Формат',
      formatPaid: 'Платное занятие',
      formatFree: 'Взаимопомощь (Бесплатно)',
      rateLabel: 'Ставка за час (AZN)',
      subjectsLabel: 'Предметы (через запятую) *',
      subjectsPlaceholder: 'Матанализ I, Python',
      slotsLabel: 'Свободные часы на неделе *',
      bioLabel: 'Коротко о себе *',
      bioPlaceholder: 'Расскажите, какие темы объясняете лучше всего...',
      submitBtn: 'Опубликовать профиль',
      errFields: 'Заполните все обязательные поля (имя, специальность, предметы и описание).',
      errSlots: 'Выберите хотя бы 1 свободный слот на неделе.',
      years: ['2-й курс', '3-й курс', '4-й курс', 'Магистратура'],
    },
    messages: {
      eyebrow: 'Внутренний чат',
      title: 'Сообщения',
      activeConversations: (n) => `Активные чаты (${n})`,
      emptyList: 'Пока нет сообщений. Нажмите «Написать» в профиле напарника.',
      startChatHint: 'Начните диалог',
      newMessages: (n) => `${n} новых`,
      viewSchedule: 'Расписание',
      quickReplies: [
        'Привет! Есть свободный слот на этой неделе?',
        'Подойдет онлайн-встреча в Zoom?',
        'Хочу подготовиться к темам мидтерма.',
      ],
      inputAria: 'Написать сообщение',
      inputPlaceholder: 'Введите сообщение...',
      send: 'Отправить',
      selectConversation: 'Выберите чат',
    },
    faq: {
      eyebrow: 'Центр поддержки',
      title: 'Часто задаваемые вопросы.',
      subtitle: 'Все о проверке аккаунтов, расписании, группах и комиссиях.',
      searchAria: 'Поиск по вопросам',
      searchPlaceholder: 'Поиск... (напр.: комиссия, студенческий ID, расписание)',
      categoryAria: 'Категория FAQ',
      empty: 'По вашему запросу ничего не найдено.',
      categories: {
        all: 'Все',
        general: 'Общие',
        pricing: 'Оплата и комиссия',
        safety: 'Безопасность',
      },
      items: [
        {
          id: 'f1',
          categoryKey: 'general',
          question: 'Чем StudyBuddy отличается от ChatGPT или видео на YouTube?',
          answer:
            'ИИ и видео дают общую теорию, но не знают требований конкретного преподавателя в вашем вузе. В StudyBuddy вы занимаетесь с реальным студентом, который недавно отлично сдал тот же предмет.',
        },
        {
          id: 'f2',
          categoryKey: 'general',
          question: 'Как работает взаимопомощь (Mutual Support)?',
          answer:
            'Некоторые студенты предлагают бесплатный обмен знаниями. На тарифе Стандарт комиссия на взаимопомощь составляет 5%, а на Пилот и Премиум — 0%.',
        },
        {
          id: 'f3',
          categoryKey: 'pricing',
          question: 'Какая комиссия действует на тарифах Пилот, Стандарт и Премиум?',
          answer:
            'На этапе Пилот для первых 200 студентов комиссия составляет 0%. На тарифе Стандарт (0 AZN/мес) комиссия на платные уроки — 10%, на взаимопомощь — 5%. Тариф Премиум (10 AZN/мес) снижает сбор на платные занятия до 5%, дает приоритет в поиске и безлимитные группы.',
        },
        {
          id: 'f4',
          categoryKey: 'safety',
          question: 'Что нужно для регистрации?',
          answer:
            'Студенты любого вуза Азербайджана могут войти через Google или университетскую почту (.edu.az, @ufaz.az, @khazar.org). При первом входе нужно выбрать университет; студенческий ID указывается по желанию.',
        },
        {
          id: 'f5',
          categoryKey: 'general',
          question: 'Как работает бронирование и отмена занятий?',
          answer:
            'Выберите свободный слот в профиле напарника. Статус меняется по цепочке «Ожидает» → «Подтверждено» → «Завершено», после чего открывается форма отзыва.',
        },
        {
          id: 'f6',
          categoryKey: 'safety',
          question: 'Как соблюдается академическая честность?',
          answer:
            'StudyBuddy предназначен только для разбора тем, решения задач и подготовки к экзаменам. Списывание и сдача экзаменов за других строго запрещены.',
        },
      ],
    },
    info: {
      about: {
        eyebrow: 'О StudyBuddy',
        title: 'Создано студентами Азербайджана для студентов Азербайджана.',
        missionTitle: 'Наша миссия',
        missionBody:
          'StudyBuddy объединяет проверенных студентов университетов Азербайджана, чтобы никто не учился в одиночку. Вместо дорогих репетиторов студенты занимаются с однокурсниками и старшекурсниками за 6–10 AZN/ч или в формате взаимопомощи.',
        unisTitle: 'Охваченные университеты',
        unisBody:
          'На платформе объединяются студенты более 45 государственных и частных вузов Азербайджана, включая БГУ, ADA, UNEC, АГУНП, Хазар, БВШН, АзТУ, UFAZ, АМУ, БИУ, АзАСУ, Карабахский университет, СГУ, ГГУ, НГУ, ЛГУ и МГУ.',
        trustTitle: 'Доверие и академическая честность',
        trustBody:
          'Участники подтверждаются через университетскую почту (.edu.az, @khazar.org, @ufaz.az) и студенческий ID. Платформа создана только для живых объяснений и подготовки — списывание запрещено.',
        ctaFind: 'Найти напарника',
        ctaContact: 'Контакты',
      },
      contact: {
        eyebrow: 'Контакты и поддержка',
        title: 'Свяжитесь с нашей командой в Баку.',
        phoneLabel: 'Телефон / WhatsApp',
        instagramLabel: 'Instagram',
        addressLabel: 'Адрес',
        addressValue: 'Баку, Азербайджан',
        hoursLabel: 'Часы работы',
        hoursValue: 'Понедельник – Суббота, 09:00 – 21:00',
      },
      privacy: {
        title: 'Политика конфиденциальности',
        p1: 'StudyBuddy использует данные студентов только для подтверждения аккаунта, подбора напарников, бронирований и чата.',
        p2: 'Вход и данные платформы защищены Firebase Authentication и правилами безопасности Firestore и не передаются третьим лицам.',
      },
      terms: {
        title: 'Условия использования',
        p1: 'Платформа предназначена для живых консультаций, взаимопомощи и групп подготовки к экзаменам. Сдача экзаменов за других и плагиат запрещены.',
        p2: 'Комиссии тарифов Пилот (0%), Стандарт (платные 10%, взаимопомощь 5%) и Премиум (10 AZN/мес, платные 5%) прозрачно отображаются до бронирования.',
      },
    },
    adminGate: {
      backHome: 'На главную',
      title: 'Вход в панель администратора',
      subtitle: 'Этот раздел доступен только авторизованному администратору StudyBuddy.',
      wrongAccountPrefix: 'Сейчас вы вошли как',
      wrongAccountSuffix: '. У этого аккаунта нет прав администратора.',
      logoutCurrent: 'Выйти из текущего аккаунта',
      signInBtn: 'Войти с Google аккаунтом администратора',
      noPermission: 'У этого аккаунта нет прав администратора.',
    },
    admin: {
      panelEyebrow: 'Панель управления',
      panelTitle: 'StudyBuddy Admin',
      tabs: {
        overview: 'Обзор',
        users: (n) => `Пользователи (${n})`,
        bookings: (n) => `Брони (${n})`,
        payments: (n) => `Платежи (${n})`,
        groups: 'Группы и Waitlist',
        reviews: (n) => `Отзывы (${n})`,
        settings: 'Комиссия и тарифы',
      },
      usersCsv: 'Пользователи CSV',
      paymentsCsv: 'Платежи CSV',
      seedCatalog: 'Записать демо-каталог в базу',
      removeSeedCatalog: 'Удалить демо-каталог из базы',
      showDemoData: 'Восстановить демо-данные',
      hideDemoData: 'Вернуться к реальным данным',
      demoBannerText: 'Активен демо-просмотр: показаны временные тестовые пользователи. Посетители видят только реальные данные из базы.',
      refreshLocal: 'Обновить реальные данные',
      logout: 'Выход админа',
      overviewTitle: 'Обзор',
      overviewSubtitle: 'Живая статистика пользователей, оборота, комиссии и распределения по вузам.',
      activeMode: 'Активный режим комиссии:',
      kpiTotalUsers: 'Всего пользователей',
      kpiVerifiedCount: (n) => `${n} подтвержденных студентов`,
      kpiGmv: 'Общий оборот (GMV)',
      kpiPaidSessions: (n) => `${n} оплаченных сессий`,
      kpiPlatformRevenue: 'Доход платформы',
      kpiRevenueSplit: (fee, sub) => `${fee} комиссия · ${sub} подписки`,
      kpiBookings: 'Бронирования',
      kpiBookingsSplit: (p, c) => `${p} ожидают · ${c} завершено`,
      chartByUni: 'Оборот по университетам (AZN)',
      chartRevenueLabel: 'Оборот',
      chartByPlan: 'Пользователи по тарифам',
      peopleCount: (n) => `${n} чел.`,
      kpiTutorPayouts: 'Выплаты репетиторам',
      kpiActiveGroups: 'Активные группы',
      kpiWaitlist: 'Лист ожидания',
      usersTitle: 'Управление пользователями',
      usersSearchPlaceholder: 'Имя, email, ID...',
      statusFilterAria: 'Фильтр статуса',
      allStatuses: 'Все статусы',
      pendingApproval: 'Ожидают проверки',
      colUser: 'Пользователь',
      colUniId: 'Университет / ID',
      colRole: 'Роль',
      colPlan: 'Тариф',
      colStatus: 'Статус',
      colAction: 'Действие',
      revokeVerify: 'Снять',
      verify: 'Подтвердить',
      unblock: 'Разблокировать',
      suspend: 'Заблокировать',
      bookingsTitle: 'Бронирования и расписание',
      colSubjectTime: 'Предмет / Время',
      colStudentTutor: 'Студент → Репетитор',
      colAmount: 'Сумма',
      colManage: 'Управление',
      paymentsTitle: 'Платежи и комиссия',
      exportCsv: 'Экспорт CSV',
      colIdDate: 'ID / Дата',
      colGross: 'Итого',
      colCommission: 'Комиссия',
      colNet: 'Чистыми',
      groupsTitle: (n) => `Экзаменационные группы (${n})`,
      membersCount: (joined, cap) => `${joined}/${cap} участн.`,
      waitlistTitle: (n) => `Лист ожидания (${n})`,
      colName: 'Имя',
      colUni: 'Университет',
      colContact: 'Контакт',
      colSubjectPlan: 'Предмет / Тариф',
      reviewsTitle: 'Модерация отзывов',
      settingsTitle: 'Настройки комиссии и тарифов',
      settingsSubtitle: 'Изменения сразу применяются на главной, в калькуляторе и при бронировании.',
      globalModeLabel: 'Активный глобальный режим',
      modePilotDesc: 'Первый запуск',
      modeStandardDesc: 'Основной рынок',
      modePremiumDesc: 'Со скидкой',
      stdFeeLabel: 'Комиссия Стандарт (%)',
      stdMutualFeeLabel: 'Взаимопомощь Стандарт (%)',
      prmFeeLabel: 'Комиссия Премиум (%)',
      prmPriceLabel: 'Цена Премиум в месяц (AZN)',
      pilotSpotsLabel: 'Занятые места пилота',
      pilotCampaignActive: 'Кампания Пилот 0% активна',
      pilotCampaignPaused: 'Кампания Пилот 0% приостановлена',
      pauseBtn: 'Приостановить',
      activateBtn: 'Активировать',
      csvUsersHeaders: ['ID', 'Имя Фамилия', 'Email', 'Студенческий ID', 'Университет', 'Роль', 'Тариф', 'Подтвержден', 'Статус', 'Дата'],
      csvPaymentsHeaders: ['ID', 'Бронь', 'Студент', 'Репетитор', 'Тариф', 'Итого (AZN)', 'Комиссия (AZN)', 'Чистыми (AZN)', 'Статус', 'Способ', 'Дата'],
    },
  },
};

const DAY_FULL_MAP: Record<string, Record<Language, string>> = {
  'Bazar ertəsi': { az: 'Bazar ertəsi', en: 'Monday', ru: 'Понедельник' },
  'Çərşənbə axşamı': { az: 'Çərşənbə axşamı', en: 'Tuesday', ru: 'Вторник' },
  'Çərşənbə': { az: 'Çərşənbə', en: 'Wednesday', ru: 'Среда' },
  'Cümə axşamı': { az: 'Cümə axşamı', en: 'Thursday', ru: 'Четверг' },
  'Cümə': { az: 'Cümə', en: 'Friday', ru: 'Пятница' },
  'Şənbə': { az: 'Şənbə', en: 'Saturday', ru: 'Суббота' },
  'Bazar': { az: 'Bazar', en: 'Sunday', ru: 'Воскресенье' },
};

const DAY_SHORT_MAP: Record<string, Record<Language, string>> = {
  'B.e': { az: 'B.e', en: 'Mon', ru: 'Пн' },
  'Ç.a': { az: 'Ç.a', en: 'Tue', ru: 'Вт' },
  'Ç.': { az: 'Ç.', en: 'Wed', ru: 'Ср' },
  'C.a': { az: 'C.a', en: 'Thu', ru: 'Чт' },
  'C.': { az: 'C.', en: 'Fri', ru: 'Пт' },
  'Ş.': { az: 'Ş.', en: 'Sat', ru: 'Сб' },
  'B.': { az: 'B.', en: 'Sun', ru: 'Вс' },
};

const CATEGORY_MAP: Record<string, Record<Language, string>> = {
  'Calculus & Ali Riyaziyyat': {
    az: 'Calculus & Ali Riyaziyyat',
    en: 'Calculus & Higher Math',
    ru: 'Матанализ и высшая математика',
  },
  'Proqramlaşdırma (Python, C++, Web)': {
    az: 'Proqramlaşdırma (Python, C++, Web)',
    en: 'Programming (Python, C++, Web)',
    ru: 'Программирование (Python, C++, Web)',
  },
  'İqtisadiyyat & Maliyyə': {
    az: 'İqtisadiyyat & Maliyyə',
    en: 'Economics & Finance',
    ru: 'Экономика и финансы',
  },
  'Fizika & Mühəndislik': {
    az: 'Fizika & Mühəndislik',
    en: 'Physics & Engineering',
    ru: 'Физика и инженерия',
  },
  'Xətti Cəbr & Statistika': {
    az: 'Xətti Cəbr & Statistika',
    en: 'Linear Algebra & Statistics',
    ru: 'Линейная алгебра и статистика',
  },
  'İngilis dili & Akademik Yazı': {
    az: 'İngilis dili & Akademik Yazı',
    en: 'English & Academic Writing',
    ru: 'Английский и академическое письмо',
  },
  'Kibertəhlükəsizlik & Şəbəkə': {
    az: 'Kibertəhlükəsizlik & Şəbəkə',
    en: 'Cybersecurity & Networking',
    ru: 'Кибербезопасность и сети',
  },
  'Data Elmi & Süni İntellekt': {
    az: 'Data Elmi & Süni İntellekt',
    en: 'Data Science & AI',
    ru: 'Наука о данных и ИИ',
  },
  'Verilənlər Bazası & SQL': {
    az: 'Verilənlər Bazası & SQL',
    en: 'Databases & SQL',
    ru: 'Базы данных и SQL',
  },
  'Kompüter Mühəndisliyi & Elektronika': {
    az: 'Kompüter Mühəndisliyi & Elektronika',
    en: 'Computer Engineering & Electronics',
    ru: 'Компьютерная инженерия и электроника',
  },
  'Neft-Qaz & Kimya Mühəndisliyi': {
    az: 'Neft-Qaz & Kimya Mühəndisliyi',
    en: 'Petroleum & Chemical Engineering',
    ru: 'Нефтегазовая и химическая инженерия',
  },
  'Tibb, Anatomiya & Fiziologiya': {
    az: 'Tibb, Anatomiya & Fiziologiya',
    en: 'Medicine, Anatomy & Physiology',
    ru: 'Медицина, анатомия и физиология',
  },
  'Əczaçılıq & Biologiya': {
    az: 'Əczaçılıq & Biologiya',
    en: 'Pharmacy & Biology',
    ru: 'Фармация и биология',
  },
  'Kimya & Biokimya': {
    az: 'Kimya & Biokimya',
    en: 'Chemistry & Biochemistry',
    ru: 'Химия и биохимия',
  },
  'Hüquqşünaslıq': {
    az: 'Hüquqşünaslıq',
    en: 'Law & Legal Studies',
    ru: 'Юриспруденция и право',
  },
  'Biznes, Menecment & Marketinq': {
    az: 'Biznes, Menecment & Marketinq',
    en: 'Business, Management & Marketing',
    ru: 'Бизнес, менеджмент и маркетинг',
  },
  'Mühasibat & Audit': {
    az: 'Mühasibat & Audit',
    en: 'Accounting & Audit',
    ru: 'Бухучет и аудит',
  },
  'Beynəlxalq Münasibətlər & Siyasət': {
    az: 'Beynəlxalq Münasibətlər & Siyasət',
    en: 'International Relations & Politics',
    ru: 'Международные отношения и политика',
  },
  'Memarlıq, İnşaat & Dizayn': {
    az: 'Memarlıq, İnşaat & Dizayn',
    en: 'Architecture, Civil Eng. & Design',
    ru: 'Архитектура, строительство и дизайн',
  },
  'Psixologiya & Sosiologiya': {
    az: 'Psixologiya & Sosiologiya',
    en: 'Psychology & Sociology',
    ru: 'Психология и социология',
  },
  'Tarix & Fəlsəfə': {
    az: 'Tarix & Fəlsəfə',
    en: 'History & Philosophy',
    ru: 'История и философия',
  },
  'Coğrafiya & Ekologiya': {
    az: 'Coğrafiya & Ekologiya',
    en: 'Geography & Ecology',
    ru: 'География и экология',
  },
  'Pedaqogika & Metodika': {
    az: 'Pedaqogika & Metodika',
    en: 'Pedagogy & Teaching Methods',
    ru: 'Педагогика и методика',
  },
  'Azərbaycan dili & Ədəbiyyat': {
    az: 'Azərbaycan dili & Ədəbiyyat',
    en: 'Azerbaijani Language & Literature',
    ru: 'Азербайджанский язык и литература',
  },
  'Xarici dillər (Alman, Fransız, Rus, Türk)': {
    az: 'Xarici dillər (Alman, Fransız, Rus, Türk)',
    en: 'Foreign Languages (DE, FR, RU, TR)',
    ru: 'Иностранные языки (нем., фр., рус., тур.)',
  },
  'Jurnalistika, Media & PR': {
    az: 'Jurnalistika, Media & PR',
    en: 'Journalism, Media & PR',
    ru: 'Журналистика, медиа и PR',
  },
  'Turizm & Qonaqpərvərlik': {
    az: 'Turizm & Qonaqpərvərlik',
    en: 'Tourism & Hospitality',
    ru: 'Туризм и гостеприимство',
  },
  'Logistika, Nəqliyyat & Aqrar': {
    az: 'Logistika, Nəqliyyat & Aqrar',
    en: 'Logistics, Transport & Agriculture',
    ru: 'Логистика, транспорт и агронауки',
  },
};

const YEAR_MAP: Record<string, Record<Language, string>> = {
  '1-ci kurs': { az: '1-ci kurs', en: '1st year', ru: '1-й курс' },
  '2-ci kurs': { az: '2-ci kurs', en: '2nd year', ru: '2-й курс' },
  '3-cü kurs': { az: '3-cü kurs', en: '3rd year', ru: '3-й курс' },
  '4-cü kurs': { az: '4-cü kurs', en: '4th year', ru: '4-й курс' },
  'Magistratura': { az: 'Magistratura', en: 'Master’s', ru: 'Магистратура' },
};

export function translateDayFull(dayFull: string, lang: Language): string {
  return DAY_FULL_MAP[dayFull]?.[lang] ?? dayFull;
}

export function translateDayShort(day: string, lang: Language): string {
  return DAY_SHORT_MAP[day]?.[lang] ?? day;
}

export function translateCategory(category: string, lang: Language): string {
  return CATEGORY_MAP[category]?.[lang] ?? category;
}

export function translateYear(year: string, lang: Language): string {
  return YEAR_MAP[year]?.[lang] ?? year;
}
