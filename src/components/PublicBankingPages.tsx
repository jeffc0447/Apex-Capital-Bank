import React, {useState} from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  Camera,
  CheckCircle2,
  CreditCard,
  FileSpreadsheet,
  Globe2,
  Home,
  Landmark,
  LockKeyhole,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import {useBanking} from '../context/BankingContext';
import {formatCurrency} from '../utils/format';
import type {PublicPage} from './PublicCompanyPages';

interface BankingServicePageProps {
  onNavigatePage: (page: PublicPage, hash?: string) => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenContact: () => void;
}

const BankingSwitcher: React.FC<{
  active: 'personal_banking' | 'corporate_banking' | 'loan';
  onNavigatePage: (page: PublicPage) => void;
}> = ({active, onNavigatePage}) => (
  <div className="bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
      <span className="text-slate-500 font-medium">Banking Divisions</span>
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
        {(
          [
            {id: 'personal_banking', label: 'Personal Banking'},
            {id: 'corporate_banking', label: 'Corporates Banking'},
            {id: 'loan', label: 'Loan'},
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigatePage(tab.id)}
            className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap cursor-pointer transition-colors ${
              active === tab.id
                ? 'bg-white text-[#0B192C] shadow-xs font-semibold'
                : 'text-slate-600 hover:text-[#0B192C]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  </div>
);

export const PersonalBankingPage: React.FC<BankingServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenLogin,
}) => {
  const {siteSettings} = useBanking();

  return (
    <main className="bg-[#F8FAFC]">
      <BankingSwitcher active="personal_banking" onNavigatePage={onNavigatePage} />

      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Banking · Personal Accounts &amp; Everyday Liquidity
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Private Checking, High-Yield Savings &amp; Instant Payments
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Open an FDIC-insured Checking or Savings account with {siteSettings.siteName} in minutes. Receive your dedicated 12-digit account number under routing{' '}
              <span className="font-mono text-white">{siteSettings.defaultRoutingNumber}</span>, deposit checks remotely, and transfer funds seamlessly via Zelle, Cash App, or domestic wire.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Open Personal Account</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenLogin}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Customer Login
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <Landmark className="h-6 w-6 text-[#10B981]" />
              <span className="text-xs font-mono text-slate-300">Individual &amp; Household</span>
            </div>
            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Personal Checking Monthly Fee</span>
                <span className="font-mono font-semibold text-[#10B981]">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">High-Yield Savings APY</span>
                <span className="font-mono font-semibold text-white tabular-nums">4.45% APY</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">P2P Payment Rails</span>
                <span className="font-mono font-semibold text-white">Zelle · Cash App · ACH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Official Statements</span>
                <span className="font-mono font-semibold text-white">Instant PDF Export</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Personal Capabilities */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">Everyday Banking Suite</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Everything You Need to Manage Household Capital
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <article className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <Camera className="h-5 w-5 text-[#1E3E62] mb-3" />
              <h3 className="font-display text-base font-bold text-[#0B192C] mb-2">
                Mobile Check Deposit
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Capture front and endorsed back photos of paper checks directly in your dashboard for rapid operations-desk clearing.
              </p>
            </article>

            <article className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <Receipt className="h-5 w-5 text-[#1E3E62] mb-3" />
              <h3 className="font-display text-base font-bold text-[#0B192C] mb-2">
                Automated Bill Pay
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pay utilities, broadband, insurance premiums, and municipal tax obligations with immediate ledger references.
              </p>
            </article>

            <article className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <CreditCard className="h-5 w-5 text-[#10B981] mb-3" />
              <h3 className="font-display text-base font-bold text-[#0B192C] mb-2">
                Apex Platinum Credit Cards
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Request instant virtual cards or embossed metal cards with one-click freeze/unfreeze security controls.
              </p>
            </article>

            <article className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <LockKeyhole className="h-5 w-5 text-[#0B192C] mb-3" />
              <h3 className="font-display text-base font-bold text-[#0B192C] mb-2">
                Next-of-Kin Custody Protection
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every personal profile registers verified Next-of-Kin beneficiary coordinates and 4-digit PIN authentication.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Account Comparison */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
            <p className="text-xs font-mono text-[#1E3E62]">01. Everyday Spending</p>
            <h3 className="font-display text-2xl font-bold text-[#0B192C]">Personal Checking Account</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Designed for daily cash flow, direct payroll deposits, instant Zelle &amp; Cash App transfers, and zero-fee bill settlement.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 pt-2">
              {[
                '12-digit account number issued upon KYC onboarding',
                'Unlimited local ACH transfers & check deposits',
                'Downloadable official monthly PDF account statements',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
            <p className="text-xs font-mono text-[#1E3E62]">02. Reserve Liquidity</p>
            <h3 className="font-display text-2xl font-bold text-[#0B192C]">Personal High-Yield Savings</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Build emergency reserves and medium-term cash balances earning competitive institutional interest with full liquidity.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 pt-2">
              {[
                '4.45% APY compounded monthly with no lock-up penalty',
                'Seamless internal transfers to Checking & FX accounts',
                'Protected by multi-stage transfer code verification',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};

export const CorporateBankingPage: React.FC<BankingServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();

  return (
    <main className="bg-[#F8FAFC]">
      <BankingSwitcher active="corporate_banking" onNavigatePage={onNavigatePage} />

      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Banking · Corporates &amp; Institutional Treasury
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Business Premier Treasury, Cross-Border Wires &amp; Commercial Credit
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Built for operating enterprises, family offices, and international trade firms moving capital between New York, Riyadh, and 140+ global markets via Fedwire, SWIFT{' '}
              <span className="font-mono text-white">{siteSettings.swiftCode}</span>, and multi-currency FX rails.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Open Business Premier Account</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Speak with Corporate Desk
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <Building2 className="h-6 w-6 text-[#10B981]" />
              <span className="text-xs font-mono text-slate-300">Business Premier</span>
            </div>
            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Primary SWIFT / BIC</span>
                <span className="font-mono font-semibold text-white">{siteSettings.swiftCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Treasury Custody Yield</span>
                <span className="font-mono font-semibold text-[#10B981] tabular-nums">4.85% APY</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Commercial Facilities</span>
                <span className="font-mono font-semibold text-white">Expansion &amp; Bridge Loans</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Wire Governance</span>
                <span className="font-mono font-semibold text-white">Tax / IMF / Insurance Gates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Solutions */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">Institutional Capabilities</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Purpose-Built for Multi-Jurisdiction Corporate Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <Globe2 className="h-5 w-5 text-[#1E3E62] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Global SWIFT &amp; FX Settlement
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Execute high-value international wires and convert USD across EUR, GBP, SAR, AED, and USDC at live institutional FX desk rates with full audit logs.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <CreditCard className="h-5 w-5 text-[#10B981] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Apex Black Corporate Cards &amp; Credit
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Issue dedicated virtual and physical Apex Black cards with tailored credit limits alongside Business Expansion and Mortgage Bridge financing.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <LockKeyhole className="h-5 w-5 text-[#0B192C] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Multi-Stage Disbursement Controls
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Protect corporate liquidity with configurable sequential Tax, IMF, and Insurance verification codes supervised by dedicated NY and Riyadh relationship desks.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
};

export const LoanBankingPage: React.FC<BankingServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenLogin,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();
  const [principal, setPrincipal] = useState(50000);
  const [termMonths, setTermMonths] = useState<12 | 24 | 36 | 48 | 60>(36);
  const apr = 6.4;

  const monthlyRate = apr / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, termMonths);
  const monthlyPayment = (principal * (monthlyRate * factor)) / (factor - 1);
  const totalRepayment = monthlyPayment * termMonths;

  return (
    <main className="bg-[#F8FAFC]">
      <BankingSwitcher active="loan" onNavigatePage={onNavigatePage} />

      {/* Hero with Interactive Loan Estimator */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Banking · Credit Underwriting &amp; Lending Desk
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Personal, Business Expansion &amp; Mortgage Bridge Loans
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Access transparent fixed-rate financing from {siteSettings.siteName} with streamlined digital underwriting and direct disbursement into your Checking or Business Premier balance—backed by our New York and Riyadh credit desks.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Apply for a Loan</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenRegister}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Open Account First
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-5 py-3 rounded-lg border border-white/20 hover:bg-white/10 text-slate-200 text-sm font-medium cursor-pointer"
              >
                Contact Lending Desk
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-[#10B981]" />
                <span className="font-display font-bold text-sm text-white">Loan Payment Estimator</span>
              </div>
              <span className="text-xs font-mono text-[#10B981]">{apr.toFixed(2)}% Fixed APR</span>
            </div>

            <div className="space-y-4 pt-2 border-t border-white/10">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-300">Loan Principal (USD)</span>
                  <span className="font-mono font-semibold text-white tabular-nums">
                    {formatCurrency(principal)}
                  </span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={500000}
                  step={5000}
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="w-full accent-[#10B981] cursor-pointer"
                />
              </div>

              <div>
                <span className="block text-xs text-slate-300 mb-1.5">Repayment Term</span>
                <div className="grid grid-cols-5 gap-1.5">
                  {([12, 24, 36, 48, 60] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTermMonths(m)}
                      className={`py-1.5 rounded text-xs font-mono cursor-pointer transition-colors ${
                        termMonths === m
                          ? 'bg-[#10B981] text-[#0B192C] font-bold'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Est. Monthly Payment</p>
                  <p className="font-display text-2xl font-bold text-[#10B981] font-mono tabular-nums mt-0.5">
                    {formatCurrency(monthlyPayment)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Total Repayment</p>
                  <p className="font-display text-xl font-bold text-white font-mono tabular-nums mt-1">
                    {formatCurrency(totalRepayment)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Facilities */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">Credit Facilities</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Structured Financing Tailored to Personal &amp; Commercial Goals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3">
              <FileSpreadsheet className="h-5 w-5 text-[#1E3E62]" />
              <h3 className="font-display text-lg font-bold text-[#0B192C]">Personal Loans</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Unsecured fixed-rate financing from $5,000 to $150,000 over 12 to 60 months for major household commitments, liquidity consolidation, or private acquisitions.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>Zero prepayment penalty at any stage</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>Direct credit into Checking balance</span>
                </li>
              </ul>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3">
              <Briefcase className="h-5 w-5 text-[#10B981]" />
              <h3 className="font-display text-lg font-bold text-[#0B192C]">Business Expansion Loans</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Working capital, inventory procurement, and cross-border expansion credit lines up to $5,000,000 for Business Premier operating enterprises.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>Flexible 12–60 month amortization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>Dedicated NY &amp; Riyadh corporate underwriting</span>
                </li>
              </ul>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3">
              <Home className="h-5 w-5 text-[#0B192C]" />
              <h3 className="font-display text-lg font-bold text-[#0B192C]">Mortgage Bridge Loans</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Rapid short- and medium-term real estate bridge financing enabling residential and commercial property closings prior to permanent takeout financing.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>Fast commitment letters &amp; escrow wiring</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>Eligible for US &amp; international properties</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Underwriting Workflow */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-mono text-[#1E3E62]">How Lending Works at {siteSettings.siteName}</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              End-to-End Application, Approval &amp; Instant Balance Disbursement
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Verified account holders submit loan requests directly inside their Client Dashboard by choosing a facility type, principal, repayment term, and annual income declaration. Our underwriting desk reviews applications in real time and disburses approved proceeds straight into your primary account ledger.
            </p>
          </div>
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-7 space-y-4">
            {[
              {
                step: '01',
                title: 'Submit Digital Application',
                desc: 'Choose Personal, Business Expansion, or Mortgage Bridge inside the Client Dashboard.',
              },
              {
                step: '02',
                title: 'Credit Desk Underwriting',
                desc: 'Risk specialists verify KYC status, income coverage, and issue formal approval.',
              },
              {
                step: '03',
                title: 'Direct Balance Disbursement',
                desc: 'Approved loan principal settles straight into your spendable USD account balance.',
              },
            ].map((row) => (
              <div key={row.step} className="flex items-start gap-4 pb-4 last:pb-0 border-b last:border-b-0 border-slate-100">
                <span className="font-mono text-xs font-bold text-[#10B981] bg-[#0B192C] px-2.5 py-1 rounded">
                  {row.step}
                </span>
                <div>
                  <p className="font-display font-bold text-sm text-[#0B192C]">{row.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{row.desc}</p>
                </div>
              </div>
            ))}
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              <span>Equal Housing Lender · Transparent Fixed APR Schedule</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
