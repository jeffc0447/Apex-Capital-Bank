import React, {createContext, useContext, useEffect, useState} from 'react';
import type {
  AccountStatus,
  AdminBalanceAdjustOptions,
  BankUser,
  CreditCardRecord,
  EmailSettings,
  ExchangeOrder,
  ExchangeRatePair,
  LoanApplication,
  PendingTransferRequest,
  RegistrationPayload,
  SiteSettings,
  SupportTicket,
  TransactionEditPayload,
  TransactionRecord,
  TransactionStatus,
  TransactionType,
  TransferCodeConfig,
} from '../types/banking';

export const ASSET_PATHS = {
  heroArchitecture: '/src/assets/images/hero_banking_architecture_1796420282167.jpg',
  heroTreasury: '/src/assets/images/hero_global_treasury_1796420283155.jpg',
  wealthSuite: '/src/assets/images/banking_wealth_suite_1796420282505.jpg',
  defaultAvatar: '/src/assets/images/avatar_client_profile_1796420283073.jpg',
};

const STORE_KEY = 'apex_capital_bank_store_v1';
const SESSION_KEY = 'apex_user_session';

interface BankingStoreState {
  users: BankUser[];
  siteSettings: SiteSettings;
  emailSettings: EmailSettings;
  exchangeRates: ExchangeRatePair[];
}

const DEFAULT_EXCHANGE_RATES: ExchangeRatePair[] = [
  {pair: 'USD/EUR', from: 'USD', to: 'EUR', rate: 0.92, updatedAt: '2026-12-05'},
  {pair: 'USD/GBP', from: 'USD', to: 'GBP', rate: 0.79, updatedAt: '2026-12-05'},
  {pair: 'USD/SAR', from: 'USD', to: 'SAR', rate: 3.75, updatedAt: '2026-12-05'},
  {pair: 'USD/AED', from: 'USD', to: 'AED', rate: 3.6725, updatedAt: '2026-12-05'},
  {pair: 'USD/USDC', from: 'USD', to: 'USDC', rate: 1.0, updatedAt: '2026-12-05'},
  {pair: 'USD/BTC', from: 'USD', to: 'BTC', rate: 0.0000105, updatedAt: '2026-12-05'},
  {pair: 'USD/ETH', from: 'USD', to: 'ETH', rate: 0.000285, updatedAt: '2026-12-05'},
];

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: 'Apex Capital Bank',
  logoUrl: null,
  faviconUrl: null,
  supportEmail: 'concierge@apexcapital.bank',
  supportPhone: '+1 (800) 555-0194',
  bankAddress: 'Apex Capital Bank Tower, 280 Park Avenue, 24th Floor, New York, NY 10017, United States',
  nyBranchName: 'New York Branch (Headquarters)',
  nyBranchEmail: 'newyork@apexcapital.bank',
  nyBranchPhone: '+1 (212) 555-0180',
  saBranchName: 'Saudi Arabia Branch (Riyadh)',
  saBranchAddress:
    'King Abdullah Financial District (KAFD), Al Aqeeq, Building 3.04, 14th Floor, Riyadh 13519, Kingdom of Saudi Arabia',
  saBranchEmail: 'riyadh@apexcapital.bank',
  saBranchPhone: '+966 11 555 0142',
  treasuryEmail: 'treasury@apexcapital.bank',
  complianceEmail: 'compliance@apexcapital.bank',
  advisoryHours: 'Advisory Desk: Mon–Fri 8:00 AM – 8:00 PM · Wire & Fraud Desk: 24/7',
  swiftCode: 'APCBUS33XXX',
  defaultRoutingNumber: '900681101',
};

const DEFAULT_EMAIL_SETTINGS: EmailSettings = {
  smtpHost: 'smtp.apexcapital.bank',
  smtpPort: '587',
  smtpEncryption: 'TLS',
  senderName: 'Apex Capital Bank Desk',
  senderEmail: 'notifications@apexcapital.bank',
  smtpUsername: 'apex_mailer_prod',
  smtpPassword: '••••••••••••',
  welcomeSubject: 'Welcome to {{siteName}} — Account {{accountNumber}} Ready',
  welcomeBody:
    'Dear {{fullName}},\n\nYour {{accountType}} account has been established.\nAccount Number: {{accountNumber}}\nRouting Number: {{routingNumber}}\nStarting Balance: $0.00\n\nOur compliance desk will complete your identity review shortly.',
  alertSubject: 'Transaction Alert: {{direction}} of {{amount}}',
  alertBody:
    'Dear {{fullName}},\n\nA {{type}} of {{amount}} has posted to account {{accountNumber}}.\nUpdated Available Balance: {{balance}}.\n\nIf you did not authorize this activity, contact concierge@apexcapital.bank immediately.',
};

const INITIAL_USERS: BankUser[] = [
  {
    id: 'usr-jane-smith',
    fullName: 'Jane Smith',
    username: 'janesmith',
    email: 'jane.smith@meridianholdings.com',
    phone: '+1 (212) 555-0148',
    password: 'JanePass2026!',
    pin: '1234',
    address: '420 Lexington Avenue, Suite 1400',
    city: 'New York',
    state: 'NY',
    zipcode: '10170',
    country: 'United States',
    nextOfKin: {
      name: 'Marcus Smith',
      address: '885 Park Avenue',
      city: 'New York',
      state: 'NY',
      zipcode: '10075',
      country: 'United States',
    },
    accountType: 'Checking',
    idDocumentName: 'US_Passport_JSmith.pdf',
    avatarUrl: ASSET_PATHS.defaultAvatar,
    accountNumber: '900681101204',
    routingNumber: '900681101',
    balance: 4500.0,
    status: 'Active',
    createdAt: '2026-10-14',
    transferCodes: {
      codesEnabled: true,
      demandTaxCode: true,
      demandImfCode: true,
      demandInsuranceCode: true,
      taxCode: 'TAX-8840',
      imfCode: 'IMF-9921',
      insuranceCode: 'INS-1044',
      securityMessage:
        'Contact support@apexcapital.bank or your branch advisor to verify your active clearance authorization codes.',
    },
    transactions: [
      {
        id: 'tx-1001',
        reference: 'ACB-948201',
        date: '2026-12-01',
        type: 'Wire Deposit',
        recipientOrSource: 'Treasury Initial Wire Settlement · Apex Capital Bank · United States',
        creditorOrDebitName: 'Treasury Initial Wire Settlement',
        creditorBank: 'Apex Capital Bank',
        originCountry: 'United States',
        direction: 'credit',
        amount: 5000.0,
        status: 'Settled',
        memo: 'Initial institutional deposit',
      },
      {
        id: 'tx-1002',
        reference: 'ACB-948315',
        date: '2026-12-03',
        type: 'Local Transfer',
        recipientOrSource: 'Northstar Legal Counsel LLP · First Republic Clearing · United States',
        creditorOrDebitName: 'Northstar Legal Counsel LLP',
        creditorBank: 'First Republic Clearing',
        originCountry: 'United States',
        direction: 'debit',
        amount: 500.0,
        status: 'Settled',
        memo: 'Retainer disbursement',
      },
      {
        id: 'tx-1003',
        reference: 'CHK-2091',
        date: '2026-12-04',
        type: 'Check Deposit',
        recipientOrSource: 'JPMorgan Chase · #2091',
        creditorOrDebitName: 'JPMorgan Chase · #2091',
        creditorBank: 'JPMorgan Chase',
        originCountry: 'United States',
        direction: 'credit',
        amount: 1250.0,
        status: 'Pending Clearing',
        memo: 'Front: chase_2091_front.jpg | Back: chase_2091_back.jpg',
      },
      {
        id: 'tx-1004',
        reference: 'CRP-882014',
        date: '2026-12-04',
        type: 'Crypto Pay',
        recipientOrSource: 'USDC (Ethereum ERC-20) · 0x71C7...8976F',
        creditorOrDebitName: 'USDC Treasury Vendor',
        creditorBank: 'Ethereum (ERC-20)',
        originCountry: 'United States',
        direction: 'debit',
        amount: 350.0,
        status: 'Settled',
        memo: 'Treasury vendor settlement',
      },
    ],
    loans: [
      {
        id: 'ln-501',
        loanType: 'Business Expansion',
        amount: 25000,
        termMonths: 36,
        annualIncome: 185000,
        purpose: 'Commercial office expansion in Midtown Manhattan',
        status: 'Under Review',
        submittedAt: '2026-12-02',
      },
    ],
    creditCards: [
      {
        id: 'crd-701',
        cardNumberMasked: '4532 •••• •••• 8841',
        cardHolderName: 'JANE SMITH',
        cardType: 'Physical',
        tier: 'Apex Black',
        expiry: '11/29',
        cvv: '842',
        creditLimit: 25000,
        spent: 3420,
        status: 'Active',
        requestedAt: '2026-11-12',
      },
    ],
    exchanges: [
      {
        id: 'ex-301',
        fromCurrency: 'USD',
        toCurrency: 'SAR',
        fromAmount: 1000,
        rate: 3.75,
        toAmount: 3750,
        status: 'Settled',
        createdAt: '2026-12-03',
      },
    ],
    tickets: [
      {
        id: 'tkt-401',
        subject: 'International Wire Daily Limit Inquiry',
        category: 'Wire Transfers',
        priority: 'Normal',
        message: 'Confirming whether SWIFT transfers above $10,000 require additional pre-clearance.',
        status: 'Resolved',
        createdAt: '2026-11-28',
        adminReply: 'Your account is approved for up to $50,000 daily international settlement once standard transfer codes are verified.',
      },
    ],
  },
  {
    id: 'usr-john-doe',
    fullName: 'John Doe',
    username: 'johndoe',
    email: 'john.doe@harborventures.io',
    phone: '+1 (415) 555-0192',
    password: 'JohnPass2026!',
    pin: '5678',
    address: '101 California Street',
    city: 'San Francisco',
    state: 'CA',
    zipcode: '94111',
    country: 'United States',
    nextOfKin: {
      name: 'Elena Doe',
      address: '101 California Street',
      city: 'San Francisco',
      state: 'CA',
      zipcode: '94111',
      country: 'United States',
    },
    accountType: 'Savings',
    idDocumentName: 'CA_Drivers_License_JDoe.png',
    avatarUrl: '',
    accountNumber: '900681101849',
    routingNumber: '900681101',
    balance: 0.0,
    status: 'Pending Approval',
    createdAt: '2026-12-04',
    transferCodes: {
      codesEnabled: false,
      demandTaxCode: true,
      demandImfCode: true,
      demandInsuranceCode: true,
      taxCode: 'TAX-8840',
      imfCode: 'IMF-9921',
      insuranceCode: 'INS-1044',
      securityMessage: '',
    },
    transactions: [],
    loans: [],
    creditCards: [
      {
        id: 'crd-702',
        cardNumberMasked: '4532 •••• •••• 1049',
        cardHolderName: 'JOHN DOE',
        cardType: 'Virtual',
        tier: 'Apex Platinum',
        expiry: '12/29',
        cvv: '319',
        creditLimit: 5000,
        spent: 0,
        status: 'Pending Approval',
        requestedAt: '2026-12-04',
      },
    ],
    exchanges: [],
    tickets: [],
  },
];

function normalizeUsers(users: BankUser[]): BankUser[] {
  return users.map((u) => ({
    ...u,
    password: u.password ?? '',
    transferCodes: {
      ...u.transferCodes,
      securityMessage: u.transferCodes?.securityMessage ?? '',
    },
    transactions: Array.isArray(u.transactions)
      ? u.transactions.map((t) => ({
          ...t,
          creditorOrDebitName: t.creditorOrDebitName ?? t.recipientOrSource,
          creditorBank: t.creditorBank ?? '',
          originCountry: t.originCountry ?? '',
        }))
      : [],
    loans: Array.isArray(u.loans) ? u.loans : [],
    creditCards: Array.isArray(u.creditCards) ? u.creditCards : [],
    exchanges: Array.isArray(u.exchanges) ? u.exchanges : [],
    tickets: Array.isArray(u.tickets) ? u.tickets : [],
  }));
}

function loadInitialStore(): BankingStoreState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<BankingStoreState>;
      if (parsed && Array.isArray(parsed.users) && parsed.siteSettings && parsed.emailSettings) {
        return {
          users: normalizeUsers(parsed.users),
          siteSettings: {...DEFAULT_SITE_SETTINGS, ...parsed.siteSettings},
          emailSettings: {...DEFAULT_EMAIL_SETTINGS, ...parsed.emailSettings},
          exchangeRates:
            Array.isArray(parsed.exchangeRates) && parsed.exchangeRates.length > 0
              ? parsed.exchangeRates
              : DEFAULT_EXCHANGE_RATES,
        };
      }
    }
  } catch {
    // Fallback to initial seed
  }
  return {
    users: INITIAL_USERS,
    siteSettings: DEFAULT_SITE_SETTINGS,
    emailSettings: DEFAULT_EMAIL_SETTINGS,
    exchangeRates: DEFAULT_EXCHANGE_RATES,
  };
}

function loadSessionUserId(): string | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return typeof parsed?.id === 'string' ? parsed.id : null;
  } catch {
    return null;
  }
}

interface BankingContextValue {
  users: BankUser[];
  activeUser: BankUser | null;
  siteSettings: SiteSettings;
  emailSettings: EmailSettings;
  exchangeRates: ExchangeRatePair[];
  registerAccount: (payload: RegistrationPayload) => BankUser;
  loginUser: (identifier: string, credential: string) => {ok: boolean; error?: string; user?: BankUser};
  loginDemoUser: (userId: string) => void;
  logoutUser: () => void;
  executeTransfer: (req: PendingTransferRequest) => TransactionRecord;
  submitCheckDeposit: (checkNumber: string, bankName: string, amount: number, frontFile: string, backFile: string) => void;
  submitLoanApplication: (loan: Omit<LoanApplication, 'id' | 'status' | 'submittedAt'>) => void;
  submitCreditCardRequest: (cardType: 'Virtual' | 'Physical', tier: 'Apex Platinum' | 'Apex Black', requestedLimit: number) => void;
  toggleUserCardFreeze: (cardId: string) => void;
  submitExchangeOrder: (toCurrency: string, usdAmount: number) => {ok: boolean; error?: string};
  submitSupportTicket: (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => void;
  updateUserProfile: (userId: string, updates: Partial<Pick<BankUser, 'phone' | 'address' | 'city' | 'state' | 'zipcode' | 'country' | 'password' | 'pin' | 'avatarUrl' | 'nextOfKin'>>) => void;
  adminAdjustBalance: (
    userId: string,
    direction: 'credit' | 'debit',
    amount: number,
    memo: string,
    options?: AdminBalanceAdjustOptions,
  ) => {ok: boolean; error?: string};
  adminPostDeposit: (
    userId: string,
    amount: number,
    method: TransactionType,
    source: string,
    memo: string,
    options?: {creditorName?: string; originCountry?: string; date?: string},
  ) => {ok: boolean; error?: string};
  adminUpdateTransaction: (userId: string, txId: string, status: TransactionStatus, memo?: string) => void;
  adminEditTransaction: (userId: string, txId: string, updates: TransactionEditPayload) => {ok: boolean; error?: string};
  adminUpdateLoanStatus: (userId: string, loanId: string, status: LoanApplication['status']) => void;
  adminUpdateCreditCard: (userId: string, cardId: string, updates: Partial<CreditCardRecord>) => void;
  adminIssueCreditCard: (userId: string, cardType: 'Virtual' | 'Physical', tier: 'Apex Platinum' | 'Apex Black', creditLimit: number) => void;
  adminUpdateExchangeOrder: (userId: string, exchangeId: string, status: ExchangeOrder['status']) => void;
  adminUpdateExchangeRates: (rates: ExchangeRatePair[]) => void;
  adminUpdateStatus: (userId: string, status: AccountStatus) => void;
  adminUpdateTransferCodes: (userId: string, config: TransferCodeConfig) => void;
  adminUpdateUserAvatar: (userId: string, avatarUrl: string) => void;
  adminUpdateFullUser: (userId: string, updates: Partial<BankUser>) => void;
  adminDeleteUser: (userId: string) => void;
  adminDeleteUserTransaction: (userId: string, txId: string) => void;
  adminDeleteUserLoan: (userId: string, loanId: string) => void;
  adminDeleteUserCard: (userId: string, cardId: string) => void;
  adminReplyTicket: (userId: string, ticketId: string, reply: string, resolve: boolean) => void;
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;
  updateEmailSettings: (settings: Partial<EmailSettings>) => void;
}

const BankingContext = createContext<BankingContextValue | null>(null);

export const BankingProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [store, setStore] = useState<BankingStoreState>(() => loadInitialStore());
  const [sessionUserId, setSessionUserId] = useState<string | null>(() => loadSessionUserId());

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch {
      // Ignore quota errors
    }
  }, [store]);

  const activeUser = store.users.find((u) => u.id === sessionUserId) ?? null;

  useEffect(() => {
    try {
      if (activeUser) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage error
    }
  }, [activeUser]);

  // Keep page title and favicon synced with Admin site settings
  useEffect(() => {
    document.title = `${store.siteSettings.siteName} — Digital & Global Banking`;
    if (store.siteSettings.faviconUrl) {
      let link = document.querySelector<HTMLLinkElement>("link[rel*='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = store.siteSettings.faviconUrl;
    }
  }, [store.siteSettings.siteName, store.siteSettings.faviconUrl]);

  const generateUniqueAccountNumber = (existingUsers: BankUser[]): string => {
    let candidate = '';
    do {
      candidate = Math.floor(100000000000 + Math.random() * 900000000000).toString();
    } while (existingUsers.some((u) => u.accountNumber === candidate));
    return candidate;
  };

  const registerAccount = (payload: RegistrationPayload): BankUser => {
    const newAccountNumber = generateUniqueAccountNumber(store.users);
    const newUser: BankUser = {
      id: `usr-${Date.now()}`,
      fullName: payload.fullName.trim(),
      username: payload.username.trim().toLowerCase(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone.trim(),
      password: payload.password.trim(),
      pin: payload.pin.trim(),
      address: payload.address.trim(),
      city: payload.city.trim(),
      state: payload.state.trim(),
      zipcode: payload.zipcode.trim(),
      country: payload.country.trim(),
      nextOfKin: payload.nextOfKin,
      accountType: payload.accountType,
      idDocumentName: payload.idDocumentName || 'Identity_Document_Uploaded.pdf',
      avatarUrl: '',
      accountNumber: newAccountNumber,
      routingNumber: store.siteSettings.defaultRoutingNumber || '900681101',
      balance: 0.0,
      status: 'Active',
      createdAt: new Date().toISOString().slice(0, 10),
      transferCodes: {
        codesEnabled: false,
        demandTaxCode: true,
        demandImfCode: true,
        demandInsuranceCode: true,
        taxCode: 'TAX-8840',
        imfCode: 'IMF-9921',
        insuranceCode: 'INS-1044',
        securityMessage: '',
      },
      transactions: [],
      loans: [],
      creditCards: [],
      exchanges: [],
      tickets: [],
    };

    setStore((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
    }));
    setSessionUserId(newUser.id);
    return newUser;
  };

  const loginUser = (identifier: string, credential: string) => {
    const normalized = identifier.trim().toLowerCase();
    const matched = store.users.find(
      (u) =>
        u.username.toLowerCase() === normalized ||
        u.email.toLowerCase() === normalized ||
        u.accountNumber === normalized,
    );
    if (!matched) {
      return {ok: false, error: 'No account found matching that username, email, or account number.'};
    }
    const secret = credential.trim();
    const passwordMatches = Boolean(matched.password) && matched.password === secret;
    const pinMatches = matched.pin === secret;
    if (!passwordMatches && !pinMatches) {
      return {ok: false, error: 'Incorrect login password or 4-digit security PIN. Please try again.'};
    }
    if (matched.status === 'Suspended') {
      return {ok: false, error: 'This account is currently suspended. Contact customer support.'};
    }
    setSessionUserId(matched.id);
    return {ok: true, user: matched};
  };

  const loginDemoUser = (userId: string) => {
    setSessionUserId(userId);
  };

  const logoutUser = () => {
    setSessionUserId(null);
  };

  const executeTransfer = (req: PendingTransferRequest): TransactionRecord => {
    const tx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      reference: `ACB-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().slice(0, 10),
      type: req.type,
      recipientOrSource: req.recipientOrSource,
      direction: 'debit',
      amount: Number(req.amount.toFixed(2)),
      status: 'Settled',
      memo: req.memo,
    };

    if (activeUser) {
      setStore((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === activeUser.id
            ? {
                ...u,
                balance: Math.max(0, Number((u.balance - tx.amount).toFixed(2))),
                transactions: [tx, ...u.transactions],
              }
            : u,
        ),
      }));
    }
    return tx;
  };

  const submitCheckDeposit = (
    checkNumber: string,
    bankName: string,
    amount: number,
    frontFile: string,
    backFile: string,
  ) => {
    if (!activeUser) return;
    const tx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      reference: `CHK-${checkNumber}`,
      date: new Date().toISOString().slice(0, 10),
      type: 'Check Deposit',
      recipientOrSource: `${bankName} · #${checkNumber}`,
      direction: 'credit',
      amount: Number(amount.toFixed(2)),
      status: 'Pending Clearing',
      memo: `Front: ${frontFile} | Back: ${backFile}`,
    };

    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === activeUser.id
          ? {
              ...u,
              transactions: [tx, ...u.transactions],
            }
          : u,
      ),
    }));
  };

  const submitLoanApplication = (loan: Omit<LoanApplication, 'id' | 'status' | 'submittedAt'>) => {
    if (!activeUser) return;
    const entry: LoanApplication = {
      ...loan,
      id: `ln-${Date.now()}`,
      status: 'Under Review',
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === activeUser.id ? {...u, loans: [entry, ...u.loans]} : u,
      ),
    }));
  };

  const submitCreditCardRequest = (
    cardType: 'Virtual' | 'Physical',
    tier: 'Apex Platinum' | 'Apex Black',
    requestedLimit: number,
  ) => {
    if (!activeUser) return;
    const last4 = Math.floor(1000 + Math.random() * 9000);
    const cvv = Math.floor(100 + Math.random() * 900).toString();
    const card: CreditCardRecord = {
      id: `crd-${Date.now()}`,
      cardNumberMasked: `4532 •••• •••• ${last4}`,
      cardHolderName: activeUser.fullName.toUpperCase(),
      cardType,
      tier,
      expiry: '12/30',
      cvv,
      creditLimit: Number(requestedLimit),
      spent: 0,
      status: 'Pending Approval',
      requestedAt: new Date().toISOString().slice(0, 10),
    };
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === activeUser.id ? {...u, creditCards: [card, ...u.creditCards]} : u,
      ),
    }));
  };

  const toggleUserCardFreeze = (cardId: string) => {
    if (!activeUser) return;
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === activeUser.id
          ? {
              ...u,
              creditCards: u.creditCards.map((c) =>
                c.id === cardId && (c.status === 'Active' || c.status === 'Frozen')
                  ? {...c, status: c.status === 'Active' ? 'Frozen' : 'Active'}
                  : c,
              ),
            }
          : u,
      ),
    }));
  };

  const submitExchangeOrder = (toCurrency: string, usdAmount: number) => {
    if (!activeUser) return {ok: false, error: 'No active session.'};
    if (isNaN(usdAmount) || usdAmount <= 0) {
      return {ok: false, error: 'Enter a valid USD amount greater than $0.00.'};
    }
    if (usdAmount > activeUser.balance) {
      return {ok: false, error: 'Insufficient USD balance for this exchange conversion.'};
    }
    const pairObj = store.exchangeRates.find((r) => r.to === toCurrency);
    if (!pairObj) {
      return {ok: false, error: 'Selected currency pair is unavailable.'};
    }
    const converted = Number((usdAmount * pairObj.rate).toFixed(pairObj.to === 'BTC' || pairObj.to === 'ETH' ? 6 : 2));
    const order: ExchangeOrder = {
      id: `ex-${Date.now()}`,
      fromCurrency: 'USD',
      toCurrency,
      fromAmount: Number(usdAmount.toFixed(2)),
      rate: pairObj.rate,
      toAmount: converted,
      status: 'Settled',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const tx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      reference: `FX-${Math.floor(100000 + Math.random() * 900000)}`,
      date: order.createdAt,
      type: 'Currency Exchange',
      recipientOrSource: `USD → ${toCurrency} (${converted} ${toCurrency} @ ${pairObj.rate})`,
      direction: 'debit',
      amount: order.fromAmount,
      status: 'Settled',
      memo: `FX conversion desk order ${order.id}`,
    };

    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === activeUser.id
          ? {
              ...u,
              balance: Math.max(0, Number((u.balance - order.fromAmount).toFixed(2))),
              exchanges: [order, ...u.exchanges],
              transactions: [tx, ...u.transactions],
            }
          : u,
      ),
    }));
    return {ok: true};
  };

  const submitSupportTicket = (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => {
    if (!activeUser) return;
    const entry: SupportTicket = {
      ...ticket,
      id: `tkt-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Open',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === activeUser.id ? {...u, tickets: [entry, ...u.tickets]} : u,
      ),
    }));
  };

  const updateUserProfile = (
    userId: string,
    updates: Partial<Pick<BankUser, 'phone' | 'address' | 'city' | 'state' | 'zipcode' | 'country' | 'pin' | 'avatarUrl' | 'nextOfKin'>>,
  ) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? {...u, ...updates} : u)),
    }));
  };

  const adminAdjustBalance = (
    userId: string,
    direction: 'credit' | 'debit',
    amount: number,
    memo: string,
    options?: AdminBalanceAdjustOptions,
  ) => {
    if (isNaN(amount) || amount <= 0) {
      return {ok: false, error: 'Enter a valid amount greater than $0.00.'};
    }
    const target = store.users.find((u) => u.id === userId);
    if (!target) return {ok: false, error: 'User not found.'};

    if (direction === 'debit' && amount > target.balance) {
      return {ok: false, error: 'Debit amount exceeds available user balance.'};
    }

    const partyName = (options?.creditorOrDebitName || '').trim();
    const bankName = (options?.creditorBank || '').trim();
    const countryName = (options?.originCountry || '').trim();
    const txType: TransactionType =
      options?.transferType || (direction === 'credit' ? 'Admin Credit' : 'Admin Debit');
    const txDate = (options?.date || '').trim() || new Date().toISOString().slice(0, 10);

    const summaryParts = [partyName, bankName, countryName].filter(Boolean);
    const fallbackLabel =
      memo.trim() ||
      (direction === 'credit' ? 'Administrative Balance Credit' : 'Administrative Balance Debit');

    const tx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      reference: `ADM-${Math.floor(100000 + Math.random() * 900000)}`,
      date: txDate,
      type: txType,
      recipientOrSource: summaryParts.length > 0 ? summaryParts.join(' · ') : fallbackLabel,
      creditorOrDebitName: partyName || fallbackLabel,
      creditorBank: bankName,
      originCountry: countryName,
      direction,
      amount: Number(amount.toFixed(2)),
      status: 'Settled',
      memo: memo.trim() || 'Posted by Treasury Admin',
    };

    const nextBalance =
      direction === 'credit'
        ? Number((target.balance + amount).toFixed(2))
        : Number((target.balance - amount).toFixed(2));

    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              balance: nextBalance,
              transactions: [tx, ...u.transactions],
            }
          : u,
      ),
    }));
    return {ok: true};
  };

  const adminPostDeposit = (
    userId: string,
    amount: number,
    method: TransactionType,
    source: string,
    memo: string,
    options?: {creditorName?: string; originCountry?: string; date?: string},
  ) => {
    if (isNaN(amount) || amount <= 0) {
      return {ok: false, error: 'Enter a valid deposit amount greater than $0.00.'};
    }
    const target = store.users.find((u) => u.id === userId);
    if (!target) return {ok: false, error: 'Client account not found.'};

    const creditorName = (options?.creditorName || '').trim();
    const bankName = source.trim() || 'Institutional Treasury Deposit';
    const countryName = (options?.originCountry || '').trim();
    const summaryParts = [creditorName, bankName, countryName].filter(Boolean);

    const tx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      reference: `DEP-${Math.floor(100000 + Math.random() * 900000)}`,
      date: (options?.date || '').trim() || new Date().toISOString().slice(0, 10),
      type: method,
      recipientOrSource: summaryParts.join(' · '),
      creditorOrDebitName: creditorName || bankName,
      creditorBank: bankName,
      originCountry: countryName,
      direction: 'credit',
      amount: Number(amount.toFixed(2)),
      status: 'Settled',
      memo: memo.trim() || 'Cleared and posted by Operations Desk',
    };

    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              balance: Number((u.balance + tx.amount).toFixed(2)),
              transactions: [tx, ...u.transactions],
            }
          : u,
      ),
    }));
    return {ok: true};
  };

  const adminUpdateTransaction = (
    userId: string,
    txId: string,
    nextStatus: TransactionStatus,
    memo?: string,
  ) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== userId) return u;
        const targetTx = u.transactions.find((t) => t.id === txId);
        if (!targetTx) return u;

        let balanceDelta = 0;
        const wasSettled = targetTx.status === 'Settled';
        const willBeSettled = nextStatus === 'Settled';

        if (!wasSettled && willBeSettled) {
          balanceDelta = targetTx.direction === 'credit' ? targetTx.amount : -targetTx.amount;
        } else if (wasSettled && !willBeSettled) {
          balanceDelta = targetTx.direction === 'credit' ? -targetTx.amount : targetTx.amount;
        }

        const nextBalance = Math.max(0, Number((u.balance + balanceDelta).toFixed(2)));
        return {
          ...u,
          balance: nextBalance,
          transactions: u.transactions.map((t) =>
            t.id === txId
              ? {
                  ...t,
                  status: nextStatus,
                  memo: memo !== undefined ? memo : t.memo,
                }
              : t,
          ),
        };
      }),
    }));
  };

  const adminEditTransaction = (
    userId: string,
    txId: string,
    updates: TransactionEditPayload,
  ) => {
    const parsedAmount = Number(updates.amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return {ok: false, error: 'Transaction amount must be greater than $0.00.'};
    }

    const cleanAmount = Number(parsedAmount.toFixed(2));
    const cleanDate = updates.date.trim();
    if (!cleanDate) {
      return {ok: false, error: 'Please provide a valid transaction date.'};
    }

    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== userId) return u;
        const targetTx = u.transactions.find((t) => t.id === txId);
        if (!targetTx) return u;

        const oldImpact =
          targetTx.status === 'Settled'
            ? targetTx.direction === 'credit'
              ? targetTx.amount
              : -targetTx.amount
            : 0;
        const newImpact =
          updates.status === 'Settled'
            ? updates.direction === 'credit'
              ? cleanAmount
              : -cleanAmount
            : 0;

        const balanceDelta = newImpact - oldImpact;
        const nextBalance = Math.max(0, Number((u.balance + balanceDelta).toFixed(2)));

        const cleanName = updates.creditorOrDebitName.trim();
        const cleanBank = updates.creditorBank.trim();
        const cleanCountry = updates.originCountry.trim();
        const summaryParts = [cleanName, cleanBank, cleanCountry].filter(Boolean);

        return {
          ...u,
          balance: nextBalance,
          transactions: u.transactions.map((t) =>
            t.id === txId
              ? {
                  ...t,
                  amount: cleanAmount,
                  date: cleanDate,
                  type: updates.type,
                  direction: updates.direction,
                  status: updates.status,
                  creditorOrDebitName: cleanName,
                  creditorBank: cleanBank,
                  originCountry: cleanCountry,
                  recipientOrSource:
                    summaryParts.length > 0 ? summaryParts.join(' · ') : t.recipientOrSource,
                  memo: updates.memo.trim(),
                }
              : t,
          ),
        };
      }),
    }));
    return {ok: true};
  };

  const adminUpdateLoanStatus = (
    userId: string,
    loanId: string,
    nextStatus: LoanApplication['status'],
  ) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== userId) return u;
        const targetLoan = u.loans.find((l) => l.id === loanId);
        if (!targetLoan) return u;

        const shouldDisburse = nextStatus === 'Disbursed' && targetLoan.status !== 'Disbursed';
        const disbursementTx: TransactionRecord | null = shouldDisburse
          ? {
              id: `tx-${Date.now()}`,
              reference: `LND-${Math.floor(100000 + Math.random() * 900000)}`,
              date: new Date().toISOString().slice(0, 10),
              type: 'Loan Disbursement',
              recipientOrSource: `${targetLoan.loanType} Principal Proceeds`,
              direction: 'credit',
              amount: Number(targetLoan.amount.toFixed(2)),
              status: 'Settled',
              memo: `${targetLoan.termMonths} mos facility disbursed`,
            }
          : null;

        return {
          ...u,
          balance: disbursementTx
            ? Number((u.balance + disbursementTx.amount).toFixed(2))
            : u.balance,
          transactions: disbursementTx ? [disbursementTx, ...u.transactions] : u.transactions,
          loans: u.loans.map((l) => (l.id === loanId ? {...l, status: nextStatus} : l)),
        };
      }),
    }));
  };

  const adminUpdateCreditCard = (
    userId: string,
    cardId: string,
    updates: Partial<CreditCardRecord>,
  ) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              creditCards: u.creditCards.map((c) => (c.id === cardId ? {...c, ...updates} : c)),
            }
          : u,
      ),
    }));
  };

  const adminIssueCreditCard = (
    userId: string,
    cardType: 'Virtual' | 'Physical',
    tier: 'Apex Platinum' | 'Apex Black',
    creditLimit: number,
  ) => {
    const target = store.users.find((u) => u.id === userId);
    if (!target) return;
    const last4 = Math.floor(1000 + Math.random() * 9000);
    const cvv = Math.floor(100 + Math.random() * 900).toString();
    const card: CreditCardRecord = {
      id: `crd-${Date.now()}`,
      cardNumberMasked: `4532 •••• •••• ${last4}`,
      cardHolderName: target.fullName.toUpperCase(),
      cardType,
      tier,
      expiry: '12/30',
      cvv,
      creditLimit: Number(creditLimit),
      spent: 0,
      status: 'Active',
      requestedAt: new Date().toISOString().slice(0, 10),
    };
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? {...u, creditCards: [card, ...u.creditCards]} : u,
      ),
    }));
  };

  const adminUpdateExchangeOrder = (
    userId: string,
    exchangeId: string,
    nextStatus: ExchangeOrder['status'],
  ) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== userId) return u;
        const order = u.exchanges.find((e) => e.id === exchangeId);
        if (!order) return u;

        const shouldRefund = nextStatus === 'Cancelled' && order.status !== 'Cancelled' && order.fromCurrency === 'USD';
        const refundTx: TransactionRecord | null = shouldRefund
          ? {
              id: `tx-${Date.now()}`,
              reference: `FXR-${Math.floor(100000 + Math.random() * 900000)}`,
              date: new Date().toISOString().slice(0, 10),
              type: 'Currency Exchange',
              recipientOrSource: `FX Reversal (${order.fromCurrency} → ${order.toCurrency})`,
              direction: 'credit',
              amount: order.fromAmount,
              status: 'Settled',
              memo: `Cancelled order ${order.id}`,
            }
          : null;

        return {
          ...u,
          balance: refundTx ? Number((u.balance + refundTx.amount).toFixed(2)) : u.balance,
          transactions: refundTx ? [refundTx, ...u.transactions] : u.transactions,
          exchanges: u.exchanges.map((e) => (e.id === exchangeId ? {...e, status: nextStatus} : e)),
        };
      }),
    }));
  };

  const adminUpdateExchangeRates = (rates: ExchangeRatePair[]) => {
    const today = new Date().toISOString().slice(0, 10);
    setStore((prev) => ({
      ...prev,
      exchangeRates: rates.map((r) => ({...r, updatedAt: today})),
    }));
  };

  const adminUpdateStatus = (userId: string, status: AccountStatus) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? {...u, status} : u)),
    }));
  };

  const adminUpdateTransferCodes = (userId: string, config: TransferCodeConfig) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? {...u, transferCodes: config} : u)),
    }));
  };

  const adminUpdateUserAvatar = (userId: string, avatarUrl: string) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? {...u, avatarUrl} : u)),
    }));
  };

  const adminUpdateFullUser = (userId: string, updates: Partial<BankUser>) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? {...u, ...updates} : u)),
    }));
  };

  const adminDeleteUser = (userId: string) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.filter((u) => u.id !== userId),
    }));
    if (sessionUserId === userId) {
      setSessionUserId(null);
    }
  };

  const adminDeleteUserTransaction = (userId: string, txId: string) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {...u, transactions: u.transactions.filter((t) => t.id !== txId)}
          : u,
      ),
    }));
  };

  const adminDeleteUserLoan = (userId: string, loanId: string) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {...u, loans: u.loans.filter((l) => l.id !== loanId)}
          : u,
      ),
    }));
  };

  const adminDeleteUserCard = (userId: string, cardId: string) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {...u, creditCards: (u.creditCards ?? []).filter((c) => c.id !== cardId)}
          : u,
      ),
    }));
  };

  const adminReplyTicket = (userId: string, ticketId: string, reply: string, resolve: boolean) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              tickets: u.tickets.map((t) =>
                t.id === ticketId
                  ? {
                      ...t,
                      adminReply: reply,
                      status: resolve ? 'Resolved' : t.status,
                    }
                  : t,
              ),
            }
          : u,
      ),
    }));
  };

  const updateSiteSettings = (settings: Partial<SiteSettings>) => {
    setStore((prev) => ({
      ...prev,
      siteSettings: {...prev.siteSettings, ...settings},
    }));
  };

  const updateEmailSettings = (settings: Partial<EmailSettings>) => {
    setStore((prev) => ({
      ...prev,
      emailSettings: {...prev.emailSettings, ...settings},
    }));
  };

  return (
    <BankingContext.Provider
      value={{
        users: store.users,
        activeUser,
        siteSettings: store.siteSettings,
        emailSettings: store.emailSettings,
        exchangeRates: store.exchangeRates,
        registerAccount,
        loginUser,
        loginDemoUser,
        logoutUser,
        executeTransfer,
        submitCheckDeposit,
        submitLoanApplication,
        submitCreditCardRequest,
        toggleUserCardFreeze,
        submitExchangeOrder,
        submitSupportTicket,
        updateUserProfile,
        adminAdjustBalance,
        adminPostDeposit,
        adminUpdateTransaction,
        adminEditTransaction,
        adminUpdateLoanStatus,
        adminUpdateCreditCard,
        adminIssueCreditCard,
        adminUpdateExchangeOrder,
        adminUpdateExchangeRates,
        adminUpdateStatus,
        adminUpdateTransferCodes,
        adminUpdateUserAvatar,
        adminUpdateFullUser,
        adminDeleteUser,
        adminDeleteUserTransaction,
        adminDeleteUserLoan,
        adminDeleteUserCard,
        adminReplyTicket,
        updateSiteSettings,
        updateEmailSettings,
      }}
    >
      {children}
    </BankingContext.Provider>
  );
};

export function useBanking() {
  const ctx = useContext(BankingContext);
  if (!ctx) {
    throw new Error('useBanking must be used inside BankingProvider');
  }
  return ctx;
}
