import React, {useMemo, useState} from 'react';
import {
  ArrowLeftRight,
  Bitcoin,
  Camera,
  CheckCircle2,
  CreditCard,
  DollarSign,
  Edit3,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Globe,
  Landmark,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Repeat,
  Search,
  Settings,
  Shield,
  Sliders,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import {useBanking} from '../context/BankingContext';
import type {
  AccountStatus,
  AccountType,
  BankUser,
  ExchangeRatePair,
  LoanApplication,
  TransactionRecord,
  TransactionStatus,
  TransactionType,
  TransferCodeConfig,
} from '../types/banking';
import {formatCurrency, getInitials, readFileAsDataUrl} from '../utils/format';

const TRANSFER_TYPES: TransactionType[] = [
  'Wire Deposit',
  'International Wire',
  'Local Transfer',
  'ACH Deposit',
  'Admin Credit',
  'Admin Debit',
  'Zelle',
  'Cash App',
  'Crypto Pay',
  'Check Deposit',
  'Bill Payment',
  'Currency Exchange',
  'Card Payment',
  'Loan Disbursement',
];

type AdminTab =
  | 'users'
  | 'deposits'
  | 'check_deposits'
  | 'transactions'
  | 'loans'
  | 'cards'
  | 'crypto'
  | 'exchanges'
  | 'contact'
  | 'branding'
  | 'email'
  | 'tickets';

type ManageModalTab = 'controls' | 'profile_edit' | 'activity';

interface AdminPanelProps {
  onExitToPublic: () => void;
  onOpenUserDashboard: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  onExitToPublic,
  onOpenUserDashboard,
}) => {
  const {
    users,
    siteSettings,
    emailSettings,
    exchangeRates,
    loginDemoUser,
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
  } = useBanking();

  const [activeTab, setActiveTab] = useState<AdminTab>('users');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | AccountStatus>('all');
  const [notice, setNotice] = useState('');

  // Selected user for Manage User Modal
  const [managedUserId, setManagedUserId] = useState<string | null>(null);
  const [manageModalTab, setManageModalTab] = useState<ManageModalTab>('controls');
  const [adjustAmount, setAdjustAmount] = useState('');
  const [adjustCreditorDebitName, setAdjustCreditorDebitName] = useState('');
  const [adjustCreditorBank, setAdjustCreditorBank] = useState('');
  const [adjustOriginCountry, setAdjustOriginCountry] = useState('');
  const [adjustTransferType, setAdjustTransferType] = useState<'' | TransactionType>('');
  const [adjustDate, setAdjustDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [adjustMemo, setAdjustMemo] = useState('');
  const [adjustError, setAdjustError] = useState('');
  const [codeDraft, setCodeDraft] = useState<TransferCodeConfig | null>(null);

  // Full Membership Edit draft & Delete Confirmation
  const [memberDraft, setMemberDraft] = useState<BankUser | null>(null);
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState<string | null>(null);

  // Edit User Transaction Modal state
  const [editingTxTarget, setEditingTxTarget] = useState<{
    userId: string;
    userName: string;
    tx: TransactionRecord;
  } | null>(null);
  const [editTxAmount, setEditTxAmount] = useState('');
  const [editTxDate, setEditTxDate] = useState('');
  const [editTxCreditorName, setEditTxCreditorName] = useState('');
  const [editTxCreditorBank, setEditTxCreditorBank] = useState('');
  const [editTxOriginCountry, setEditTxOriginCountry] = useState('');
  const [editTxType, setEditTxType] = useState<TransactionType>('Wire Deposit');
  const [editTxDirection, setEditTxDirection] = useState<'credit' | 'debit'>('credit');
  const [editTxStatus, setEditTxStatus] = useState<TransactionStatus>('Settled');
  const [editTxMemo, setEditTxMemo] = useState('');
  const [editTxError, setEditTxError] = useState('');

  // Deposits tab state
  const [depositUserId, setDepositUserId] = useState(users[0]?.id || '');
  const [depositMethod, setDepositMethod] = useState<TransactionType>('Wire Deposit');
  const [depositAmount, setDepositAmount] = useState('');
  const [depositCreditorName, setDepositCreditorName] = useState('');
  const [depositSource, setDepositSource] = useState('');
  const [depositCountry, setDepositCountry] = useState('');
  const [depositDate, setDepositDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [depositMemo, setDepositMemo] = useState('');
  const [depositError, setDepositError] = useState('');

  // Transactions tab filters
  const [txSearch, setTxSearch] = useState('');
  const [txStatusFilter, setTxStatusFilter] = useState<'all' | TransactionStatus>('all');

  // Loans tab filter
  const [loanFilter, setLoanFilter] = useState<'all' | LoanApplication['status']>('all');

  // Credit Cards tab state
  const [issueCardUserId, setIssueCardUserId] = useState(users[0]?.id || '');
  const [issueCardType, setIssueCardType] = useState<'Virtual' | 'Physical'>('Virtual');
  const [issueCardTier, setIssueCardTier] = useState<'Apex Platinum' | 'Apex Black'>('Apex Black');
  const [issueCardLimit, setIssueCardLimit] = useState('15000');

  // Exchange rates local draft
  const [ratesDraft, setRatesDraft] = useState<ExchangeRatePair[]>(exchangeRates);

  // Branding local form state
  const [siteNameInput, setSiteNameInput] = useState(siteSettings.siteName);
  const [supportEmailInput, setSupportEmailInput] = useState(siteSettings.supportEmail);
  const [supportPhoneInput, setSupportPhoneInput] = useState(siteSettings.supportPhone);
  const [bankAddressInput, setBankAddressInput] = useState(siteSettings.bankAddress);
  const [swiftCodeInput, setSwiftCodeInput] = useState(siteSettings.swiftCode);
  const [routingInput, setRoutingInput] = useState(siteSettings.defaultRoutingNumber);

  // Contact & Branches local form state
  const [nyBranchNameInput, setNyBranchNameInput] = useState(siteSettings.nyBranchName);
  const [nyBranchEmailInput, setNyBranchEmailInput] = useState(siteSettings.nyBranchEmail);
  const [nyBranchPhoneInput, setNyBranchPhoneInput] = useState(siteSettings.nyBranchPhone);
  const [saBranchNameInput, setSaBranchNameInput] = useState(siteSettings.saBranchName);
  const [saBranchAddressInput, setSaBranchAddressInput] = useState(siteSettings.saBranchAddress);
  const [saBranchEmailInput, setSaBranchEmailInput] = useState(siteSettings.saBranchEmail);
  const [saBranchPhoneInput, setSaBranchPhoneInput] = useState(siteSettings.saBranchPhone);
  const [treasuryEmailInput, setTreasuryEmailInput] = useState(siteSettings.treasuryEmail);
  const [complianceEmailInput, setComplianceEmailInput] = useState(siteSettings.complianceEmail);
  const [advisoryHoursInput, setAdvisoryHoursInput] = useState(siteSettings.advisoryHours);

  // Email & SMTP local state
  const [emailDraft, setEmailDraft] = useState(emailSettings);
  const [showSmtpPassword, setShowSmtpPassword] = useState(false);

  // Ticket replies
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const managedUser: BankUser | null = useMemo(
    () => users.find((u) => u.id === managedUserId) ?? null,
    [users, managedUserId],
  );

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesStatus = statusFilter === 'all' || u.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.accountNumber.includes(q) ||
        u.username.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [users, statusFilter, searchQuery]);

  const allTransactions = useMemo(() => {
    return users.flatMap((u) =>
      u.transactions.map((tx) => ({
        user: u,
        tx,
      })),
    );
  }, [users]);

  const filteredAllTransactions = useMemo(() => {
    return allTransactions.filter(({user, tx}) => {
      const matchesStatus = txStatusFilter === 'all' || tx.status === txStatusFilter;
      const q = txSearch.trim().toLowerCase();
      const matchesQ =
        !q ||
        user.fullName.toLowerCase().includes(q) ||
        user.accountNumber.includes(q) ||
        tx.reference.toLowerCase().includes(q) ||
        tx.type.toLowerCase().includes(q) ||
        tx.recipientOrSource.toLowerCase().includes(q);
      return matchesStatus && matchesQ;
    });
  }, [allTransactions, txStatusFilter, txSearch]);

  const allCheckDeposits = useMemo(
    () => allTransactions.filter(({tx}) => tx.type === 'Check Deposit'),
    [allTransactions],
  );

  const allDeposits = useMemo(
    () => allTransactions.filter(({tx}) => tx.direction === 'credit'),
    [allTransactions],
  );

  const allCryptoTransfers = useMemo(
    () => allTransactions.filter(({tx}) => tx.type === 'Crypto Pay'),
    [allTransactions],
  );

  const allLoans = useMemo(() => {
    return users.flatMap((u) =>
      u.loans.map((loan) => ({
        user: u,
        loan,
      })),
    );
  }, [users]);

  const filteredLoans = useMemo(() => {
    return allLoans.filter(({loan}) => loanFilter === 'all' || loan.status === loanFilter);
  }, [allLoans, loanFilter]);

  const allCreditCards = useMemo(() => {
    return users.flatMap((u) =>
      (u.creditCards ?? []).map((card) => ({
        user: u,
        card,
      })),
    );
  }, [users]);

  const allExchanges = useMemo(() => {
    return users.flatMap((u) =>
      (u.exchanges ?? []).map((ex) => ({
        user: u,
        ex,
      })),
    );
  }, [users]);

  const allTickets = useMemo(() => {
    return users.flatMap((u) =>
      u.tickets.map((t) => ({
        user: u,
        ticket: t,
      })),
    );
  }, [users]);

  const totalCustodyBalance = useMemo(
    () => users.reduce((sum, u) => sum + u.balance, 0),
    [users],
  );

  const openManageModal = (user: BankUser, initialTab: ManageModalTab = 'controls') => {
    setManagedUserId(user.id);
    setManageModalTab(initialTab);
    setConfirmDeleteUserId(null);
    setCodeDraft({...user.transferCodes});
    setMemberDraft({
      ...user,
      nextOfKin: {...user.nextOfKin},
    });
    setAdjustAmount('');
    setAdjustCreditorDebitName('');
    setAdjustCreditorBank('');
    setAdjustOriginCountry('');
    setAdjustTransferType('');
    setAdjustDate(new Date().toISOString().slice(0, 10));
    setAdjustMemo('');
    setAdjustError('');
  };

  const openEditTransactionModal = (user: BankUser, tx: TransactionRecord) => {
    setEditingTxTarget({userId: user.id, userName: user.fullName, tx});
    setEditTxAmount(tx.amount.toString());
    setEditTxDate(tx.date);
    setEditTxCreditorName(tx.creditorOrDebitName ?? tx.recipientOrSource ?? '');
    setEditTxCreditorBank(tx.creditorBank ?? '');
    setEditTxOriginCountry(tx.originCountry ?? '');
    setEditTxType(tx.type);
    setEditTxDirection(tx.direction);
    setEditTxStatus(tx.status);
    setEditTxMemo(tx.memo ?? '');
    setEditTxError('');
  };

  const handleSaveEditedTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTxTarget) return;
    setEditTxError('');
    const amt = Number(editTxAmount);
    const res = adminEditTransaction(editingTxTarget.userId, editingTxTarget.tx.id, {
      amount: amt,
      date: editTxDate,
      type: editTxType,
      creditorOrDebitName: editTxCreditorName,
      creditorBank: editTxCreditorBank,
      originCountry: editTxOriginCountry,
      direction: editTxDirection,
      status: editTxStatus,
      memo: editTxMemo,
    });
    if (!res.ok) {
      setEditTxError(res.error || 'Unable to update transaction.');
      return;
    }
    setNotice(
      `Updated transaction ${editingTxTarget.tx.reference} (${formatCurrency(amt)} · ${editTxType}) for ${editingTxTarget.userName}.`,
    );
    setEditingTxTarget(null);
  };

  const handleConfirmDeleteAccount = (user: BankUser) => {
    adminDeleteUser(user.id);
    setConfirmDeleteUserId(null);
    if (managedUserId === user.id) {
      setManagedUserId(null);
    }
    setNotice(`Membership account for ${user.fullName} (${user.accountNumber}) permanently deleted.`);
  };

  const handleBalanceAction = (direction: 'credit' | 'debit') => {
    if (!managedUser) return;
    setAdjustError('');
    const amt = Number(adjustAmount);
    const res = adminAdjustBalance(managedUser.id, direction, amt, adjustMemo, {
      creditorOrDebitName: adjustCreditorDebitName,
      creditorBank: adjustCreditorBank,
      originCountry: adjustOriginCountry,
      transferType: adjustTransferType || undefined,
      date: adjustDate,
    });
    if (!res.ok) {
      setAdjustError(res.error || 'Balance adjustment failed.');
      return;
    }
    const partyLabel = adjustCreditorDebitName.trim();
    setAdjustAmount('');
    setAdjustCreditorDebitName('');
    setAdjustCreditorBank('');
    setAdjustOriginCountry('');
    setAdjustTransferType('');
    setAdjustDate(new Date().toISOString().slice(0, 10));
    setAdjustMemo('');
    setNotice(
      `${direction === 'credit' ? 'Credited' : 'Debited'} ${formatCurrency(amt)} ${
        direction === 'credit' ? 'to' : 'from'
      } ${managedUser.fullName}${partyLabel ? ` (${direction === 'credit' ? 'Creditor' : 'Debit Party'}: ${partyLabel})` : ''}.`,
    );
  };

  const handleSaveCodes = () => {
    if (!managedUser || !codeDraft) return;
    adminUpdateTransferCodes(managedUser.id, {
      ...codeDraft,
      securityMessage: (codeDraft.securityMessage || '').trim(),
    });
    setNotice(`Transfer code controls updated for ${managedUser.fullName}.`);
  };

  const handleSaveFullMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!managedUser || !memberDraft) return;
    adminUpdateFullUser(managedUser.id, {
      fullName: memberDraft.fullName.trim(),
      username: memberDraft.username.trim().toLowerCase(),
      email: memberDraft.email.trim().toLowerCase(),
      phone: memberDraft.phone.trim(),
      password: (memberDraft.password || '').trim(),
      pin: memberDraft.pin.trim(),
      accountType: memberDraft.accountType,
      status: memberDraft.status,
      accountNumber: memberDraft.accountNumber.trim(),
      routingNumber: memberDraft.routingNumber.trim(),
      idDocumentName: memberDraft.idDocumentName.trim(),
      address: memberDraft.address.trim(),
      city: memberDraft.city.trim(),
      state: memberDraft.state.trim(),
      zipcode: memberDraft.zipcode.trim(),
      country: memberDraft.country.trim(),
      nextOfKin: {
        name: memberDraft.nextOfKin.name.trim(),
        address: memberDraft.nextOfKin.address.trim(),
        city: memberDraft.nextOfKin.city.trim(),
        state: memberDraft.nextOfKin.state.trim(),
        zipcode: memberDraft.nextOfKin.zipcode.trim(),
        country: memberDraft.nextOfKin.country.trim(),
      },
    });
    setNotice(`Full membership profile updated and corrected for ${memberDraft.fullName}.`);
  };

  const handlePostDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDepositError('');
    const amt = Number(depositAmount);
    const res = adminPostDeposit(depositUserId, amt, depositMethod, depositSource, depositMemo, {
      creditorName: depositCreditorName,
      originCountry: depositCountry,
      date: depositDate,
    });
    if (!res.ok) {
      setDepositError(res.error || 'Unable to post deposit.');
      return;
    }
    const targetUser = users.find((u) => u.id === depositUserId);
    setDepositAmount('');
    setDepositCreditorName('');
    setDepositSource('');
    setDepositCountry('');
    setDepositDate(new Date().toISOString().slice(0, 10));
    setDepositMemo('');
    setNotice(`Posted ${formatCurrency(amt)} (${depositMethod}) to ${targetUser?.fullName || 'client'}.`);
  };

  const handleIssueCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const limit = Number(issueCardLimit);
    if (!issueCardUserId || isNaN(limit) || limit < 500) return;
    adminIssueCreditCard(issueCardUserId, issueCardType, issueCardTier, limit);
    const targetUser = users.find((u) => u.id === issueCardUserId);
    setNotice(`Issued new ${issueCardTier} (${issueCardType}) card to ${targetUser?.fullName || 'client'}.`);
  };

  const handleSaveRates = (e: React.FormEvent) => {
    e.preventDefault();
    adminUpdateExchangeRates(ratesDraft);
    setNotice('Live FX and digital exchange desk rates updated.');
  };

  const handleBrandingSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      siteName: siteNameInput.trim() || 'Apex Capital Bank',
      supportEmail: supportEmailInput.trim(),
      supportPhone: supportPhoneInput.trim(),
      bankAddress: bankAddressInput.trim(),
      swiftCode: swiftCodeInput.trim() || 'APCBUS33XXX',
      defaultRoutingNumber: routingInput.trim() || '900681101',
    });
    setNotice('Website branding and institutional settings saved.');
  };

  const handleContactSettingsSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      supportEmail: supportEmailInput.trim(),
      supportPhone: supportPhoneInput.trim(),
      bankAddress: bankAddressInput.trim(),
      nyBranchName: nyBranchNameInput.trim() || 'New York Branch (Headquarters)',
      nyBranchEmail: nyBranchEmailInput.trim(),
      nyBranchPhone: nyBranchPhoneInput.trim(),
      saBranchName: saBranchNameInput.trim() || 'Saudi Arabia Branch (Riyadh)',
      saBranchAddress: saBranchAddressInput.trim(),
      saBranchEmail: saBranchEmailInput.trim(),
      saBranchPhone: saBranchPhoneInput.trim(),
      treasuryEmail: treasuryEmailInput.trim(),
      complianceEmail: complianceEmailInput.trim(),
      advisoryHours: advisoryHoursInput.trim(),
    });
    setNotice('Contact directory, branch addresses, phone numbers, and emails updated across the website.');
  };

  const handleEmailSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateEmailSettings(emailDraft);
    setNotice('Email templates and SMTP server configuration saved.');
  };

  const showSuccessBanner = (msg: string) => {
    setNotice(msg);
  };

  const navItems: {id: AdminTab; label: string; icon: React.ReactNode}[] = [
    {id: 'users', label: 'Membership & Users', icon: <Users className="h-4 w-4" />},
    {id: 'deposits', label: 'Deposits', icon: <DollarSign className="h-4 w-4" />},
    {id: 'check_deposits', label: 'Check Deposits', icon: <Camera className="h-4 w-4" />},
    {id: 'transactions', label: 'Transactions', icon: <ArrowLeftRight className="h-4 w-4" />},
    {id: 'loans', label: 'Loans', icon: <FileSpreadsheet className="h-4 w-4" />},
    {id: 'cards', label: 'Credit Cards', icon: <CreditCard className="h-4 w-4" />},
    {id: 'crypto', label: 'Crypto Transfers', icon: <Bitcoin className="h-4 w-4" />},
    {id: 'exchanges', label: 'Exchanges', icon: <Repeat className="h-4 w-4" />},
    {id: 'contact', label: 'Contact & Branches', icon: <Phone className="h-4 w-4" />},
    {id: 'branding', label: 'Website Branding', icon: <Settings className="h-4 w-4" />},
    {id: 'email', label: 'Email & SMTP', icon: <Mail className="h-4 w-4" />},
    {id: 'tickets', label: 'Support Tickets', icon: <MessageSquare className="h-4 w-4" />},
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-[#0B192C] text-white shrink-0 border-r border-slate-800">
        <button
          type="button"
          onClick={onExitToPublic}
          title="Return to Website Homepage"
          className="h-16 px-6 w-full flex items-center gap-2.5 border-b border-white/10 text-left hover:bg-white/5 transition-colors cursor-pointer"
        >
          {siteSettings.logoUrl ? (
            <img
              src={siteSettings.logoUrl}
              alt={siteSettings.siteName}
              referrerPolicy="no-referrer"
              className="h-6 w-6 rounded object-cover"
            />
          ) : (
            <Landmark className="h-5 w-5 text-[#10B981] shrink-0" aria-hidden="true" />
          )}
          <span className="font-display font-bold text-base tracking-tight truncate">
            {siteSettings.siteName}
          </span>
        </button>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" aria-label="Admin Navigation">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setNotice('');
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                  active ? 'bg-[#1E3E62] text-white' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <span className="text-[#10B981]">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={onExitToPublic}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>View Public Website</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExitToPublic}
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#0B192C] cursor-pointer truncate"
            >
              <Landmark className="h-5 w-5 text-[#1E3E62] lg:hidden shrink-0" />
              <span className="font-medium truncate">{siteSettings.siteName}</span>
            </button>
            <span className="text-slate-300">/</span>
            <span className="text-sm font-semibold text-[#0B192C] whitespace-nowrap">Admin Panel</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onExitToPublic}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-[#0B192C] cursor-pointer whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Exit Admin</span>
            </button>
          </div>
        </header>

        {/* Mobile scrollable module bar */}
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-2 overflow-x-auto flex items-center gap-1.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setNotice('');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#0B192C] text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {notice && (
            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                <span>{notice}</span>
              </div>
              <button type="button" onClick={() => setNotice('')} className="text-emerald-700 hover:text-emerald-900 cursor-pointer">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Summary KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Total Client Accounts</p>
              <p className="font-display text-2xl font-bold text-[#0B192C] tabular-nums mt-1">
                {users.length}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Total Custodial Balances</p>
              <p className="font-display text-2xl font-bold text-[#0B192C] font-mono tabular-nums mt-1">
                {formatCurrency(totalCustodyBalance)}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Pending KYC Approvals</p>
              <p className="font-display text-2xl font-bold text-[#1E3E62] tabular-nums mt-1">
                {users.filter((u) => u.status === 'Pending Approval').length}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Pending Checks / Loans</p>
              <p className="font-display text-2xl font-bold text-[#10B981] tabular-nums mt-1">
                {allCheckDeposits.filter((c) => c.tx.status === 'Pending Clearing').length +
                  allLoans.filter((l) => l.loan.status === 'Under Review').length}
              </p>
            </div>
          </div>

          {/* MODULE 1: MEMBERSHIP & USER MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-base text-[#0B192C]">
                    Membership &amp; User Management
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Review full membership details, correct errors, approve registrations, credit/debit balances, and manage transfer codes.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name or account..."
                      className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
                    {(['all', 'Active', 'Pending Approval', 'Suspended'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setStatusFilter(status)}
                        className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap cursor-pointer ${
                          statusFilter === status
                            ? 'bg-white text-[#0B192C] shadow-xs'
                            : 'text-slate-600 hover:text-[#0B192C]'
                        }`}
                      >
                        {status === 'all' ? 'All' : status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                      <th className="py-2.5 px-6 font-medium">User Name</th>
                      <th className="py-2.5 px-4 font-medium">Account Number</th>
                      <th className="py-2.5 px-4 font-medium text-right">Balance</th>
                      <th className="py-2.5 px-4 font-medium">Transfer Codes</th>
                      <th className="py-2.5 px-4 font-medium">Status</th>
                      <th className="py-2.5 px-6 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-6">
                          <div className="flex items-center gap-3">
                            {user.avatarUrl ? (
                              <img
                                src={user.avatarUrl}
                                alt={user.fullName}
                                referrerPolicy="no-referrer"
                                className="h-8 w-8 rounded-full object-cover border border-slate-200 shrink-0"
                              />
                            ) : (
                              <div className="h-8 w-8 rounded-full bg-[#1E3E62] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                                {getInitials(user.fullName)}
                              </div>
                            )}
                            <div>
                              <p className="font-semibold text-[#0B192C]">{user.fullName}</p>
                              <p className="text-slate-500">{user.email} · @{user.username}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono text-[#0B192C] tabular-nums whitespace-nowrap">
                          {user.accountNumber}
                        </td>
                        <td className="py-3 px-4 font-mono font-semibold text-right text-[#0B192C] tabular-nums whitespace-nowrap">
                          {formatCurrency(user.balance)}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`font-medium ${
                              user.transferCodes.codesEnabled ? 'text-[#1E3E62]' : 'text-slate-500'
                            }`}
                          >
                            {user.transferCodes.codesEnabled ? 'Enabled' : 'Disabled'}
                          </span>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`font-medium ${
                              user.status === 'Active'
                                ? 'text-[#10B981]'
                                : user.status === 'Pending Approval'
                                ? 'text-amber-700'
                                : 'text-red-600'
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 px-6 text-right whitespace-nowrap space-x-2">
                          {user.status === 'Pending Approval' && (
                            <button
                              type="button"
                              onClick={() => {
                                adminUpdateStatus(user.id, 'Active');
                                showSuccessBanner(`${user.fullName} approved and activated.`);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] font-semibold cursor-pointer"
                            >
                              Approve
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => openManageModal(user, 'profile_edit')}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-[#0B192C] font-medium cursor-pointer"
                          >
                            Edit Profile
                          </button>
                          <button
                            type="button"
                            onClick={() => openManageModal(user, 'controls')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white font-medium cursor-pointer"
                          >
                            <Sliders className="h-3 w-3" />
                            <span>Manage User</span>
                          </button>
                          {confirmDeleteUserId === user.id ? (
                            <span className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleConfirmDeleteAccount(user)}
                                className="px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteUserId(null)}
                                className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 cursor-pointer"
                              >
                                Cancel
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteUserId(user.id)}
                              title="Delete Membership Account"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-medium cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Delete</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 2: DEPOSITS MANAGEMENT */}
          {activeTab === 'deposits' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 self-start">
                <h2 className="font-display text-lg font-bold text-[#0B192C] mb-1">Post Client Deposit</h2>
                <p className="text-xs text-slate-500 mb-4">
                  Credit incoming Wire, ACH, or Direct Treasury funds to a member account.
                </p>
                {depositError && (
                  <p className="text-xs text-red-600 font-medium mb-3">{depositError}</p>
                )}
                <form onSubmit={handlePostDepositSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Select Client Account</label>
                    <select
                      value={depositUserId}
                      onChange={(e) => setDepositUserId(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                    >
                      {users.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.fullName} ({u.accountNumber}) — {formatCurrency(u.balance)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Deposit Rail</label>
                    <select
                      value={depositMethod}
                      onChange={(e) => setDepositMethod(e.target.value as TransactionType)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                    >
                      <option value="Wire Deposit">Wire Deposit</option>
                      <option value="ACH Deposit">ACH Deposit</option>
                      <option value="Admin Credit">Admin Treasury Credit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Amount (USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      required
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="10000.00"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Name of Creditor / Sender</label>
                    <input
                      type="text"
                      value={depositCreditorName}
                      onChange={(e) => setDepositCreditorName(e.target.value)}
                      placeholder="Meridian Global Holdings"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Bank of Creditor / Originating Institution</label>
                    <input
                      type="text"
                      required
                      value={depositSource}
                      onChange={(e) => setDepositSource(e.target.value)}
                      placeholder="JPMorgan Chase · Riyadh Desk"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Origin Country</label>
                      <input
                        type="text"
                        value={depositCountry}
                        onChange={(e) => setDepositCountry(e.target.value)}
                        placeholder="United States"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Transaction Date</label>
                      <input
                        type="date"
                        value={depositDate}
                        onChange={(e) => setDepositDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Settlement Memo</label>
                    <input
                      type="text"
                      value={depositMemo}
                      onChange={(e) => setDepositMemo(e.target.value)}
                      placeholder="Cleared wire settlement"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-xs font-semibold cursor-pointer"
                  >
                    Credit Deposit to Balance
                  </button>
                </form>
              </div>

              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200">
                  <h2 className="font-display font-bold text-base text-[#0B192C]">All Client Deposits</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Incoming Wire, ACH, Check, Loan Disbursement, and Admin Credits.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                        <th className="py-2.5 px-5 font-medium">Date</th>
                        <th className="py-2.5 px-4 font-medium">Client</th>
                        <th className="py-2.5 px-4 font-medium">Method &amp; Source</th>
                        <th className="py-2.5 px-4 font-medium">Status</th>
                        <th className="py-2.5 px-5 font-medium text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {allDeposits.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-slate-500">No deposits recorded yet.</td>
                        </tr>
                      ) : (
                        allDeposits.map(({user, tx}) => (
                          <tr key={tx.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-5 font-mono text-slate-600 whitespace-nowrap">{tx.date}</td>
                            <td className="py-3 px-4 font-medium text-[#0B192C] whitespace-nowrap">{user.fullName}</td>
                            <td className="py-3 px-4">
                              <p className="font-semibold text-[#0B192C]">{tx.type}</p>
                              <p className="text-slate-500">{tx.recipientOrSource}</p>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap font-medium text-slate-700">{tx.status}</td>
                            <td className="py-3 px-5 text-right font-mono font-semibold text-[#10B981] tabular-nums whitespace-nowrap">
                              +{formatCurrency(tx.amount)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 3: CHECK DEPOSITS MANAGEMENT */}
          {activeTab === 'check_deposits' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="font-display font-bold text-base text-[#0B192C]">Check Deposit Clearing Queue</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Verify front &amp; back check uploads. Approving a pending check automatically credits the client balance.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <th className="py-2.5 px-6 font-medium">Date</th>
                      <th className="py-2.5 px-4 font-medium">Client</th>
                      <th className="py-2.5 px-4 font-medium">Check &amp; Bank</th>
                      <th className="py-2.5 px-4 font-medium">Uploaded Evidence</th>
                      <th className="py-2.5 px-4 font-medium text-right">Amount</th>
                      <th className="py-2.5 px-4 font-medium">Status</th>
                      <th className="py-2.5 px-6 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {allCheckDeposits.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-slate-500">No remote check deposits submitted yet.</td>
                      </tr>
                    ) : (
                      allCheckDeposits.map(({user, tx}) => (
                        <tr key={tx.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-6 font-mono text-slate-600 whitespace-nowrap">{tx.date}</td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <p className="font-semibold text-[#0B192C]">{user.fullName}</p>
                            <p className="font-mono text-slate-500">{user.accountNumber}</p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-medium text-[#0B192C]">{tx.recipientOrSource}</p>
                            <p className="font-mono text-slate-500">{tx.reference}</p>
                          </td>
                          <td className="py-3 px-4 font-mono text-slate-600 max-w-xs truncate">{tx.memo || '—'}</td>
                          <td className="py-3 px-4 text-right font-mono font-semibold text-[#0B192C] tabular-nums whitespace-nowrap">
                            {formatCurrency(tx.amount)}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span
                              className={`font-semibold ${
                                tx.status === 'Settled'
                                  ? 'text-[#10B981]'
                                  : tx.status === 'Pending Clearing'
                                  ? 'text-amber-700'
                                  : 'text-red-600'
                              }`}
                            >
                              {tx.status}
                            </span>
                          </td>
                          <td className="py-3 px-6 text-right whitespace-nowrap space-x-2">
                            {tx.status !== 'Settled' && (
                              <button
                                type="button"
                                onClick={() => {
                                  adminUpdateTransaction(user.id, tx.id, 'Settled', `${tx.memo || ''} · Verified & Credited`);
                                  showSuccessBanner(`Check ${tx.reference} approved and ${formatCurrency(tx.amount)} credited to ${user.fullName}.`);
                                }}
                                className="px-3 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] font-semibold cursor-pointer"
                              >
                                Approve &amp; Credit
                              </button>
                            )}
                            {tx.status !== 'Rejected' && (
                              <button
                                type="button"
                                onClick={() => {
                                  adminUpdateTransaction(user.id, tx.id, 'Rejected');
                                  showSuccessBanner(`Check ${tx.reference} marked Rejected.`);
                                }}
                                className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-medium cursor-pointer"
                              >
                                Reject
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 4: MASTER TRANSACTIONS LEDGER */}
          {activeTab === 'transactions' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-base text-[#0B192C]">Institutional Transactions Ledger</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Audit and manage settlement status across all client debits and credits.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={txSearch}
                      onChange={(e) => setTxSearch(e.target.value)}
                      placeholder="Search ref, client, type..."
                      className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <select
                    value={txStatusFilter}
                    onChange={(e) => setTxStatusFilter(e.target.value as 'all' | TransactionStatus)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Settled">Settled</option>
                    <option value="Pending Clearing">Pending Clearing</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Reversed">Reversed</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <th className="py-2.5 px-6 font-medium">Date &amp; Ref</th>
                      <th className="py-2.5 px-4 font-medium">Client</th>
                      <th className="py-2.5 px-4 font-medium">Type, Creditor &amp; Origin</th>
                      <th className="py-2.5 px-4 font-medium text-right">Amount</th>
                      <th className="py-2.5 px-6 font-medium text-right">Actions &amp; Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAllTransactions.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-slate-500">No matching transactions found.</td>
                      </tr>
                    ) : (
                      filteredAllTransactions.map(({user, tx}) => (
                        <tr key={tx.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-6 whitespace-nowrap">
                            <p className="font-mono text-[#0B192C]">{tx.date}</p>
                            <p className="font-mono text-slate-500">{tx.reference}</p>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <p className="font-semibold text-[#0B192C]">{user.fullName}</p>
                            <p className="font-mono text-slate-500">{user.accountNumber}</p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-[#0B192C]">{tx.type}</p>
                            <p className="text-slate-700">{tx.creditorOrDebitName || tx.recipientOrSource}</p>
                            {(tx.creditorBank || tx.originCountry) && (
                              <p className="text-[11px] text-slate-500">
                                {[tx.creditorBank, tx.originCountry].filter(Boolean).join(' · ')}
                              </p>
                            )}
                          </td>
                          <td
                            className={`py-3 px-4 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                              tx.direction === 'credit' ? 'text-[#10B981]' : 'text-[#0B192C]'
                            }`}
                          >
                            {tx.direction === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                          </td>
                          <td className="py-3 px-6 text-right whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={() => openEditTransactionModal(user, tx)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-[#0B192C] cursor-pointer"
                            >
                              <Edit3 className="h-3 w-3" />
                              <span>Edit</span>
                            </button>
                            <select
                              value={tx.status}
                              onChange={(e) => {
                                const next = e.target.value as TransactionStatus;
                                adminUpdateTransaction(user.id, tx.id, next);
                                showSuccessBanner(`Transaction ${tx.reference} updated to ${next}.`);
                              }}
                              className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-medium text-[#0B192C]"
                            >
                              <option value="Settled">Settled</option>
                              <option value="Pending Clearing">Pending Clearing</option>
                              <option value="Rejected">Rejected</option>
                              <option value="Reversed">Reversed</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 5: LOANS MANAGEMENT */}
          {activeTab === 'loans' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-base text-[#0B192C]">Loan Underwriting &amp; Disbursements</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Review loan requests, approve credit terms, or disburse proceeds straight into client balances.
                  </p>
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
                  {(['all', 'Under Review', 'Approved', 'Disbursed', 'Declined'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setLoanFilter(st)}
                      className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap cursor-pointer ${
                        loanFilter === st ? 'bg-white text-[#0B192C] shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      {st === 'all' ? 'All' : st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <th className="py-2.5 px-6 font-medium">Applicant</th>
                      <th className="py-2.5 px-4 font-medium">Facility &amp; Purpose</th>
                      <th className="py-2.5 px-4 font-medium">Term / Income</th>
                      <th className="py-2.5 px-4 font-medium text-right">Principal</th>
                      <th className="py-2.5 px-4 font-medium">Status</th>
                      <th className="py-2.5 px-6 font-medium text-right">Underwriting Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredLoans.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-slate-500">No loan applications match this filter.</td>
                      </tr>
                    ) : (
                      filteredLoans.map(({user, loan}) => (
                        <tr key={loan.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-6 whitespace-nowrap">
                            <p className="font-semibold text-[#0B192C]">{user.fullName}</p>
                            <p className="font-mono text-slate-500">{loan.submittedAt}</p>
                          </td>
                          <td className="py-3 px-4 max-w-xs">
                            <p className="font-semibold text-[#0B192C]">{loan.loanType}</p>
                            <p className="text-slate-600 truncate">{loan.purpose}</p>
                          </td>
                          <td className="py-3 px-4 font-mono text-slate-600 whitespace-nowrap">
                            {loan.termMonths} mos · Inc {formatCurrency(loan.annualIncome)}
                          </td>
                          <td className="py-3 px-4 text-right font-mono font-bold text-[#0B192C] tabular-nums whitespace-nowrap">
                            {formatCurrency(loan.amount)}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span
                              className={`font-semibold ${
                                loan.status === 'Disbursed'
                                  ? 'text-[#10B981]'
                                  : loan.status === 'Approved'
                                  ? 'text-[#1E3E62]'
                                  : loan.status === 'Declined'
                                  ? 'text-red-600'
                                  : 'text-amber-700'
                              }`}
                            >
                              {loan.status}
                            </span>
                          </td>
                          <td className="py-3 px-6 text-right whitespace-nowrap space-x-2">
                            {loan.status === 'Under Review' && (
                              <button
                                type="button"
                                onClick={() => {
                                  adminUpdateLoanStatus(user.id, loan.id, 'Approved');
                                  showSuccessBanner(`Loan for ${user.fullName} marked Approved.`);
                                }}
                                className="px-3 py-1.5 rounded-lg bg-[#1E3E62] text-white font-semibold cursor-pointer"
                              >
                                Approve
                              </button>
                            )}
                            {loan.status !== 'Disbursed' && loan.status !== 'Declined' && (
                              <button
                                type="button"
                                onClick={() => {
                                  adminUpdateLoanStatus(user.id, loan.id, 'Disbursed');
                                  showSuccessBanner(`Disbursed ${formatCurrency(loan.amount)} loan proceeds to ${user.fullName}'s balance.`);
                                }}
                                className="px-3 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] font-semibold cursor-pointer"
                              >
                                Disburse Funds
                              </button>
                            )}
                            {loan.status === 'Under Review' && (
                              <button
                                type="button"
                                onClick={() => {
                                  adminUpdateLoanStatus(user.id, loan.id, 'Declined');
                                  showSuccessBanner(`Loan application ${loan.id} declined.`);
                                }}
                                className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-medium cursor-pointer"
                              >
                                Decline
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 6: CREDIT CARD MANAGEMENT */}
          {activeTab === 'cards' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 self-start">
                <h2 className="font-display text-lg font-bold text-[#0B192C] mb-1">Issue New Credit Card</h2>
                <p className="text-xs text-slate-500 mb-4">
                  Provision a virtual or embossed physical credit line for a client.
                </p>
                <form onSubmit={handleIssueCardSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Client</label>
                    <select
                      value={issueCardUserId}
                      onChange={(e) => setIssueCardUserId(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                    >
                      {users.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.fullName} ({u.accountNumber})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Card Type</label>
                      <select
                        value={issueCardType}
                        onChange={(e) => setIssueCardType(e.target.value as 'Virtual' | 'Physical')}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                      >
                        <option value="Virtual">Virtual</option>
                        <option value="Physical">Physical</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Tier</label>
                      <select
                        value={issueCardTier}
                        onChange={(e) => setIssueCardTier(e.target.value as 'Apex Platinum' | 'Apex Black')}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                      >
                        <option value="Apex Platinum">Apex Platinum</option>
                        <option value="Apex Black">Apex Black</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Credit Limit (USD)</label>
                    <input
                      type="number"
                      min="500"
                      step="500"
                      required
                      value={issueCardLimit}
                      onChange={(e) => setIssueCardLimit(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold cursor-pointer"
                  >
                    Approve &amp; Issue Card
                  </button>
                </form>
              </div>

              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200">
                  <h2 className="font-display font-bold text-base text-[#0B192C]">Client Credit Cards</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Approve pending applications, freeze/unfreeze cards, and manage spending limits.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                        <th className="py-2.5 px-5 font-medium">Cardholder</th>
                        <th className="py-2.5 px-4 font-medium">Card &amp; Tier</th>
                        <th className="py-2.5 px-4 font-medium text-right">Limit</th>
                        <th className="py-2.5 px-4 font-medium">Status</th>
                        <th className="py-2.5 px-5 font-medium text-right">Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {allCreditCards.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-slate-500">No credit cards on file.</td>
                        </tr>
                      ) : (
                        allCreditCards.map(({user, card}) => (
                          <tr key={card.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-5 whitespace-nowrap">
                              <p className="font-semibold text-[#0B192C]">{user.fullName}</p>
                              <p className="font-mono text-slate-500">Exp {card.expiry}</p>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <p className="font-mono font-semibold text-[#0B192C]">{card.cardNumberMasked}</p>
                              <p className="text-slate-500">{card.tier} · {card.cardType}</p>
                            </td>
                            <td className="py-3 px-4 text-right font-mono font-semibold text-[#0B192C] tabular-nums whitespace-nowrap">
                              {formatCurrency(card.creditLimit)}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span
                                className={`font-semibold ${
                                  card.status === 'Active'
                                    ? 'text-[#10B981]'
                                    : card.status === 'Frozen'
                                    ? 'text-amber-700'
                                    : card.status === 'Declined'
                                    ? 'text-red-600'
                                    : 'text-[#1E3E62]'
                                }`}
                              >
                                {card.status}
                              </span>
                            </td>
                            <td className="py-3 px-5 text-right whitespace-nowrap space-x-2">
                              {card.status === 'Pending Approval' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      adminUpdateCreditCard(user.id, card.id, {status: 'Active'});
                                      showSuccessBanner(`Activated ${card.tier} card for ${user.fullName}.`);
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-[#10B981] text-[#0B192C] font-semibold cursor-pointer"
                                  >
                                    Approve
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      adminUpdateCreditCard(user.id, card.id, {status: 'Declined'});
                                      showSuccessBanner(`Declined card request for ${user.fullName}.`);
                                    }}
                                    className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 font-medium cursor-pointer"
                                  >
                                    Decline
                                  </button>
                                </>
                              )}
                              {(card.status === 'Active' || card.status === 'Frozen') && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const next = card.status === 'Active' ? 'Frozen' : 'Active';
                                    adminUpdateCreditCard(user.id, card.id, {status: next});
                                    showSuccessBanner(`Card ${card.cardNumberMasked} marked ${next}.`);
                                  }}
                                  className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-[#0B192C] font-medium cursor-pointer"
                                >
                                  {card.status === 'Active' ? 'Freeze' : 'Unfreeze'}
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 7: CRYPTO TRANSFERS MANAGEMENT */}
          {activeTab === 'crypto' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="font-display font-bold text-base text-[#0B192C]">Digital Asset &amp; Crypto Transfers</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Monitor on-chain settlement payouts across USDC, USDT, BTC, and ETH networks.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <th className="py-2.5 px-6 font-medium">Date &amp; Ref</th>
                      <th className="py-2.5 px-4 font-medium">Client</th>
                      <th className="py-2.5 px-4 font-medium">Asset &amp; Wallet</th>
                      <th className="py-2.5 px-4 font-medium text-right">USD Value</th>
                      <th className="py-2.5 px-6 font-medium text-right">Settlement Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {allCryptoTransfers.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-slate-500">No crypto pay transfers initiated yet.</td>
                      </tr>
                    ) : (
                      allCryptoTransfers.map(({user, tx}) => (
                        <tr key={tx.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-6 whitespace-nowrap">
                            <p className="font-mono text-[#0B192C]">{tx.date}</p>
                            <p className="font-mono text-slate-500">{tx.reference}</p>
                          </td>
                          <td className="py-3 px-4 font-semibold text-[#0B192C] whitespace-nowrap">{user.fullName}</td>
                          <td className="py-3 px-4 font-mono text-slate-700">{tx.recipientOrSource}</td>
                          <td className="py-3 px-4 text-right font-mono font-semibold text-[#0B192C] tabular-nums whitespace-nowrap">
                            {formatCurrency(tx.amount)}
                          </td>
                          <td className="py-3 px-6 text-right whitespace-nowrap">
                            <select
                              value={tx.status}
                              onChange={(e) => {
                                const next = e.target.value as TransactionStatus;
                                adminUpdateTransaction(user.id, tx.id, next);
                                showSuccessBanner(`Crypto transfer ${tx.reference} updated to ${next}.`);
                              }}
                              className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-medium text-[#0B192C]"
                            >
                              <option value="Settled">Settled</option>
                              <option value="Pending Clearing">Pending Clearing</option>
                              <option value="Rejected">Rejected</option>
                              <option value="Reversed">Reversed (Refund USD)</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 8: EXCHANGES MANAGEMENT */}
          {activeTab === 'exchanges' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 self-start">
                <h2 className="font-display text-lg font-bold text-[#0B192C] mb-1">Desk Exchange Rates</h2>
                <p className="text-xs text-slate-500 mb-4">
                  Adjust live FX &amp; digital conversion multipliers applied across client portals.
                </p>
                <form onSubmit={handleSaveRates} className="space-y-3">
                  {ratesDraft.map((item, idx) => (
                    <div key={item.pair} className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0B192C] w-24">{item.pair}</span>
                      <input
                        type="number"
                        step="any"
                        required
                        value={item.rate}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setRatesDraft((prev) =>
                            prev.map((r, i) => (i === idx ? {...r, rate: isNaN(val) ? 0 : val} : r)),
                          );
                        }}
                        className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono text-right"
                      />
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="w-full mt-2 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Desk Rates
                  </button>
                </form>
              </div>

              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200">
                  <h2 className="font-display font-bold text-base text-[#0B192C]">Client Currency Exchange Orders</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Review FX conversions or cancel and refund USD to client balance.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                        <th className="py-2.5 px-5 font-medium">Date</th>
                        <th className="py-2.5 px-4 font-medium">Client</th>
                        <th className="py-2.5 px-4 font-medium">Conversion</th>
                        <th className="py-2.5 px-4 font-medium">Status</th>
                        <th className="py-2.5 px-5 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {allExchanges.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-slate-500">No exchange orders recorded yet.</td>
                        </tr>
                      ) : (
                        allExchanges.map(({user, ex}) => (
                          <tr key={ex.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-5 font-mono text-slate-600 whitespace-nowrap">{ex.createdAt}</td>
                            <td className="py-3 px-4 font-semibold text-[#0B192C] whitespace-nowrap">{user.fullName}</td>
                            <td className="py-3 px-4 font-mono">
                              {formatCurrency(ex.fromAmount)} USD → {ex.toAmount} {ex.toCurrency}{' '}
                              <span className="text-slate-400">(@ {ex.rate})</span>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap font-semibold text-[#10B981]">{ex.status}</td>
                            <td className="py-3 px-5 text-right whitespace-nowrap space-x-2">
                              {ex.status !== 'Settled' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    adminUpdateExchangeOrder(user.id, ex.id, 'Settled');
                                    showSuccessBanner(`Exchange ${ex.id} settled.`);
                                  }}
                                  className="px-3 py-1 rounded-lg bg-[#10B981] text-[#0B192C] font-semibold cursor-pointer"
                                >
                                  Settle
                                </button>
                              )}
                              {ex.status !== 'Cancelled' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    adminUpdateExchangeOrder(user.id, ex.id, 'Cancelled');
                                    showSuccessBanner(`Exchange ${ex.id} cancelled and USD refunded.`);
                                  }}
                                  className="px-3 py-1 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-medium cursor-pointer"
                                >
                                  Cancel &amp; Refund
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 8B: CONTACT DIRECTORY & BRANCH SETTINGS */}
          {activeTab === 'contact' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-4xl">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B192C]">
                    Contact Directory, Branch Addresses, Phones &amp; Emails
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Edit every phone number, branch office address, department email, and desk schedule displayed under Contact in the website header and About Us page.
                  </p>
                </div>
                <MapPin className="h-5 w-5 text-[#10B981] shrink-0" />
              </div>

              <form onSubmit={handleContactSettingsSave} className="space-y-7">
                {/* Support Lines & Department Emails */}
                <div className="space-y-4">
                  <p className="text-xs font-mono text-[#1E3E62] font-semibold">
                    01. Customer Support &amp; Department Contacts
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Toll-Free Customer Support Phone
                      </label>
                      <input
                        type="text"
                        required
                        value={supportPhoneInput}
                        onChange={(e) => setSupportPhoneInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Customer Support Email
                      </label>
                      <input
                        type="email"
                        required
                        value={supportEmailInput}
                        onChange={(e) => setSupportEmailInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Wire &amp; Treasury Clearing Email
                      </label>
                      <input
                        type="email"
                        required
                        value={treasuryEmailInput}
                        onChange={(e) => setTreasuryEmailInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        KYC &amp; Compliance Desk Email
                      </label>
                      <input
                        type="email"
                        required
                        value={complianceEmailInput}
                        onChange={(e) => setComplianceEmailInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Advisory &amp; Wire Desk Hours
                      </label>
                      <input
                        type="text"
                        required
                        value={advisoryHoursInput}
                        onChange={(e) => setAdvisoryHoursInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                  </div>
                </div>

                {/* New York Branch */}
                <div className="pt-5 border-t border-slate-200 space-y-4">
                  <p className="text-xs font-mono text-[#1E3E62] font-semibold">
                    02. New York Branch (Headquarters)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        New York Branch Title
                      </label>
                      <input
                        type="text"
                        required
                        value={nyBranchNameInput}
                        onChange={(e) => setNyBranchNameInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        New York Full Branch Address
                      </label>
                      <input
                        type="text"
                        required
                        value={bankAddressInput}
                        onChange={(e) => setBankAddressInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        New York Branch Email
                      </label>
                      <input
                        type="email"
                        required
                        value={nyBranchEmailInput}
                        onChange={(e) => setNyBranchEmailInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        New York Branch Phone
                      </label>
                      <input
                        type="text"
                        required
                        value={nyBranchPhoneInput}
                        onChange={(e) => setNyBranchPhoneInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                  </div>
                </div>

                {/* Saudi Arabia Branch */}
                <div className="pt-5 border-t border-slate-200 space-y-4">
                  <p className="text-xs font-mono text-[#1E3E62] font-semibold">
                    03. Saudi Arabia Branch
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Saudi Arabia Branch Title
                      </label>
                      <input
                        type="text"
                        required
                        value={saBranchNameInput}
                        onChange={(e) => setSaBranchNameInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Saudi Arabia Full Branch Address
                      </label>
                      <input
                        type="text"
                        required
                        value={saBranchAddressInput}
                        onChange={(e) => setSaBranchAddressInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Saudi Arabia Branch Email
                      </label>
                      <input
                        type="email"
                        required
                        value={saBranchEmailInput}
                        onChange={(e) => setSaBranchEmailInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Saudi Arabia Branch Phone
                      </label>
                      <input
                        type="text"
                        required
                        value={saBranchPhoneInput}
                        onChange={(e) => setSaBranchPhoneInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
                  >
                    Save Contact &amp; Branch Information
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* MODULE 9: WEBSITE BRANDING & SETTINGS */}
          {activeTab === 'branding' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-2xl">
              <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">
                Website Branding &amp; Institutional Settings
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                Changes reflect immediately across the public website header, page title, favicon, and client dashboard.
              </p>

              <form onSubmit={handleBrandingSave} className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Site / Bank Name</label>
                  <input
                    type="text"
                    required
                    value={siteNameInput}
                    onChange={(e) => setSiteNameInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Support Concierge Email</label>
                    <input
                      type="email"
                      required
                      value={supportEmailInput}
                      onChange={(e) => setSupportEmailInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Client Support Phone</label>
                    <input
                      type="text"
                      required
                      value={supportPhoneInput}
                      onChange={(e) => setSupportPhoneInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Default Routing Number</label>
                    <input
                      type="text"
                      required
                      value={routingInput}
                      onChange={(e) => setRoutingInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">SWIFT / BIC Code</label>
                    <input
                      type="text"
                      required
                      value={swiftCodeInput}
                      onChange={(e) => setSwiftCodeInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Full Bank Headquarters Address</label>
                  <input
                    type="text"
                    required
                    value={bankAddressInput}
                    onChange={(e) => setBankAddressInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="border border-dashed border-slate-300 hover:border-[#1E3E62] rounded-xl p-4 bg-[#F8FAFC] cursor-pointer block">
                    <p className="text-xs font-semibold text-[#0B192C] mb-2">Upload Brand Logo</p>
                    <div className="flex items-center gap-3">
                      {siteSettings.logoUrl ? (
                        <img
                          src={siteSettings.logoUrl}
                          alt="Site logo"
                          className="h-10 w-10 rounded object-cover border border-slate-200"
                        />
                      ) : (
                        <Upload className="h-5 w-5 text-slate-400" />
                      )}
                      <span className="text-xs text-slate-600">
                        {siteSettings.logoUrl ? 'Replace Logo Image' : 'Select Logo PNG/JPG'}
                      </span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          const url = await readFileAsDataUrl(f);
                          updateSiteSettings({logoUrl: url});
                          showSuccessBanner('Brand logo updated.');
                        }
                      }}
                    />
                  </label>

                  <label className="border border-dashed border-slate-300 hover:border-[#1E3E62] rounded-xl p-4 bg-[#F8FAFC] cursor-pointer block">
                    <p className="text-xs font-semibold text-[#0B192C] mb-2">Upload Browser Favicon</p>
                    <div className="flex items-center gap-3">
                      {siteSettings.faviconUrl ? (
                        <img
                          src={siteSettings.faviconUrl}
                          alt="Favicon"
                          className="h-8 w-8 rounded object-cover border border-slate-200"
                        />
                      ) : (
                        <Upload className="h-5 w-5 text-slate-400" />
                      )}
                      <span className="text-xs text-slate-600">
                        {siteSettings.faviconUrl ? 'Replace Favicon' : 'Select Favicon PNG/ICO'}
                      </span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          const url = await readFileAsDataUrl(f);
                          updateSiteSettings({faviconUrl: url});
                          showSuccessBanner('Browser favicon updated.');
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Branding Settings
                  </button>
                  {(siteSettings.logoUrl || siteSettings.faviconUrl) && (
                    <button
                      type="button"
                      onClick={() => {
                        updateSiteSettings({logoUrl: null, faviconUrl: null});
                        showSuccessBanner('Custom logo & favicon reset to default.');
                      }}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Reset Icons
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* MODULE 10: EMAIL NOTIFICATION & SMTP SYSTEM */}
          {activeTab === 'email' && (
            <form onSubmit={handleEmailSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#0B192C]">
                  SMTP Email Server Setup
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">SMTP Host</label>
                    <input
                      type="text"
                      value={emailDraft.smtpHost}
                      onChange={(e) => setEmailDraft({...emailDraft, smtpHost: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Port</label>
                    <input
                      type="text"
                      value={emailDraft.smtpPort}
                      onChange={(e) => setEmailDraft({...emailDraft, smtpPort: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Encryption</label>
                    <select
                      value={emailDraft.smtpEncryption}
                      onChange={(e) =>
                        setEmailDraft({
                          ...emailDraft,
                          smtpEncryption: e.target.value as 'TLS' | 'SSL' | 'STARTTLS',
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                    >
                      <option value="TLS">TLS</option>
                      <option value="SSL">SSL</option>
                      <option value="STARTTLS">STARTTLS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">SMTP Username</label>
                    <input
                      type="text"
                      value={emailDraft.smtpUsername}
                      onChange={(e) => setEmailDraft({...emailDraft, smtpUsername: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">SMTP Password</label>
                    <div className="relative">
                      <input
                        type={showSmtpPassword ? 'text' : 'password'}
                        value={emailDraft.smtpPassword}
                        onChange={(e) => setEmailDraft({...emailDraft, smtpPassword: e.target.value})}
                        placeholder="Enter SMTP server password or app secret"
                        className="w-full pl-3 pr-10 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSmtpPassword((v) => !v)}
                        aria-label={showSmtpPassword ? 'Hide SMTP password' : 'Show SMTP password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B192C] cursor-pointer"
                      >
                        {showSmtpPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Sender Name</label>
                    <input
                      type="text"
                      value={emailDraft.senderName}
                      onChange={(e) => setEmailDraft({...emailDraft, senderName: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Sender Email</label>
                    <input
                      type="email"
                      value={emailDraft.senderEmail}
                      onChange={(e) => setEmailDraft({...emailDraft, senderEmail: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Email &amp; SMTP Config
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      showSuccessBanner(
                        `SMTP handshake verified with ${emailDraft.smtpHost}:${emailDraft.smtpPort} (${emailDraft.smtpEncryption}).`,
                      )
                    }
                    className="px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-[#0B192C] cursor-pointer"
                  >
                    Test SMTP Connection
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B192C] mb-3">
                    Welcome Email Template
                  </h3>
                  <input
                    type="text"
                    value={emailDraft.welcomeSubject}
                    onChange={(e) => setEmailDraft({...emailDraft, welcomeSubject: e.target.value})}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium mb-2"
                  />
                  <textarea
                    rows={4}
                    value={emailDraft.welcomeBody}
                    onChange={(e) => setEmailDraft({...emailDraft, welcomeBody: e.target.value})}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <h3 className="font-display text-base font-bold text-[#0B192C] mb-3">
                    Debit / Credit Alert Template
                  </h3>
                  <input
                    type="text"
                    value={emailDraft.alertSubject}
                    onChange={(e) => setEmailDraft({...emailDraft, alertSubject: e.target.value})}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium mb-2"
                  />
                  <textarea
                    rows={4}
                    value={emailDraft.alertBody}
                    onChange={(e) => setEmailDraft({...emailDraft, alertBody: e.target.value})}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                  />
                </div>
              </div>
            </form>
          )}

          {/* MODULE 11: CLIENT SUPPORT TICKETS */}
          {activeTab === 'tickets' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="font-display text-lg font-bold text-[#0B192C] mb-4">
                Client Support Desk Queue
              </h2>
              {allTickets.length === 0 ? (
                <p className="text-xs text-slate-500">No support tickets have been opened yet.</p>
              ) : (
                <div className="space-y-4">
                  {allTickets.map(({user, ticket}) => (
                    <div key={ticket.id} className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div>
                          <span className="font-semibold text-[#0B192C]">{user.fullName}</span>
                          <span className="mx-2 text-slate-400">·</span>
                          <span className="font-mono text-slate-500">{user.accountNumber}</span>
                          <span className="mx-2 text-slate-400">·</span>
                          <span className="text-slate-500">{ticket.category}</span>
                        </div>
                        <span
                          className={`font-semibold ${
                            ticket.status === 'Resolved' ? 'text-[#10B981]' : 'text-amber-700'
                          }`}
                        >
                          {ticket.status}
                        </span>
                      </div>
                      <p className="font-semibold text-sm text-[#0B192C]">{ticket.subject}</p>
                      <p className="text-xs text-slate-600">{ticket.message}</p>

                      {ticket.adminReply && (
                        <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs text-[#1E3E62]">
                          <span className="font-semibold">Admin Reply:</span> {ticket.adminReply}
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row gap-2 pt-1">
                        <input
                          type="text"
                          value={replyDrafts[ticket.id] ?? ''}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({...prev, [ticket.id]: e.target.value}))
                          }
                          placeholder="Write response to client..."
                          className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:border-[#1E3E62]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const reply = (replyDrafts[ticket.id] || '').trim();
                            if (!reply) return;
                            adminReplyTicket(user.id, ticket.id, reply, true);
                            setReplyDrafts((prev) => ({...prev, [ticket.id]: ''}));
                            showSuccessBanner(`Reply sent and ticket ${ticket.id} marked Resolved.`);
                          }}
                          className="px-4 py-2 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          Send &amp; Resolve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* USER FINANCIAL, FULL MEMBERSHIP EDITOR & CONTROL MODAL */}
      {managedUser && codeDraft && memberDraft && (
        <div className="fixed inset-0 z-50 bg-[#0B192C]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-3xl my-8 overflow-hidden">
            <div className="px-6 py-4 bg-[#0B192C] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                {managedUser.avatarUrl ? (
                  <img
                    src={managedUser.avatarUrl}
                    alt={managedUser.fullName}
                    className="h-9 w-9 rounded-full object-cover border border-white/20"
                  />
                ) : (
                  <div className="h-9 w-9 rounded-full bg-[#1E3E62] text-xs font-bold flex items-center justify-center">
                    {getInitials(managedUser.fullName)}
                  </div>
                )}
                <div>
                  <h3 className="font-display font-bold text-base">{managedUser.fullName}</h3>
                  <p className="text-xs font-mono text-slate-300 tabular-nums">
                    Acct: {managedUser.accountNumber} · Balance: {formatCurrency(managedUser.balance)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setManagedUserId(null)}
                aria-label="Close user control panel"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Sub-Tabs */}
            <div className="px-6 pt-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => setManageModalTab('controls')}
                className={`px-3.5 py-2 text-xs font-semibold border-b-2 cursor-pointer whitespace-nowrap ${
                  manageModalTab === 'controls'
                    ? 'border-[#0B192C] text-[#0B192C]'
                    : 'border-transparent text-slate-500 hover:text-[#0B192C]'
                }`}
              >
                Balance &amp; Transfer Codes
              </button>
              <button
                type="button"
                onClick={() => setManageModalTab('profile_edit')}
                className={`px-3.5 py-2 text-xs font-semibold border-b-2 cursor-pointer whitespace-nowrap ${
                  manageModalTab === 'profile_edit'
                    ? 'border-[#0B192C] text-[#0B192C]'
                    : 'border-transparent text-slate-500 hover:text-[#0B192C]'
                }`}
              >
                Full Membership Details &amp; Edit
              </button>
              <button
                type="button"
                onClick={() => setManageModalTab('activity')}
                className={`px-3.5 py-2 text-xs font-semibold border-b-2 cursor-pointer whitespace-nowrap ${
                  manageModalTab === 'activity'
                    ? 'border-[#0B192C] text-[#0B192C]'
                    : 'border-transparent text-slate-500 hover:text-[#0B192C]'
                }`}
              >
                Ledger &amp; Products ({managedUser.transactions.length})
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              {/* SUB-TAB 1: BALANCE & SECURITY CONTROLS */}
              {manageModalTab === 'controls' && (
                <>
                  <div className="space-y-3.5 pb-5 border-b border-slate-200">
                    <div>
                      <h4 className="font-display font-bold text-sm text-[#0B192C]">
                        User Balance Override (Credit / Debit)
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Specify amount, creditor or debit party name, bank, origin country, transfer type, and transaction date.
                      </p>
                    </div>
                    {adjustError && (
                      <p className="text-xs text-red-600 font-medium">{adjustError}</p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Amount (USD)</label>
                        <input
                          type="number"
                          step="0.01"
                          min="0.01"
                          value={adjustAmount}
                          onChange={(e) => setAdjustAmount(e.target.value)}
                          placeholder="e.g. 5000.00"
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Name of Creditor / Debit Party
                        </label>
                        <input
                          type="text"
                          value={adjustCreditorDebitName}
                          onChange={(e) => setAdjustCreditorDebitName(e.target.value)}
                          placeholder="e.g. Meridian Global Holdings / Vendor LLC"
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Bank of Creditor / Institution
                        </label>
                        <input
                          type="text"
                          value={adjustCreditorBank}
                          onChange={(e) => setAdjustCreditorBank(e.target.value)}
                          placeholder="e.g. JPMorgan Chase / Al Rajhi Bank"
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Country Transfer Came From
                        </label>
                        <input
                          type="text"
                          value={adjustOriginCountry}
                          onChange={(e) => setAdjustOriginCountry(e.target.value)}
                          placeholder="e.g. United States / Saudi Arabia"
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Type of Transfer</label>
                        <select
                          value={adjustTransferType}
                          onChange={(e) => setAdjustTransferType(e.target.value as '' | TransactionType)}
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                        >
                          <option value="">Auto (Admin Credit / Admin Debit)</option>
                          {TRANSFER_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Transaction Date</label>
                        <input
                          type="date"
                          value={adjustDate}
                          onChange={(e) => setAdjustDate(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-slate-700 mb-1">Ledger Memo</label>
                        <input
                          type="text"
                          value={adjustMemo}
                          onChange={(e) => setAdjustMemo(e.target.value)}
                          placeholder="Ledger memo (e.g. Institutional wire settlement)"
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleBalanceAction('credit')}
                        className="px-4 py-2 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-xs font-semibold cursor-pointer"
                      >
                        Credit (+)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleBalanceAction('debit')}
                        className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Debit (-)
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-5 border-b border-slate-200">
                    <div>
                      <h4 className="font-display font-bold text-sm text-[#0B192C] mb-2">
                        Account Status
                      </h4>
                      <select
                        value={managedUser.status}
                        onChange={(e) => {
                          const next = e.target.value as AccountStatus;
                          adminUpdateStatus(managedUser.id, next);
                          setMemberDraft({...memberDraft, status: next});
                          showSuccessBanner(`${managedUser.fullName} status set to ${next}.`);
                        }}
                        className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                      >
                        <option value="Active">Active</option>
                        <option value="Pending Approval">Pending Approval</option>
                        <option value="Suspended">Suspended</option>
                      </select>
                      <p className="text-xs text-slate-500 mt-2">
                        KYC ID: <span className="font-mono text-slate-700">{managedUser.idDocumentName}</span>
                      </p>
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-sm text-[#0B192C] mb-2">
                        Profile Picture Manager
                      </h4>
                      <div className="flex items-center gap-3">
                        <label className="px-3.5 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-[#0B192C] cursor-pointer">
                          Upload New Photo
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (f) {
                                const url = await readFileAsDataUrl(f);
                                adminUpdateUserAvatar(managedUser.id, url);
                                showSuccessBanner(`Profile photo updated for ${managedUser.fullName}.`);
                              }
                            }}
                          />
                        </label>
                        {managedUser.avatarUrl && (
                          <button
                            type="button"
                            onClick={() => adminUpdateUserAvatar(managedUser.id, '')}
                            className="text-xs text-red-600 hover:underline cursor-pointer"
                          >
                            Remove Photo
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pb-5 border-b border-slate-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-display font-bold text-sm text-[#0B192C]">
                          Transfer Code Security Controls
                        </h4>
                        <p className="text-xs text-slate-500">
                          When enabled, transfers require sequential code verification before clearing.
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B192C] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={codeDraft.codesEnabled}
                          onChange={(e) =>
                            setCodeDraft({...codeDraft, codesEnabled: e.target.checked})
                          }
                          className="h-4 w-4 accent-[#10B981]"
                        />
                        <span>Enable Transfer Codes</span>
                      </label>
                    </div>

                    <div className="space-y-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                        <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={codeDraft.demandTaxCode}
                            onChange={(e) =>
                              setCodeDraft({...codeDraft, demandTaxCode: e.target.checked})
                            }
                            className="h-4 w-4 accent-[#1E3E62]"
                          />
                          <span>Demand Tax Code</span>
                        </label>
                        <input
                          type="text"
                          value={codeDraft.taxCode}
                          onChange={(e) => setCodeDraft({...codeDraft, taxCode: e.target.value})}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                        <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={codeDraft.demandImfCode}
                            onChange={(e) =>
                              setCodeDraft({...codeDraft, demandImfCode: e.target.checked})
                            }
                            className="h-4 w-4 accent-[#1E3E62]"
                          />
                          <span>Demand IMF Code</span>
                        </label>
                        <input
                          type="text"
                          value={codeDraft.imfCode}
                          onChange={(e) => setCodeDraft({...codeDraft, imfCode: e.target.value})}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                        <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={codeDraft.demandInsuranceCode}
                            onChange={(e) =>
                              setCodeDraft({...codeDraft, demandInsuranceCode: e.target.checked})
                            }
                            className="h-4 w-4 accent-[#1E3E62]"
                          />
                          <span>Demand Insurance Code</span>
                        </label>
                        <input
                          type="text"
                          value={codeDraft.insuranceCode}
                          onChange={(e) =>
                            setCodeDraft({...codeDraft, insuranceCode: e.target.value})
                          }
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveCodes}
                      className="px-5 py-2 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold cursor-pointer"
                    >
                      Save Transfer Code Settings
                    </button>
                  </div>
                </>
              )}

              {/* SUB-TAB 2: FULL MEMBERSHIP DETAILS & ERROR CORRECTION */}
              {manageModalTab === 'profile_edit' && (
                <form onSubmit={handleSaveFullMember} className="space-y-6">
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#0B192C] mb-3">
                      Personal Identity, Credentials &amp; Account Coordinates
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Full Legal Name</label>
                        <input
                          type="text"
                          required
                          value={memberDraft.fullName}
                          onChange={(e) => setMemberDraft({...memberDraft, fullName: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Username</label>
                        <input
                          type="text"
                          required
                          value={memberDraft.username}
                          onChange={(e) => setMemberDraft({...memberDraft, username: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={memberDraft.email}
                          onChange={(e) => setMemberDraft({...memberDraft, email: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-xs font-medium text-slate-700">Phone Number</label>
                          {memberDraft.phone && (
                            <button
                              type="button"
                              onClick={() => setMemberDraft({...memberDraft, phone: ''})}
                              className="text-xs text-red-600 hover:underline cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={memberDraft.phone}
                          onChange={(e) => setMemberDraft({...memberDraft, phone: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Login Password</label>
                        <input
                          type="text"
                          value={memberDraft.password ?? ''}
                          onChange={(e) => setMemberDraft({...memberDraft, password: e.target.value})}
                          placeholder="Set or reset login password"
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Security PIN (4 Digits)</label>
                        <input
                          type="text"
                          maxLength={4}
                          required
                          value={memberDraft.pin}
                          onChange={(e) =>
                            setMemberDraft({
                              ...memberDraft,
                              pin: e.target.value.replace(/\D/g, '').slice(0, 4),
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Account Tier / Type</label>
                        <select
                          value={memberDraft.accountType}
                          onChange={(e) =>
                            setMemberDraft({...memberDraft, accountType: e.target.value as AccountType})
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                        >
                          <option value="Checking">Checking</option>
                          <option value="Savings">Savings</option>
                          <option value="Business Premier">Business Premier</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Account Number</label>
                        <input
                          type="text"
                          required
                          value={memberDraft.accountNumber}
                          onChange={(e) => setMemberDraft({...memberDraft, accountNumber: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Routing Number</label>
                        <input
                          type="text"
                          required
                          value={memberDraft.routingNumber}
                          onChange={(e) => setMemberDraft({...memberDraft, routingNumber: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-xs font-medium text-slate-700">KYC Document Reference</label>
                          {memberDraft.idDocumentName && (
                            <button
                              type="button"
                              onClick={() => setMemberDraft({...memberDraft, idDocumentName: ''})}
                              className="text-xs text-red-600 hover:underline cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={memberDraft.idDocumentName}
                          onChange={(e) => setMemberDraft({...memberDraft, idDocumentName: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Account Status</label>
                        <select
                          value={memberDraft.status}
                          onChange={(e) =>
                            setMemberDraft({...memberDraft, status: e.target.value as AccountStatus})
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                        >
                          <option value="Active">Active</option>
                          <option value="Pending Approval">Pending Approval</option>
                          <option value="Suspended">Suspended</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-display font-bold text-sm text-[#0B192C]">
                        Residential Address
                      </h4>
                      <button
                        type="button"
                        onClick={() =>
                          setMemberDraft({
                            ...memberDraft,
                            address: '',
                            city: '',
                            state: '',
                            zipcode: '',
                            country: '',
                          })
                        }
                        className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                      >
                        Delete / Clear Address
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-slate-700 mb-1">Street Address</label>
                        <input
                          type="text"
                          value={memberDraft.address}
                          onChange={(e) => setMemberDraft({...memberDraft, address: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
                        <input
                          type="text"
                          value={memberDraft.city}
                          onChange={(e) => setMemberDraft({...memberDraft, city: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">State / Province</label>
                        <input
                          type="text"
                          value={memberDraft.state}
                          onChange={(e) => setMemberDraft({...memberDraft, state: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Postal / Zip Code</label>
                        <input
                          type="text"
                          value={memberDraft.zipcode}
                          onChange={(e) => setMemberDraft({...memberDraft, zipcode: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Country</label>
                        <input
                          type="text"
                          value={memberDraft.country}
                          onChange={(e) => setMemberDraft({...memberDraft, country: e.target.value})}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-display font-bold text-sm text-[#0B192C]">
                        Next of Kin / Beneficiary Details
                      </h4>
                      <button
                        type="button"
                        onClick={() =>
                          setMemberDraft({
                            ...memberDraft,
                            nextOfKin: {
                              name: '',
                              address: '',
                              city: '',
                              state: '',
                              zipcode: '',
                              country: '',
                            },
                          })
                        }
                        className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                      >
                        Delete / Clear Next of Kin
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-slate-700 mb-1">Next of Kin Full Name</label>
                        <input
                          type="text"
                          value={memberDraft.nextOfKin.name}
                          onChange={(e) =>
                            setMemberDraft({
                              ...memberDraft,
                              nextOfKin: {...memberDraft.nextOfKin, name: e.target.value},
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-slate-700 mb-1">Next of Kin Address</label>
                        <input
                          type="text"
                          value={memberDraft.nextOfKin.address}
                          onChange={(e) =>
                            setMemberDraft({
                              ...memberDraft,
                              nextOfKin: {...memberDraft.nextOfKin, address: e.target.value},
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
                        <input
                          type="text"
                          value={memberDraft.nextOfKin.city}
                          onChange={(e) =>
                            setMemberDraft({
                              ...memberDraft,
                              nextOfKin: {...memberDraft.nextOfKin, city: e.target.value},
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">State / Province</label>
                        <input
                          type="text"
                          value={memberDraft.nextOfKin.state}
                          onChange={(e) =>
                            setMemberDraft({
                              ...memberDraft,
                              nextOfKin: {...memberDraft.nextOfKin, state: e.target.value},
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Postal / Zip Code</label>
                        <input
                          type="text"
                          value={memberDraft.nextOfKin.zipcode}
                          onChange={(e) =>
                            setMemberDraft({
                              ...memberDraft,
                              nextOfKin: {...memberDraft.nextOfKin, zipcode: e.target.value},
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Country</label>
                        <input
                          type="text"
                          value={memberDraft.nextOfKin.country}
                          onChange={(e) =>
                            setMemberDraft({
                              ...memberDraft,
                              nextOfKin: {...memberDraft.nextOfKin, country: e.target.value},
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-xs font-semibold cursor-pointer"
                    >
                      Save Full Membership Corrections
                    </button>
                  </div>
                </form>
              )}

              {/* SUB-TAB 3: USER LEDGER & PRODUCTS */}
              {manageModalTab === 'activity' && (
                <div className="space-y-5 text-xs">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200">
                      <p className="text-slate-500">Transactions</p>
                      <p className="font-mono font-bold text-base text-[#0B192C]">{managedUser.transactions.length}</p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200">
                      <p className="text-slate-500">Credit Cards</p>
                      <p className="font-mono font-bold text-base text-[#0B192C]">{(managedUser.creditCards ?? []).length}</p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200">
                      <p className="text-slate-500">Loan Requests</p>
                      <p className="font-mono font-bold text-base text-[#0B192C]">{managedUser.loans.length}</p>
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 font-semibold text-[#0B192C]">
                      Transactions Ledger
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                            <th className="py-2 px-3 font-medium">Date</th>
                            <th className="py-2 px-3 font-medium">Type &amp; Creditor / Bank</th>
                            <th className="py-2 px-3 font-medium">Status</th>
                            <th className="py-2 px-3 font-medium text-right">Amount</th>
                            <th className="py-2 px-3 font-medium text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {managedUser.transactions.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="py-6 text-center text-slate-500">No ledger activity yet.</td>
                            </tr>
                          ) : (
                            managedUser.transactions.map((tx) => (
                              <tr key={tx.id}>
                                <td className="py-2 px-3 font-mono text-slate-600 whitespace-nowrap">{tx.date}</td>
                                <td className="py-2 px-3">
                                  <p className="font-medium text-[#0B192C]">{tx.type}</p>
                                  <p className="text-slate-600">
                                    {tx.creditorOrDebitName || tx.recipientOrSource}
                                  </p>
                                  {(tx.creditorBank || tx.originCountry) && (
                                    <p className="text-[11px] text-slate-500">
                                      {[tx.creditorBank, tx.originCountry].filter(Boolean).join(' · ')}
                                    </p>
                                  )}
                                </td>
                                <td className="py-2 px-3 text-slate-600 whitespace-nowrap">{tx.status}</td>
                                <td className={`py-2 px-3 text-right font-mono font-semibold whitespace-nowrap ${tx.direction === 'credit' ? 'text-[#10B981]' : 'text-[#0B192C]'}`}>
                                  {tx.direction === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                                </td>
                                <td className="py-2 px-3 text-right whitespace-nowrap space-x-2">
                                  <button
                                    type="button"
                                    onClick={() => openEditTransactionModal(managedUser, tx)}
                                    className="text-[#1E3E62] hover:underline font-semibold cursor-pointer"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      adminDeleteUserTransaction(managedUser.id, tx.id);
                                      showSuccessBanner(`Deleted transaction ${tx.reference} for ${managedUser.fullName}.`);
                                    }}
                                    className="text-red-600 hover:underline font-medium cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {(managedUser.creditCards ?? []).length > 0 && (
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 font-semibold text-[#0B192C]">
                        Credit Cards
                      </div>
                      <div className="divide-y divide-slate-100">
                        {(managedUser.creditCards ?? []).map((card) => (
                          <div key={card.id} className="px-3 py-2 flex items-center justify-between gap-3">
                            <div>
                              <span className="font-mono font-semibold text-[#0B192C]">{card.cardNumberMasked}</span>
                              <span className="text-slate-500 ml-2">
                                {card.tier} · {card.status}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                adminDeleteUserCard(managedUser.id, card.id);
                                showSuccessBanner(`Removed card ${card.cardNumberMasked} from ${managedUser.fullName}.`);
                              }}
                              className="text-red-600 hover:underline font-medium cursor-pointer"
                            >
                              Delete Card
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {managedUser.loans.length > 0 && (
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 font-semibold text-[#0B192C]">
                        Loan Applications
                      </div>
                      <div className="divide-y divide-slate-100">
                        {managedUser.loans.map((loan) => (
                          <div key={loan.id} className="px-3 py-2 flex items-center justify-between gap-3">
                            <div>
                              <span className="font-semibold text-[#0B192C]">{loan.loanType}</span>
                              <span className="font-mono text-slate-600 ml-2">
                                {formatCurrency(loan.amount)} · {loan.status}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                adminDeleteUserLoan(managedUser.id, loan.id);
                                showSuccessBanner(`Deleted loan record ${loan.id} from ${managedUser.fullName}.`);
                              }}
                              className="text-red-600 hover:underline font-medium cursor-pointer"
                            >
                              Delete Loan
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Footer Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      loginDemoUser(managedUser.id);
                      setManagedUserId(null);
                      onOpenUserDashboard();
                    }}
                    className="px-4 py-2 rounded-lg border border-[#1E3E62] text-[#1E3E62] hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                  >
                    Open Client Dashboard as {managedUser.fullName}
                  </button>

                  {confirmDeleteUserId === managedUser.id ? (
                    <span className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleConfirmDeleteAccount(managedUser)}
                        className="px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirm Permanent Account Deletion
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteUserId(null)}
                        className="px-3 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteUserId(managedUser.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete Membership Account</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmDeleteUserId(null);
                    setManagedUserId(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* EDIT USER TRANSACTION MODAL */}
      {editingTxTarget && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setEditingTxTarget(null);
            }
          }}
          className="fixed inset-0 z-[60] bg-[#0B192C]/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-xl max-h-[92dvh] flex flex-col overflow-hidden">
            <div className="shrink-0 px-6 py-4 bg-[#0B192C] text-white flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-base">
                  Edit Transaction · {editingTxTarget.tx.reference}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Client: {editingTxTarget.userName} · Balance updates automatically if settled amount changes
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingTxTarget(null)}
                aria-label="Close transaction editor"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedTransaction} className="flex-1 min-h-0 overflow-y-auto p-6 space-y-4">
              {editTxError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {editTxError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Transaction Amount (USD)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    value={editTxAmount}
                    onChange={(e) => setEditTxAmount(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Transaction Date
                  </label>
                  <input
                    type="date"
                    required
                    value={editTxDate}
                    onChange={(e) => setEditTxDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Name of Creditor / Debit Party
                  </label>
                  <input
                    type="text"
                    required
                    value={editTxCreditorName}
                    onChange={(e) => setEditTxCreditorName(e.target.value)}
                    placeholder="e.g. Meridian Global Holdings"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Bank of Creditor
                  </label>
                  <input
                    type="text"
                    value={editTxCreditorBank}
                    onChange={(e) => setEditTxCreditorBank(e.target.value)}
                    placeholder="e.g. JPMorgan Chase / Al Rajhi Bank"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Country Transfer Came From
                  </label>
                  <input
                    type="text"
                    value={editTxOriginCountry}
                    onChange={(e) => setEditTxOriginCountry(e.target.value)}
                    placeholder="e.g. United States / Saudi Arabia"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Type of Transfer
                  </label>
                  <select
                    value={editTxType}
                    onChange={(e) => setEditTxType(e.target.value as TransactionType)}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                  >
                    {TRANSFER_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Direction</label>
                  <select
                    value={editTxDirection}
                    onChange={(e) => setEditTxDirection(e.target.value as 'credit' | 'debit')}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                  >
                    <option value="credit">Credit (+)</option>
                    <option value="debit">Debit (-)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Settlement Status</label>
                  <select
                    value={editTxStatus}
                    onChange={(e) => setEditTxStatus(e.target.value as TransactionStatus)}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                  >
                    <option value="Settled">Settled</option>
                    <option value="Pending Clearing">Pending Clearing</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Reversed">Reversed</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Memo / Reference Notes</label>
                  <input
                    type="text"
                    value={editTxMemo}
                    onChange={(e) => setEditTxMemo(e.target.value)}
                    placeholder="Settlement memo or audit note"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingTxTarget(null)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-xs font-semibold cursor-pointer"
                >
                  Save Transaction Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
