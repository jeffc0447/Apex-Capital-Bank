import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowLeftRight,
  Bitcoin,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileSpreadsheet,
  Globe,
  HelpCircle,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  Receipt,
  Repeat,
  Search,
  Send,
  Shield,
  Smartphone,
  Upload,
  Wallet,
  X,
} from 'lucide-react';
import {useBanking} from '../context/BankingContext';
import type {PendingTransferRequest, TransactionType} from '../types/banking';
import {formatCurrency, getInitials, readFileAsDataUrl} from '../utils/format';
import {TransferModalEngine} from './TransferModalEngine';

type DashboardTab =
  | 'overview'
  | 'transfers'
  | 'zelle'
  | 'cashapp'
  | 'check_deposit'
  | 'bill_pay'
  | 'loans'
  | 'cards'
  | 'exchange'
  | 'crypto'
  | 'statement'
  | 'security'
  | 'support';

interface UserDashboardProps {
  onGoHome: () => void;
  onLogout: () => void;
  onSwitchToAdmin: () => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  onGoHome,
  onLogout,
  onSwitchToAdmin,
}) => {
  const {
    activeUser,
    siteSettings,
    exchangeRates,
    executeTransfer,
    submitCheckDeposit,
    submitLoanApplication,
    submitCreditCardRequest,
    toggleUserCardFreeze,
    submitExchangeOrder,
    submitSupportTicket,
    updateUserProfile,
  } = useBanking();

  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [pendingTransfer, setPendingTransfer] = useState<PendingTransferRequest | null>(null);
  const [formError, setFormError] = useState('');
  const [formNotice, setFormNotice] = useState('');

  // Overview ledger filters
  const [txSearch, setTxSearch] = useState('');
  const [txFilter, setTxFilter] = useState<'all' | 'credit' | 'debit'>('all');

  // Transfers state (Local & International)
  const [transferMode, setTransferMode] = useState<'local' | 'international'>('local');
  const [trRecipient, setTrRecipient] = useState('');
  const [trBankName, setTrBankName] = useState('');
  const [trAccountOrIban, setTrAccountOrIban] = useState('');
  const [trRoutingOrSwift, setTrRoutingOrSwift] = useState('');
  const [trCountry, setTrCountry] = useState('United Kingdom');
  const [trAmount, setTrAmount] = useState('');
  const [trMemo, setTrMemo] = useState('');

  // Zelle state
  const [zelleRecipient, setZelleRecipient] = useState('');
  const [zelleAmount, setZelleAmount] = useState('');
  const [zelleMemo, setZelleMemo] = useState('');

  // Cash App state
  const [cashTag, setCashTag] = useState('');
  const [cashAmount, setCashAmount] = useState('');
  const [cashMemo, setCashMemo] = useState('');

  // Check Deposit state
  const [checkNumber, setCheckNumber] = useState('');
  const [checkBank, setCheckBank] = useState('');
  const [checkAmount, setCheckAmount] = useState('');
  const [checkFrontName, setCheckFrontName] = useState('');
  const [checkFrontPreview, setCheckFrontPreview] = useState('');
  const [checkBackName, setCheckBackName] = useState('');
  const [checkBackPreview, setCheckBackPreview] = useState('');

  // Bill Pay state
  const [billCategory, setBillCategory] = useState('Utilities');
  const [billPayee, setBillPayee] = useState('');
  const [billRef, setBillRef] = useState('');
  const [billAmount, setBillAmount] = useState('');

  // Loans state
  const [loanType, setLoanType] = useState<'Personal Loan' | 'Business Expansion' | 'Mortgage Bridge'>('Personal Loan');
  const [loanAmount, setLoanAmount] = useState('15000');
  const [loanTerm, setLoanTerm] = useState('36');
  const [loanIncome, setLoanIncome] = useState('85000');
  const [loanPurpose, setLoanPurpose] = useState('');

  // Crypto Pay state
  const [cryptoAsset, setCryptoAsset] = useState('USDC');
  const [cryptoNetwork, setCryptoNetwork] = useState('Ethereum (ERC-20)');
  const [cryptoAddress, setCryptoAddress] = useState('');
  const [cryptoAmount, setCryptoAmount] = useState('');

  // Security & Profile state
  const [profilePhone, setProfilePhone] = useState(activeUser?.phone || '');
  const [profileAddress, setProfileAddress] = useState(activeUser?.address || '');
  const [profileCity, setProfileCity] = useState(activeUser?.city || '');
  const [profileState, setProfileState] = useState(activeUser?.state || '');
  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');

  // Support state
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Transfers & Authorization');
  const [ticketPriority, setTicketPriority] = useState<'Normal' | 'Urgent'>('Normal');
  const [ticketMessage, setTicketMessage] = useState('');

  // Credit card request state
  const [cardTypeInput, setCardTypeInput] = useState<'Virtual' | 'Physical'>('Virtual');
  const [cardTierInput, setCardTierInput] = useState<'Apex Platinum' | 'Apex Black'>('Apex Platinum');
  const [cardLimitInput, setCardLimitInput] = useState('10000');

  // Currency Exchange & Live Rotation state
  const [fxTargetCurrency, setFxTargetCurrency] = useState('EUR');
  const [fxUsdAmount, setFxUsdAmount] = useState('500');
  const [fxRotationIndex, setFxRotationIndex] = useState(0);
  const [fxRotationPaused, setFxRotationPaused] = useState(false);

  useEffect(() => {
    if (fxRotationPaused || exchangeRates.length <= 1) return;
    const timer = window.setInterval(() => {
      setFxRotationIndex((prev) => (prev + 1) % exchangeRates.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [exchangeRates.length, fxRotationPaused]);

  const activeFxRate =
    exchangeRates.length > 0 ? exchangeRates[fxRotationIndex % exchangeRates.length] : null;
  const nextFxRate =
    exchangeRates.length > 1 ? exchangeRates[(fxRotationIndex + 1) % exchangeRates.length] : null;

  const filteredTransactions = useMemo(() => {
    if (!activeUser) return [];
    return activeUser.transactions.filter((tx) => {
      const matchesFilter = txFilter === 'all' || tx.direction === txFilter;
      const q = txSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        tx.recipientOrSource.toLowerCase().includes(q) ||
        (tx.creditorOrDebitName && tx.creditorOrDebitName.toLowerCase().includes(q)) ||
        (tx.creditorBank && tx.creditorBank.toLowerCase().includes(q)) ||
        (tx.originCountry && tx.originCountry.toLowerCase().includes(q)) ||
        tx.type.toLowerCase().includes(q) ||
        tx.reference.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [activeUser, txFilter, txSearch]);

  if (!activeUser) return null;

  const switchTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
    setFormError('');
    setFormNotice('');
  };

  const launchTransfer = (type: TransactionType, rawAmount: string, recipient: string, memo?: string) => {
    setFormError('');
    setFormNotice('');
    const amount = Number(rawAmount);
    if (isNaN(amount) || amount <= 0) {
      setFormError('Please enter a valid transfer amount greater than $0.00.');
      return;
    }
    if (amount > activeUser.balance) {
      setFormError(
        `Insufficient available balance (${formatCurrency(activeUser.balance)}). Please fund your account or credit balance from the Admin Portal.`,
      );
      return;
    }
    if (!recipient.trim()) {
      setFormError('Please specify a valid recipient.');
      return;
    }
    setPendingTransfer({
      type,
      amount,
      recipientOrSource: recipient.trim(),
      memo: memo?.trim(),
    });
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const type: TransactionType = transferMode === 'local' ? 'Local Transfer' : 'International Wire';
    const label =
      transferMode === 'local'
        ? `${trRecipient} (${trBankName})`
        : `${trRecipient} · ${trCountry} (${trRoutingOrSwift})`;
    launchTransfer(type, trAmount, label, trMemo);
  };

  const handleZelleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    launchTransfer('Zelle', zelleAmount, `Zelle: ${zelleRecipient}`, zelleMemo);
  };

  const handleCashAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedTag = cashTag.trim().startsWith('$') ? cashTag.trim() : `$${cashTag.trim()}`;
    launchTransfer('Cash App', cashAmount, `Cash App: ${formattedTag}`, cashMemo);
  };

  const handleBillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    launchTransfer('Bill Payment', billAmount, `${billPayee} (${billCategory} · ${billRef})`);
  };

  const handleCryptoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const shortAddr =
      cryptoAddress.length > 14
        ? `${cryptoAddress.slice(0, 8)}...${cryptoAddress.slice(-6)}`
        : cryptoAddress;
    launchTransfer('Crypto Pay', cryptoAmount, `${cryptoAsset} (${cryptoNetwork}) · ${shortAddr}`);
  };

  const handleCheckDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const amt = Number(checkAmount);
    if (isNaN(amt) || amt <= 0) {
      setFormError('Enter a valid check deposit amount.');
      return;
    }
    if (!checkFrontName || !checkBackName) {
      setFormError('Both Front and Back check images are required.');
      return;
    }
    submitCheckDeposit(checkNumber, checkBank, amt, checkFrontName, checkBackName);
    setCheckNumber('');
    setCheckBank('');
    setCheckAmount('');
    setCheckFrontName('');
    setCheckFrontPreview('');
    setCheckBackName('');
    setCheckBackPreview('');
    setFormNotice('Check submitted for clearing. Funds will appear in your ledger once verified.');
  };

  const handleLoanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const amt = Number(loanAmount);
    const term = Number(loanTerm);
    const inc = Number(loanIncome);
    if (isNaN(amt) || amt <= 0 || isNaN(term) || isNaN(inc)) {
      setFormError('Please provide valid numeric loan details.');
      return;
    }
    submitLoanApplication({
      loanType,
      amount: amt,
      termMonths: term,
      annualIncome: inc,
      purpose: loanPurpose.trim() || 'Working capital & personal liquidity',
    });
    setLoanPurpose('');
    setFormNotice('Loan application submitted and queued for underwriting review.');
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!ticketSubject.trim() || !ticketMessage.trim()) {
      setFormError('Please enter a subject and message for your support ticket.');
      return;
    }
    submitSupportTicket({
      subject: ticketSubject.trim(),
      category: ticketCategory,
      priority: ticketPriority,
      message: ticketMessage.trim(),
    });
    setTicketSubject('');
    setTicketMessage('');
    setFormNotice('Support ticket opened. Our client desk will respond shortly.');
  };

  const handleAvatarUpload = async (file: File) => {
    const dataUrl = await readFileAsDataUrl(file);
    updateUserProfile(activeUser.id, {avatarUrl: dataUrl});
    setFormNotice('Profile photograph updated.');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(activeUser.id, {
      phone: profilePhone,
      address: profileAddress,
      city: profileCity,
      state: profileState,
    });
    setFormNotice('Contact and residential details updated.');
  };

  const handlePinChange = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (currentPinInput !== activeUser.pin) {
      setFormError('Current 4-digit PIN does not match.');
      return;
    }
    if (!/^\d{4}$/.test(newPinInput)) {
      setFormError('New PIN must be exactly 4 digits.');
      return;
    }
    updateUserProfile(activeUser.id, {pin: newPinInput});
    setCurrentPinInput('');
    setNewPinInput('');
    setFormNotice('Security PIN updated successfully.');
  };

  const handleCardRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const lim = Number(cardLimitInput);
    if (isNaN(lim) || lim < 500) {
      setFormError('Minimum requested credit card limit is $500.00.');
      return;
    }
    submitCreditCardRequest(cardTypeInput, cardTierInput, lim);
    setFormNotice('Credit card request submitted and queued for underwriting issuance.');
  };

  const handleExchangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const amt = Number(fxUsdAmount);
    const res = submitExchangeOrder(fxTargetCurrency, amt);
    if (!res.ok) {
      setFormError(res.error || 'Exchange order could not be completed.');
      return;
    }
    setFxUsdAmount('');
    setFormNotice(`Converted ${formatCurrency(amt)} to ${fxTargetCurrency} at the live desk rate.`);
  };

  const navItems: {id: DashboardTab; label: string; icon: React.ReactNode}[] = [
    {id: 'overview', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" />},
    {id: 'transfers', label: 'Local & Intl Transfers', icon: <ArrowLeftRight className="h-4 w-4" />},
    {id: 'zelle', label: 'Zelle', icon: <Send className="h-4 w-4" />},
    {id: 'cashapp', label: 'Cash App', icon: <Smartphone className="h-4 w-4" />},
    {id: 'check_deposit', label: 'Check Deposit', icon: <Camera className="h-4 w-4" />},
    {id: 'bill_pay', label: 'Bill Pay', icon: <Receipt className="h-4 w-4" />},
    {id: 'loans', label: 'Loans', icon: <FileSpreadsheet className="h-4 w-4" />},
    {id: 'cards', label: 'Credit Cards', icon: <CreditCard className="h-4 w-4" />},
    {id: 'exchange', label: 'FX & Exchange', icon: <Repeat className="h-4 w-4" />},
    {id: 'crypto', label: 'Crypto Pay', icon: <Bitcoin className="h-4 w-4" />},
    {id: 'statement', label: 'Account Statement', icon: <Receipt className="h-4 w-4" />},
    {id: 'security', label: 'Profile & Security', icon: <Shield className="h-4 w-4" />},
    {id: 'support', label: 'Support', icon: <HelpCircle className="h-4 w-4" />},
  ];

  const activeNavLabel = navItems.find((i) => i.id === activeTab)?.label || 'Overview';

  // Estimated monthly payment for loan calculator
  const loanPrincipal = Number(loanAmount) || 0;
  const loanMonths = Math.max(1, Number(loanTerm) || 12);
  const monthlyRate = 0.064 / 12;
  const estimatedMonthly =
    loanPrincipal > 0
      ? (loanPrincipal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanMonths))
      : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-[#0B192C] text-white shrink-0 border-r border-slate-800">
        <button
          type="button"
          onClick={onGoHome}
          title="Return to Homepage"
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

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" aria-label="Dashboard Sidebar">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#1E3E62] text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className={active ? 'text-[#10B981]' : 'text-slate-400'}>{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={onSwitchToAdmin}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <Shield className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Open Admin Portal</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileNavOpen(false)} />
          <div className="relative w-64 bg-[#0B192C] text-white flex flex-col h-full z-10">
            <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
              <button
                type="button"
                onClick={onGoHome}
                className="font-display font-bold text-base text-left truncate hover:text-[#10B981] transition-colors cursor-pointer"
              >
                {siteSettings.siteName}
              </button>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="p-1.5 rounded text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                    activeTab === item.id ? 'bg-[#1E3E62] text-white' : 'text-slate-300'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
            <div className="p-3 border-t border-white/10 space-y-1">
              <button
                type="button"
                onClick={onSwitchToAdmin}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-300"
              >
                <Shield className="h-3.5 w-3.5 text-[#10B981]" />
                <span>Admin Portal</span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-300"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="text-sm text-slate-500 truncate">
              <span>Client Portal</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="font-semibold text-[#0B192C]">{activeNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2.5">
              {activeUser.avatarUrl ? (
                <img
                  src={activeUser.avatarUrl}
                  alt={activeUser.fullName}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-full object-cover border border-slate-200"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-[#1E3E62] text-white text-xs font-semibold flex items-center justify-center">
                  {getInitials(activeUser.fullName)}
                </div>
              )}
              <span className="hidden md:inline text-sm font-medium text-[#0B192C] whitespace-nowrap">
                {activeUser.fullName}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* Global inline alerts */}
          {formError && (
            <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
              {formError}
            </div>
          )}
          {formNotice && (
            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
              <span>{formNotice}</span>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Balance & Account Card */}
              <div className="bg-[#0B192C] text-white rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="text-xs text-slate-300 mb-1">
                    {activeUser.accountType} Account · Status: {activeUser.status}
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold tabular-nums tracking-tight">
                    {formatCurrency(activeUser.balance)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => switchTab('transfers')}
                    className="px-4 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Send Money
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('zelle')}
                    className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    Zelle
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('cashapp')}
                    className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    Cash App
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('crypto')}
                    className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    Crypto Pay
                  </button>
                </div>
              </div>

              {/* Currency Exchange Update Rotation */}
              {activeFxRate && (
                <div
                  onMouseEnter={() => setFxRotationPaused(true)}
                  onMouseLeave={() => setFxRotationPaused(false)}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <div className="h-10 w-10 rounded-lg bg-[#0B192C] text-[#10B981] flex items-center justify-center shrink-0">
                      <Repeat className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E3E62]">
                          <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
                          <span>Live Currency Exchange Desk</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">Updated {activeFxRate.updatedAt}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-display text-lg font-bold text-[#0B192C] font-mono tabular-nums">
                          {activeFxRate.pair} · 1 USD = {activeFxRate.rate} {activeFxRate.to}
                        </span>
                        {nextFxRate && (
                          <span className="text-xs text-slate-500 font-mono tabular-nums">
                            Next: {nextFxRate.pair} ({nextFxRate.rate})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
                    <div className="flex items-center gap-1">
                      {exchangeRates.map((pair, idx) => (
                        <button
                          key={pair.pair}
                          type="button"
                          onClick={() => setFxRotationIndex(idx)}
                          title={`${pair.pair}: ${pair.rate}`}
                          className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                            idx === fxRotationIndex % exchangeRates.length
                              ? 'bg-[#0B192C] text-white font-semibold'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {pair.to}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setFxRotationIndex(
                            (prev) => (prev - 1 + exchangeRates.length) % exchangeRates.length,
                          )
                        }
                        aria-label="Previous currency rate"
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFxRotationIndex((prev) => (prev + 1) % exchangeRates.length)
                        }
                        aria-label="Next currency rate"
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFxTargetCurrency(activeFxRate.to);
                          switchTab('exchange');
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Convert {activeFxRate.to}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Services Summary Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  type="button"
                  onClick={() => switchTab('check_deposit')}
                  className="bg-white border border-slate-200 hover:border-[#1E3E62] rounded-xl p-5 text-left transition-colors cursor-pointer"
                >
                  <Camera className="h-5 w-5 text-[#1E3E62] mb-2.5" />
                  <p className="font-display font-semibold text-sm text-[#0B192C]">Check Deposit</p>
                  <p className="text-xs text-slate-500 mt-1">Upload front &amp; back check photos</p>
                </button>
                <button
                  type="button"
                  onClick={() => switchTab('bill_pay')}
                  className="bg-white border border-slate-200 hover:border-[#1E3E62] rounded-xl p-5 text-left transition-colors cursor-pointer"
                >
                  <Receipt className="h-5 w-5 text-[#1E3E62] mb-2.5" />
                  <p className="font-display font-semibold text-sm text-[#0B192C]">Bill Payments</p>
                  <p className="text-xs text-slate-500 mt-1">Utilities, internet &amp; tax bills</p>
                </button>
                <button
                  type="button"
                  onClick={() => switchTab('loans')}
                  className="bg-white border border-slate-200 hover:border-[#1E3E62] rounded-xl p-5 text-left transition-colors cursor-pointer"
                >
                  <Wallet className="h-5 w-5 text-[#1E3E62] mb-2.5" />
                  <p className="font-display font-semibold text-sm text-[#0B192C]">Apply for Loans</p>
                  <p className="text-xs text-slate-500 mt-1">Personal &amp; commercial financing</p>
                </button>
                <button
                  type="button"
                  onClick={() => switchTab('support')}
                  className="bg-white border border-slate-200 hover:border-[#1E3E62] rounded-xl p-5 text-left transition-colors cursor-pointer"
                >
                  <HelpCircle className="h-5 w-5 text-[#1E3E62] mb-2.5" />
                  <p className="font-display font-semibold text-sm text-[#0B192C]">Support Desk</p>
                  <p className="text-xs text-slate-500 mt-1">Open or track client tickets</p>
                </button>
              </div>

              {/* Transaction Ledger */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="font-display font-bold text-base text-[#0B192C]">Recent Account Activity</h2>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                      <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={txSearch}
                        onChange={(e) => setTxSearch(e.target.value)}
                        placeholder="Search ledger..."
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                      {(['all', 'credit', 'debit'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setTxFilter(mode)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize cursor-pointer ${
                            txFilter === mode
                              ? 'bg-white text-[#0B192C] shadow-xs'
                              : 'text-slate-600 hover:text-[#0B192C]'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {filteredTransactions.length === 0 ? (
                  <div className="p-10 text-center">
                    <p className="font-display font-semibold text-sm text-[#0B192C]">No Ledger Entries Yet</p>
                    <p className="text-xs text-slate-500 mt-1 mb-4">
                      {activeUser.balance === 0
                        ? 'Your account starts at $0.00. Once credited by administration or a check clears, activity will appear here.'
                        : 'No transactions matched your current search or filter.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => switchTab('check_deposit')}
                      className="px-4 py-2 rounded-lg bg-[#0B192C] text-white text-xs font-semibold cursor-pointer"
                    >
                      Deposit a Check
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                          <th className="py-2.5 px-6 font-medium">Date</th>
                          <th className="py-2.5 px-4 font-medium">Reference</th>
                          <th className="py-2.5 px-4 font-medium">Type</th>
                          <th className="py-2.5 px-4 font-medium">Counterparty</th>
                          <th className="py-2.5 px-4 font-medium">Status</th>
                          <th className="py-2.5 px-6 font-medium text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {filteredTransactions.map((tx) => (
                          <tr key={tx.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-6 font-mono text-slate-600 tabular-nums whitespace-nowrap">
                              {tx.date}
                            </td>
                            <td className="py-3 px-4 font-mono text-slate-500 whitespace-nowrap">
                              {tx.reference}
                            </td>
                            <td className="py-3 px-4 font-medium text-[#0B192C] whitespace-nowrap">
                              {tx.type}
                            </td>
                            <td className="py-3 px-4 text-slate-700">
                              <p className="font-medium text-slate-800">
                                {tx.creditorOrDebitName || tx.recipientOrSource}
                              </p>
                              {(() => {
                                const bankOrigin = [tx.creditorBank, tx.originCountry].filter(Boolean).join(' · ');
                                if (!bankOrigin) return null;
                                if (!tx.creditorOrDebitName && bankOrigin === tx.recipientOrSource) return null;
                                return <p className="text-[11px] text-slate-500 mt-0.5">{bankOrigin}</p>;
                              })()}
                            </td>
                            <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{tx.status}</td>
                            <td
                              className={`py-3 px-6 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                                tx.direction === 'credit' ? 'text-[#10B981]' : 'text-[#0B192C]'
                              }`}
                            >
                              {tx.direction === 'credit' ? '+' : '-'}
                              {formatCurrency(tx.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* LOCAL & INTERNATIONAL TRANSFERS */}
          {activeTab === 'transfers' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B192C]">Wire &amp; Bank Transfers</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Available Balance: <span className="font-mono font-semibold text-[#0B192C]">{formatCurrency(activeUser.balance)}</span>
                  </p>
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
                  <button
                    type="button"
                    onClick={() => setTransferMode('local')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                      transferMode === 'local' ? 'bg-white text-[#0B192C] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Local Transfer
                  </button>
                  <button
                    type="button"
                    onClick={() => setTransferMode('international')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 cursor-pointer ${
                      transferMode === 'international' ? 'bg-white text-[#0B192C] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>International Wire</span>
                  </button>
                </div>
              </div>

              <form onSubmit={handleTransferSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Beneficiary Full Name</label>
                    <input
                      type="text"
                      required
                      value={trRecipient}
                      onChange={(e) => setTrRecipient(e.target.value)}
                      placeholder="Meridian Logistics LLC"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Beneficiary Bank Name</label>
                    <input
                      type="text"
                      required
                      value={trBankName}
                      onChange={(e) => setTrBankName(e.target.value)}
                      placeholder={transferMode === 'local' ? 'First Republic Clearing' : 'Barclays International'}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      {transferMode === 'local' ? 'Account Number' : 'IBAN / Account Number'}
                    </label>
                    <input
                      type="text"
                      required
                      value={trAccountOrIban}
                      onChange={(e) => setTrAccountOrIban(e.target.value)}
                      placeholder={transferMode === 'local' ? '884019283746' : 'GB29NWBK60161331926819'}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      {transferMode === 'local' ? 'ABA Routing Number' : 'SWIFT / BIC Code'}
                    </label>
                    <input
                      type="text"
                      required
                      value={trRoutingOrSwift}
                      onChange={(e) => setTrRoutingOrSwift(e.target.value)}
                      placeholder={transferMode === 'local' ? '021000021' : 'BARCGB22'}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>

                {transferMode === 'international' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Destination Country</label>
                    <input
                      type="text"
                      required
                      value={trCountry}
                      onChange={(e) => setTrCountry(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Amount (USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      required
                      value={trAmount}
                      onChange={(e) => setTrAmount(e.target.value)}
                      placeholder="500.00"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Reference Memo</label>
                    <input
                      type="text"
                      value={trMemo}
                      onChange={(e) => setTrMemo(e.target.value)}
                      placeholder="Invoice #4082 settlement"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Initiate {transferMode === 'local' ? 'Local Transfer' : 'International Wire'}
                </button>
              </form>
            </div>
          )}

          {/* ZELLE */}
          {activeTab === 'zelle' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-xl">
              <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">Send with Zelle</h2>
              <p className="text-xs text-slate-500 mb-6">
                Instant person-to-person transfers using a registered email or US mobile number.
              </p>
              <form onSubmit={handleZelleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Recipient Email or Mobile Number
                  </label>
                  <input
                    type="text"
                    required
                    value={zelleRecipient}
                    onChange={(e) => setZelleRecipient(e.target.value)}
                    placeholder="recipient@email.com or +1 (555) 890-1234"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Amount (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    required
                    value={zelleAmount}
                    onChange={(e) => setZelleAmount(e.target.value)}
                    placeholder="250.00"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Note</label>
                  <input
                    type="text"
                    value={zelleMemo}
                    onChange={(e) => setZelleMemo(e.target.value)}
                    placeholder="Optional memo"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                >
                  Send Zelle Payment
                </button>
              </form>
            </div>
          )}

          {/* CASH APP */}
          {activeTab === 'cashapp' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-xl">
              <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">Cash App Payout</h2>
              <p className="text-xs text-slate-500 mb-6">
                Disburse funds directly to a verified Cash App $Cashtag.
              </p>
              <form onSubmit={handleCashAppSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Recipient $Cashtag</label>
                  <input
                    type="text"
                    required
                    value={cashTag}
                    onChange={(e) => setCashTag(e.target.value)}
                    placeholder="$alexmercer"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Amount (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    required
                    value={cashAmount}
                    onChange={(e) => setCashAmount(e.target.value)}
                    placeholder="150.00"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Payment Note</label>
                  <input
                    type="text"
                    value={cashMemo}
                    onChange={(e) => setCashMemo(e.target.value)}
                    placeholder="Design consulting"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
                >
                  Send to Cash App
                </button>
              </form>
            </div>
          )}

          {/* CHECK DEPOSIT */}
          {activeTab === 'check_deposit' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-2xl">
              <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">Remote Check Deposit</h2>
              <p className="text-xs text-slate-500 mb-6">
                Upload clear photographs of both the front and endorsed back of your physical check.
              </p>
              <form onSubmit={handleCheckDepositSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Check Number</label>
                    <input
                      type="text"
                      required
                      value={checkNumber}
                      onChange={(e) => setCheckNumber(e.target.value)}
                      placeholder="1042"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Issuing Bank</label>
                    <input
                      type="text"
                      required
                      value={checkBank}
                      onChange={(e) => setCheckBank(e.target.value)}
                      placeholder="Citibank N.A."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Check Amount (USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      required
                      value={checkAmount}
                      onChange={(e) => setCheckAmount(e.target.value)}
                      placeholder="1250.00"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="border border-dashed border-slate-300 hover:border-[#1E3E62] rounded-xl p-4 bg-[#F8FAFC] cursor-pointer block">
                    <p className="text-xs font-semibold text-[#0B192C] mb-2">Front Check Photo</p>
                    {checkFrontPreview ? (
                      <img
                        src={checkFrontPreview}
                        alt="Front check preview"
                        className="h-28 w-full object-cover rounded border border-slate-200 mb-2"
                      />
                    ) : (
                      <div className="h-28 flex flex-col items-center justify-center text-slate-400">
                        <Upload className="h-5 w-5 mb-1.5" />
                        <span className="text-xs">Upload Front Image</span>
                      </div>
                    )}
                    <p className="text-xs text-slate-500 truncate">{checkFrontName || 'PNG, JPG'}</p>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          setCheckFrontName(f.name);
                          setCheckFrontPreview(await readFileAsDataUrl(f));
                        }
                      }}
                    />
                  </label>

                  <label className="border border-dashed border-slate-300 hover:border-[#1E3E62] rounded-xl p-4 bg-[#F8FAFC] cursor-pointer block">
                    <p className="text-xs font-semibold text-[#0B192C] mb-2">Back Check Photo (Endorsed)</p>
                    {checkBackPreview ? (
                      <img
                        src={checkBackPreview}
                        alt="Back check preview"
                        className="h-28 w-full object-cover rounded border border-slate-200 mb-2"
                      />
                    ) : (
                      <div className="h-28 flex flex-col items-center justify-center text-slate-400">
                        <Upload className="h-5 w-5 mb-1.5" />
                        <span className="text-xs">Upload Back Image</span>
                      </div>
                    )}
                    <p className="text-xs text-slate-500 truncate">{checkBackName || 'PNG, JPG'}</p>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          setCheckBackName(f.name);
                          setCheckBackPreview(await readFileAsDataUrl(f));
                        }
                      }}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                >
                  Submit Check for Clearing
                </button>
              </form>
            </div>
          )}

          {/* BILL PAY */}
          {activeTab === 'bill_pay' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-xl">
              <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">Bill Payments</h2>
              <p className="text-xs text-slate-500 mb-6">
                Pay utilities, internet, insurance, and tax obligations directly from your checking ledger.
              </p>
              <form onSubmit={handleBillSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Biller Category</label>
                  <select
                    value={billCategory}
                    onChange={(e) => setBillCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                  >
                    <option>Utilities</option>
                    <option>Internet &amp; Telecom</option>
                    <option>Taxes</option>
                    <option>Insurance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Payee / Provider Name</label>
                  <input
                    type="text"
                    required
                    value={billPayee}
                    onChange={(e) => setBillPayee(e.target.value)}
                    placeholder="ConEdison Power & Light"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Account / Bill Reference</label>
                    <input
                      type="text"
                      required
                      value={billRef}
                      onChange={(e) => setBillRef(e.target.value)}
                      placeholder="ACCT-99201"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Amount (USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      required
                      value={billAmount}
                      onChange={(e) => setBillAmount(e.target.value)}
                      placeholder="185.40"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                >
                  Pay Bill Now
                </button>
              </form>
            </div>
          )}

          {/* LOANS */}
          {activeTab === 'loans' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">
                  Personal &amp; Business Loan Application
                </h2>
                <p className="text-xs text-slate-500 mb-6">
                  Indicative fixed rate of 6.40% APR subject to underwriting approval.
                </p>
                <form onSubmit={handleLoanSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Facility Type</label>
                    <select
                      value={loanType}
                      onChange={(e) =>
                        setLoanType(
                          e.target.value as 'Personal Loan' | 'Business Expansion' | 'Mortgage Bridge',
                        )
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                    >
                      <option value="Personal Loan">Personal Loan</option>
                      <option value="Business Expansion">Business Expansion</option>
                      <option value="Mortgage Bridge">Mortgage Bridge</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Amount (USD)</label>
                      <input
                        type="number"
                        min="1000"
                        required
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Term (Months)</label>
                      <select
                        value={loanTerm}
                        onChange={(e) => setLoanTerm(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-mono focus:outline-none focus:border-[#1E3E62]"
                      >
                        <option value="12">12</option>
                        <option value="24">24</option>
                        <option value="36">36</option>
                        <option value="60">60</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Annual Income</label>
                      <input
                        type="number"
                        min="10000"
                        required
                        value={loanIncome}
                        onChange={(e) => setLoanIncome(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-600">Estimated Monthly Payment</span>
                    <span className="font-mono font-bold text-[#0B192C] text-sm tabular-nums">
                      {formatCurrency(estimatedMonthly)} / mo
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Purpose of Financing</label>
                    <textarea
                      rows={2}
                      required
                      value={loanPurpose}
                      onChange={(e) => setLoanPurpose(e.target.value)}
                      placeholder="Equipment acquisition or working capital..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                  >
                    Submit Loan Application
                  </button>
                </form>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0B192C] mb-4">Your Applications</h3>
                {activeUser.loans.length === 0 ? (
                  <p className="text-xs text-slate-500">No loan applications submitted yet.</p>
                ) : (
                  <div className="space-y-3">
                    {activeUser.loans.map((loan) => (
                      <div key={loan.id} className="p-4 rounded-lg border border-slate-200 bg-[#F8FAFC]">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-[#0B192C]">{loan.loanType}</span>
                          <span className="text-xs font-mono text-[#1E3E62]">{loan.status}</span>
                        </div>
                        <p className="font-mono text-base font-bold text-[#0B192C] tabular-nums mt-1">
                          {formatCurrency(loan.amount)} · {loan.termMonths} mos
                        </p>
                        <p className="text-xs text-slate-500 mt-1">{loan.purpose}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* CRYPTO PAY */}
          {activeTab === 'crypto' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-xl">
              <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">Crypto Pay Settlement</h2>
              <p className="text-xs text-slate-500 mb-6">
                Convert USD ledger balance into institutional digital asset disbursements.
              </p>
              <form onSubmit={handleCryptoSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Asset</label>
                    <select
                      value={cryptoAsset}
                      onChange={(e) => setCryptoAsset(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                    >
                      <option value="USDC">USD Coin (USDC)</option>
                      <option value="USDT">Tether (USDT)</option>
                      <option value="BTC">Bitcoin (BTC)</option>
                      <option value="ETH">Ethereum (ETH)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Settlement Network</label>
                    <select
                      value={cryptoNetwork}
                      onChange={(e) => setCryptoNetwork(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                    >
                      <option>Ethereum (ERC-20)</option>
                      <option>Tron (TRC-20)</option>
                      <option>Bitcoin Mainnet</option>
                      <option>Solana</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Destination Wallet Address</label>
                  <input
                    type="text"
                    required
                    value={cryptoAddress}
                    onChange={(e) => setCryptoAddress(e.target.value)}
                    placeholder="0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">USD Amount to Convert &amp; Send</label>
                  <input
                    type="number"
                    step="0.01"
                    min="10"
                    required
                    value={cryptoAmount}
                    onChange={(e) => setCryptoAmount(e.target.value)}
                    placeholder="1000.00"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                >
                  Execute Crypto Pay
                </button>
              </form>
            </div>
          )}

          {/* CREDIT CARDS TAB */}
          {activeTab === 'cards' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">Issued Credit Cards</h2>
                  <p className="text-xs text-slate-500">
                    Manage active corporate and private cards or lock a card immediately.
                  </p>
                </div>

                {(activeUser.creditCards ?? []).length === 0 ? (
                  <p className="text-xs text-slate-500 py-4">No credit cards issued or requested yet.</p>
                ) : (
                  <div className="space-y-4">
                    {(activeUser.creditCards ?? []).map((card) => (
                      <div
                        key={card.id}
                        className={`rounded-xl p-5 border ${
                          card.tier === 'Apex Black'
                            ? 'bg-[#0B192C] text-white border-slate-800'
                            : 'bg-[#F8FAFC] text-[#0B192C] border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-4">
                          <span className="font-semibold">{card.tier} · {card.cardType}</span>
                          <span
                            className={`font-semibold ${
                              card.status === 'Active'
                                ? 'text-[#10B981]'
                                : card.status === 'Frozen'
                                ? 'text-amber-400'
                                : 'text-slate-400'
                            }`}
                          >
                            {card.status}
                          </span>
                        </div>
                        <p className="font-mono text-lg font-bold tracking-wider tabular-nums">
                          {card.cardNumberMasked}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                          <div>
                            <span className={card.tier === 'Apex Black' ? 'text-slate-400' : 'text-slate-500'}>
                              Exp {card.expiry} · Limit {formatCurrency(card.creditLimit)}
                            </span>
                          </div>
                          {(card.status === 'Active' || card.status === 'Frozen') && (
                            <button
                              type="button"
                              onClick={() => toggleUserCardFreeze(card.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                                card.tier === 'Apex Black'
                                  ? 'bg-white/10 hover:bg-white/20 text-white'
                                  : 'bg-[#0B192C] text-white'
                              }`}
                            >
                              {card.status === 'Active' ? 'Freeze Card' : 'Unfreeze Card'}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 self-start">
                <h3 className="font-display text-lg font-bold text-[#0B192C] mb-1">Request New Credit Card</h3>
                <p className="text-xs text-slate-500 mb-5">
                  Instant virtual cards or embossed metal Apex Black cards subject to Admin approval.
                </p>
                <form onSubmit={handleCardRequestSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Format</label>
                      <select
                        value={cardTypeInput}
                        onChange={(e) => setCardTypeInput(e.target.value as 'Virtual' | 'Physical')}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        <option value="Virtual">Virtual Card</option>
                        <option value="Physical">Physical Metal Card</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Card Tier</label>
                      <select
                        value={cardTierInput}
                        onChange={(e) => setCardTierInput(e.target.value as 'Apex Platinum' | 'Apex Black')}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        <option value="Apex Platinum">Apex Platinum</option>
                        <option value="Apex Black">Apex Black</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Requested Credit Limit (USD)</label>
                    <input
                      type="number"
                      min="500"
                      step="500"
                      required
                      value={cardLimitInput}
                      onChange={(e) => setCardLimitInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                  >
                    Submit Card Application
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* CURRENCY EXCHANGE TAB */}
          {activeTab === 'exchange' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">Foreign &amp; Digital Currency Exchange</h2>
                <p className="text-xs text-slate-500 mb-5">
                  Convert USD funds at live institutional desk rates.
                </p>
                <form onSubmit={handleExchangeSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">USD Amount to Convert</label>
                      <input
                        type="number"
                        step="0.01"
                        min="1"
                        required
                        value={fxUsdAmount}
                        onChange={(e) => setFxUsdAmount(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Target Currency</label>
                      <select
                        value={fxTargetCurrency}
                        onChange={(e) => setFxTargetCurrency(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        {exchangeRates.map((r) => (
                          <option key={r.pair} value={r.to}>
                            {r.to} (Rate: {r.rate})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  {(() => {
                    const activePair = exchangeRates.find((r) => r.to === fxTargetCurrency);
                    const est = activePair ? (Number(fxUsdAmount) || 0) * activePair.rate : 0;
                    return (
                      <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between text-xs">
                        <span className="text-slate-600">Estimated Settlement Output</span>
                        <span className="font-mono font-bold text-base text-[#0B192C] tabular-nums">
                          {est.toLocaleString('en-US', {
                            maximumFractionDigits: fxTargetCurrency === 'BTC' || fxTargetCurrency === 'ETH' ? 6 : 2,
                          })}{' '}
                          {fxTargetCurrency}
                        </span>
                      </div>
                    );
                  })()}
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
                  >
                    Execute Currency Exchange
                  </button>
                </form>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0B192C] mb-4">Exchange Order History</h3>
                {(activeUser.exchanges ?? []).length === 0 ? (
                  <p className="text-xs text-slate-500">No currency conversions executed yet.</p>
                ) : (
                  <div className="space-y-3">
                    {(activeUser.exchanges ?? []).map((ex) => (
                      <div key={ex.id} className="p-4 rounded-lg border border-slate-200 bg-[#F8FAFC] flex items-center justify-between text-xs">
                        <div>
                          <p className="font-semibold text-[#0B192C]">
                            {formatCurrency(ex.fromAmount)} USD → {ex.toAmount} {ex.toCurrency}
                          </p>
                          <p className="text-slate-500 font-mono mt-0.5">
                            Rate {ex.rate} · {ex.createdAt}
                          </p>
                        </div>
                        <span className={ex.status === 'Settled' ? 'text-[#10B981] font-semibold' : 'text-slate-600 font-semibold'}>
                          {ex.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ACCOUNT STATEMENT TAB */}
          {activeTab === 'statement' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-3xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B192C]">Official Account Statement</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {activeUser.fullName} · {activeUser.accountType} Account · Status: {activeUser.status}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold cursor-pointer whitespace-nowrap self-start"
                >
                  Print / Download PDF Statement
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs">
                <div>
                  <p className="text-slate-500">Account Type</p>
                  <p className="font-semibold text-[#0B192C] mt-0.5">{activeUser.accountType}</p>
                </div>
                <div>
                  <p className="text-slate-500">Account Status</p>
                  <p className="font-semibold text-[#10B981] mt-0.5">{activeUser.status}</p>
                </div>
                <div>
                  <p className="text-slate-500">Available Balance</p>
                  <p className="font-mono font-bold text-[#0B192C] tabular-nums mt-0.5">{formatCurrency(activeUser.balance)}</p>
                </div>
                <div>
                  <p className="text-slate-500">Statement Date</p>
                  <p className="font-mono text-[#0B192C] mt-0.5">{new Date().toISOString().slice(0, 10)}</p>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-sm text-[#0B192C] mb-3">Transaction History</h3>
                {activeUser.transactions.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">No transactions recorded on this account statement.</p>
                ) : (
                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                          <th className="py-2.5 px-4 font-medium">Date</th>
                          <th className="py-2.5 px-3 font-medium">Reference</th>
                          <th className="py-2.5 px-3 font-medium">Type</th>
                          <th className="py-2.5 px-3 font-medium">Description</th>
                          <th className="py-2.5 px-4 font-medium text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeUser.transactions.map((tx) => (
                          <tr key={tx.id}>
                            <td className="py-2.5 px-4 font-mono text-slate-600 whitespace-nowrap">{tx.date}</td>
                            <td className="py-2.5 px-3 font-mono text-slate-500 whitespace-nowrap">{tx.reference}</td>
                            <td className="py-2.5 px-3 font-medium text-[#0B192C] whitespace-nowrap">{tx.type}</td>
                            <td className="py-2.5 px-3 text-slate-700">
                              <p className="font-medium text-slate-800">
                                {tx.creditorOrDebitName || tx.recipientOrSource}
                              </p>
                              {(() => {
                                const bankOrigin = [tx.creditorBank, tx.originCountry].filter(Boolean).join(' · ');
                                if (!bankOrigin) return null;
                                if (!tx.creditorOrDebitName && bankOrigin === tx.recipientOrSource) return null;
                                return <p className="text-[11px] text-slate-500 mt-0.5">{bankOrigin}</p>;
                              })()}
                            </td>
                            <td
                              className={`py-2.5 px-4 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                                tx.direction === 'credit' ? 'text-[#10B981]' : 'text-[#0B192C]'
                              }`}
                            >
                              {tx.direction === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PROFILE & SECURITY */}
          {activeTab === 'security' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                  {activeUser.avatarUrl ? (
                    <img
                      src={activeUser.avatarUrl}
                      alt={activeUser.fullName}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="h-14 w-14 rounded-full bg-[#1E3E62] text-white font-bold flex items-center justify-center">
                      {getInitials(activeUser.fullName)}
                    </div>
                  )}
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#0B192C]">{activeUser.fullName}</h2>
                    <p className="text-xs text-slate-500">{activeUser.email}</p>
                    <label className="inline-block mt-1.5 text-xs font-semibold text-[#1E3E62] hover:underline cursor-pointer">
                      Upload Profile Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleAvatarUpload(f);
                        }}
                      />
                    </label>
                  </div>
                </div>

                <form onSubmit={handleProfileSave} className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Residential Address</label>
                    <input
                      type="text"
                      value={profileAddress}
                      onChange={(e) => setProfileAddress(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
                      <input
                        type="text"
                        value={profileCity}
                        onChange={(e) => setProfileCity(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">State</label>
                      <input
                        type="text"
                        value={profileState}
                        onChange={(e) => setProfileState(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Contact Details
                  </button>
                </form>
              </div>

              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <h3 className="font-display font-bold text-base text-[#0B192C] mb-4">Change Security PIN</h3>
                  <form onSubmit={handlePinChange} className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Current 4-Digit PIN</label>
                      <input
                        type="password"
                        maxLength={4}
                        required
                        value={currentPinInput}
                        onChange={(e) => setCurrentPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-mono tracking-widest focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">New 4-Digit PIN</label>
                      <input
                        type="password"
                        maxLength={4}
                        required
                        value={newPinInput}
                        onChange={(e) => setNewPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-mono tracking-widest focus:outline-none focus:border-[#1E3E62]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-lg bg-[#1E3E62] hover:bg-[#0B192C] text-white text-xs font-semibold cursor-pointer"
                    >
                      Update PIN
                    </button>
                  </form>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 text-xs space-y-2">
                  <h3 className="font-display font-bold text-base text-[#0B192C] mb-2">KYC &amp; Next of Kin on File</h3>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">KYC Document</span>
                    <span className="font-mono text-[#0B192C]">{activeUser.idDocumentName}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Next of Kin</span>
                    <span className="font-medium text-[#0B192C]">{activeUser.nextOfKin.name}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Beneficiary Location</span>
                    <span className="text-slate-700">
                      {activeUser.nextOfKin.city}, {activeUser.nextOfKin.country}
                    </span>
                  </div>
                  <p className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                    Membership account closure or deletion is processed exclusively by bank administration via the Admin Panel.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SUPPORT */}
          {activeTab === 'support' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="font-display text-xl font-bold text-[#0B192C] mb-1">Open Support Ticket</h2>
                <p className="text-xs text-slate-500 mb-5">
                  Request transfer authorization codes, KYC review updates, or wire assistance.
                </p>
                <form onSubmit={handleTicketSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
                    <input
                      type="text"
                      required
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      placeholder="Requesting IMF / Tax verification status"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                      <select
                        value={ticketCategory}
                        onChange={(e) => setTicketCategory(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        <option>Transfers &amp; Authorization</option>
                        <option>KYC &amp; Account Approval</option>
                        <option>Wire Clearing</option>
                        <option>Security &amp; PIN</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Priority</label>
                      <select
                        value={ticketPriority}
                        onChange={(e) => setTicketPriority(e.target.value as 'Normal' | 'Urgent')}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        <option value="Normal">Normal</option>
                        <option value="Urgent">Urgent</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      placeholder="Describe how our support team can help..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                  >
                    Submit Support Ticket
                  </button>
                </form>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-display text-lg font-bold text-[#0B192C] mb-4">Your Support Tickets</h3>
                {activeUser.tickets.length === 0 ? (
                  <p className="text-xs text-slate-500">You have no open support tickets.</p>
                ) : (
                  <div className="space-y-3">
                    {activeUser.tickets.map((tkt) => (
                      <div key={tkt.id} className="p-4 rounded-lg border border-slate-200 bg-[#F8FAFC] space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-slate-500">{tkt.id} · {tkt.createdAt}</span>
                          <span className={tkt.status === 'Resolved' ? 'text-[#10B981] font-semibold' : 'text-amber-700 font-semibold'}>
                            {tkt.status}
                          </span>
                        </div>
                        <p className="font-semibold text-sm text-[#0B192C]">{tkt.subject}</p>
                        <p className="text-xs text-slate-600">{tkt.message}</p>
                        {tkt.adminReply && (
                          <div className="mt-2 pt-2 border-t border-slate-200 text-xs text-[#1E3E62]">
                            <span className="font-semibold">Desk Response:</span> {tkt.adminReply}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Transfer Code Engine & Percentage Loader Modal */}
      <TransferModalEngine
        request={pendingTransfer}
        user={activeUser}
        onClose={() => setPendingTransfer(null)}
        onExecute={(req) => {
          setTrAmount('');
          setTrMemo('');
          setZelleAmount('');
          setZelleMemo('');
          setCashAmount('');
          setCashMemo('');
          setBillAmount('');
          setCryptoAmount('');
          return executeTransfer(req);
        }}
      />
    </div>
  );
};
