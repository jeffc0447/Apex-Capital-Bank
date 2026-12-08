import React from 'react';
import {
  ArrowRight,
  Bitcoin,
  CheckCircle2,
  LockKeyhole,
  Send,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {useBanking} from '../context/BankingContext';
import type {PublicPage} from './PublicCompanyPages';

interface PaymentServicePageProps {
  onNavigatePage: (page: PublicPage, hash?: string) => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenContact: () => void;
}

const PaymentRailSwitcher: React.FC<{
  active: 'zelle' | 'cashapp' | 'crypto';
  onNavigatePage: (page: PublicPage) => void;
}> = ({active, onNavigatePage}) => (
  <div className="bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
      <span className="text-slate-500 font-medium">Payment Services</span>
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
        {(
          [
            {id: 'zelle', label: 'Zelle'},
            {id: 'cashapp', label: 'Cash App'},
            {id: 'crypto', label: 'Crypto Payment'},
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

export const ZelleServicePage: React.FC<PaymentServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenLogin,
}) => {
  const {siteSettings} = useBanking();

  return (
    <main className="bg-[#F8FAFC]">
      <PaymentRailSwitcher active="zelle" onNavigatePage={onNavigatePage} />

      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Payments · Instant Bank-to-Bank Transfers
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Send &amp; Receive Money Directly with Zelle
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Move US dollars directly from your {siteSettings.siteName} Checking or Business Premier account to enrolled recipients across thousands of US banking institutions using only an email address or US mobile number.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Send with Zelle</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenRegister}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Open Checking Account
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <Send className="h-6 w-6 text-[#10B981]" />
              <span className="text-xs font-mono text-slate-300">Direct Clearing · USD</span>
            </div>
            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Settlement Speed</span>
                <span className="font-mono font-semibold text-white">Minutes (Real-Time)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Network Transfer Fee</span>
                <span className="font-mono font-semibold text-[#10B981]">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Daily Personal Limit</span>
                <span className="font-mono font-semibold text-white tabular-nums">$3,500.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Business Premier Limit</span>
                <span className="font-mono font-semibold text-white tabular-nums">$15,000.00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Zelle Works */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">How It Works</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Three Steps from Your Ledger to Any Enrolled US Account
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <p className="font-mono text-xs text-[#1E3E62] mb-2">01. Select Recipient</p>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Email or Mobile Verification
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Open the Zelle panel inside your Client Dashboard and enter the counterparty&apos;s verified email address or 10-digit US mobile number—no external account or routing numbers needed.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <p className="font-mono text-xs text-[#1E3E62] mb-2">02. Security Authorization</p>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Transfer Code Protection
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every Zelle disbursement passes through our encrypted clearing loader and enforces any account-level Tax, IMF, or Insurance verification codes configured by compliance.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <p className="font-mono text-xs text-[#1E3E62] mb-2">03. Instant Settlement</p>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Unified Statement Record
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Funds settle directly between banks with no intermediate wallet holding, generating an instant reference number and entry on your official PDF Account Statement.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Safeguards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-mono text-[#1E3E62] mb-2">Bank-Grade Controls</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight mb-4">
              Why Businesses &amp; Private Clients Use Zelle Through {siteSettings.siteName}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Unlike standalone peer-to-peer apps that hold balances outside FDIC custody, Zelle at {siteSettings.siteName} settles directly against your verified checking ledger with instant SMTP email transaction alerts.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7 space-y-4 text-sm">
            {[
              'Direct bank-to-bank settlement without third-party float',
              'Zero fee for sending or receiving standard US domestic transfers',
              'Real-time ledger updates and downloadable official statements',
              'Protected by 4-digit security PIN and optional Transfer Code gates',
            ].map((point) => (
              <div key={point} className="flex items-start gap-3">
                <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                <span className="text-slate-700">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export const CashAppServicePage: React.FC<PaymentServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenLogin,
}) => {
  const {siteSettings} = useBanking();

  return (
    <main className="bg-[#F8FAFC]">
      <PaymentRailSwitcher active="cashapp" onNavigatePage={onNavigatePage} />

      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Payments · Direct $Cashtag Disbursements
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Instant Cash App Payouts from Your Bank Balance
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Disburse contractor compensation, vendor settlements, and personal remittances directly to any verified <span className="font-mono text-white">$Cashtag</span> handle from your {siteSettings.siteName} portal without manual debit card linking.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Launch Cash App Payout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenRegister}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Open an Account
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <Smartphone className="h-6 w-6 text-[#10B981]" />
              <span className="text-xs font-mono text-slate-300">$Cashtag Rail · Instant</span>
            </div>
            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Addressing Format</span>
                <span className="font-mono font-semibold text-white">$Cashtag Handle</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Clearing Window</span>
                <span className="font-mono font-semibold text-[#10B981]">Instant Settlement</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Minimum Payout</span>
                <span className="font-mono font-semibold text-white tabular-nums">$1.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Audit &amp; Receipts</span>
                <span className="font-mono font-semibold text-white">Auto-Logged in Ledger</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">Payout Architecture</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Built for Fast Freelancer, Creator &amp; Consumer Remittances
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <p className="font-mono text-xs text-[#1E3E62] mb-2">01. Automatic Formatting</p>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Verified $Cashtag Routing
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Enter the recipient&apos;s <span className="font-mono">$Cashtag</span> and payment memo in the Cash App Payout workspace. Our clearing engine automatically normalizes tags and validates available balance prior to execution.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <p className="font-mono text-xs text-[#1E3E62] mb-2">02. Compliance Controls</p>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Real-Time Progress &amp; Verification
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Transfers run through our deterministic 0–100% settlement indicator and respect per-account Tax, IMF, and Insurance verification codes whenever enabled by your treasury administrator.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <p className="font-mono text-xs text-[#1E3E62] mb-2">03. Statement Transparency</p>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Full Accounting Trail
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every Cash App payout is tagged with a unique <span className="font-mono">ACB-</span> reference, payment memo, and date on your Account Statement for effortless tax and expense reconciliation.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
};

export const CryptoPaymentServicePage: React.FC<PaymentServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenLogin,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();

  const networks = [
    {
      asset: 'USD Coin (USDC)',
      networks: 'Ethereum (ERC-20) · Solana · Tron',
      settlement: 'Under 2 Minutes',
      useCase: 'Institutional supplier & treasury settlement',
    },
    {
      asset: 'Tether (USDT)',
      networks: 'Tron (TRC-20) · Ethereum (ERC-20)',
      settlement: 'Under 2 Minutes',
      useCase: 'Cross-border trade & vendor disbursements',
    },
    {
      asset: 'Bitcoin (BTC)',
      networks: 'Bitcoin Mainnet',
      settlement: '10–30 Minutes',
      useCase: 'Treasury reserve & high-value transfer',
    },
    {
      asset: 'Ethereum (ETH)',
      networks: 'Ethereum (ERC-20)',
      settlement: 'Under 3 Minutes',
      useCase: 'Protocol settlement & digital custody',
    },
  ];

  return (
    <main className="bg-[#F8FAFC]">
      <PaymentRailSwitcher active="crypto" onNavigatePage={onNavigatePage} />

      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Payments · Institutional Digital Asset Settlement
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Convert USD Balances into Settled Crypto Payments
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Fund external wallets directly from your regulated {siteSettings.siteName} USD balance across USDC, USDT, Bitcoin, and Ethereum—complete with bank-grade authorization codes and downloadable statement reporting.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Execute Crypto Payment</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenRegister}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Open Treasury Account
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <Bitcoin className="h-6 w-6 text-[#10B981]" />
              <span className="text-xs font-mono text-slate-300">Multi-Chain Desk</span>
            </div>
            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Supported Assets</span>
                <span className="font-mono font-semibold text-white">USDC · USDT · BTC · ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Funding Source</span>
                <span className="font-mono font-semibold text-white">Direct USD Ledger</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Security Controls</span>
                <span className="font-mono font-semibold text-[#10B981]">Tax / IMF / Insurance Gates</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">FX Desk Integration</span>
                <span className="font-mono font-semibold text-white">Live Admin Pricing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Networks Table */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">Supported Rails</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Digital Assets &amp; Clearing Networks
            </h2>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3.5 px-6 font-medium">Digital Asset</th>
                  <th className="py-3.5 px-4 font-medium">Supported Networks</th>
                  <th className="py-3.5 px-4 font-medium">Indicative Settlement</th>
                  <th className="py-3.5 px-6 font-medium">Primary Institutional Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {networks.map((item) => (
                  <tr key={item.asset} className="hover:bg-slate-50/70">
                    <td className="py-4 px-6 font-semibold text-[#0B192C] whitespace-nowrap">{item.asset}</td>
                    <td className="py-4 px-4 font-mono text-xs text-slate-700">{item.networks}</td>
                    <td className="py-4 px-4 font-mono text-xs text-[#10B981] font-semibold whitespace-nowrap">
                      {item.settlement}
                    </td>
                    <td className="py-4 px-6 text-slate-600">{item.useCase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <LockKeyhole className="h-5 w-5 text-[#1E3E62] mb-3" />
            <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2">
              Sequential Authorization Engine
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              High-value digital asset transfers pass through our 0–100% clearing workflow and validate required Tax, IMF, and Insurance codes before broadcast—eliminating unauthorized wallet drains.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between">
            <div>
              <ShieldCheck className="h-5 w-5 text-[#10B981] mb-3" />
              <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2">
                Operations Desk Oversight &amp; Reversals
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Every Crypto Pay order appears in our Operations Desk ledger with transparent status tracking and full USD audit reconciliation on your Account Statement.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="self-start text-xs font-semibold text-[#1E3E62] hover:text-[#0B192C] cursor-pointer"
            >
              Speak with Digital Assets Desk →
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
