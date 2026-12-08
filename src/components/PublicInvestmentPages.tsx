import React from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Landmark,
  LineChart,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {useBanking} from '../context/BankingContext';
import type {PublicPage} from './PublicCompanyPages';

interface InvestmentServicePageProps {
  onNavigatePage: (page: PublicPage, hash?: string) => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenContact: () => void;
}

const InvestmentSwitcher: React.FC<{
  active: 'stock_market' | 'treasury_bill' | 'growth';
  onNavigatePage: (page: PublicPage) => void;
}> = ({active, onNavigatePage}) => (
  <div className="bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
      <span className="text-slate-500 font-medium">Investment Solutions</span>
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
        {(
          [
            {id: 'stock_market', label: 'Stock Market'},
            {id: 'treasury_bill', label: 'Treasury Bill'},
            {id: 'growth', label: 'Growth'},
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

export const StockMarketPage: React.FC<InvestmentServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();

  return (
    <main className="bg-[#F8FAFC]">
      <InvestmentSwitcher active="stock_market" onNavigatePage={onNavigatePage} />

      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Investment · Global Equities &amp; Brokerage Desk
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Direct Stock Market Execution Linked to Your Bank Ledger
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Access listed equities, institutional ETFs, and cross-border exchanges across NYSE, NASDAQ, London LSE, and Saudi Tadawul directly from your funded {siteSettings.siteName} brokerage mandate—without third-party wire delays.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Open Investment Account</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Consult Equities Desk
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <BarChart3 className="h-6 w-6 text-[#10B981]" />
              <span className="text-xs font-mono text-slate-300">Equities &amp; ETFs</span>
            </div>
            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Primary Exchanges</span>
                <span className="font-mono font-semibold text-white">NYSE · NASDAQ · Tadawul</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">US Equity Commissions</span>
                <span className="font-mono font-semibold text-[#10B981]">$0.00 Standard</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Dividend Settlement</span>
                <span className="font-mono font-semibold text-white">Direct to Bank Balance</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Custody Structure</span>
                <span className="font-mono font-semibold text-white">Segregated Institutional</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Equity Capabilities */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
            <p className="font-mono text-xs text-[#1E3E62] mb-2">01. Same-Ledger Funding</p>
            <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
              Instant Settlement Power
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Deploy capital straight from your Checking or Business Premier balance into large-cap equities and sector ETFs without waiting 3–5 business days for external clearing.
            </p>
          </article>

          <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
            <p className="font-mono text-xs text-[#1E3E62] mb-2">02. Cross-Market Reach</p>
            <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
              US &amp; MENA Listed Markets
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Backed by our New York and Riyadh desks, allocate across S&amp;P 500 leaders, European blue chips, and GCC flagship public listings in one consolidated statement.
            </p>
          </article>

          <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
            <p className="font-mono text-xs text-[#1E3E62] mb-2">03. Dividend &amp; Tax Reporting</p>
            <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
              Automated Cash Sweeps
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Choose automated dividend reinvestment (DRIP) or route quarterly cash distributions directly into your checking balance with clean year-end tax schedules.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
};

export const TreasuryBillPage: React.FC<InvestmentServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();

  const tbillTerms = [
    {term: '4-Week US Treasury Bill', yield: '4.78%', minInvest: '$1,000', taxNote: 'State & Local Tax Exempt'},
    {term: '13-Week US Treasury Bill', yield: '4.85%', minInvest: '$1,000', taxNote: 'State & Local Tax Exempt'},
    {term: '26-Week US Treasury Bill', yield: '4.89%', minInvest: '$1,000', taxNote: 'State & Local Tax Exempt'},
    {term: '52-Week US Treasury Bill', yield: '4.92%', minInvest: '$1,000', taxNote: 'State & Local Tax Exempt'},
  ];

  return (
    <main className="bg-[#F8FAFC]">
      <InvestmentSwitcher active="treasury_bill" onNavigatePage={onNavigatePage} />

      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Investment · Sovereign Fixed Income &amp; Cash Management
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Direct Treasury Bill Custody &amp; Sovereign Yield Ladders
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Preserve principal and capture up to <span className="font-mono text-[#10B981] font-semibold">4.92%</span> annualized yield backed by the full faith and credit of the United States Government—managed directly alongside your {siteSettings.siteName} operating cash.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Start T-Bill Allocation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Request Institutional Schedule
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <Landmark className="h-6 w-6 text-[#10B981]" />
              <span className="text-xs font-mono text-slate-300">Sovereign Custody</span>
            </div>
            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Indicative Annual Yield</span>
                <span className="font-mono font-semibold text-[#10B981] tabular-nums">4.78% – 4.92%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Maturity Maturations</span>
                <span className="font-mono font-semibold text-white">4W · 13W · 26W · 52W</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">State &amp; Local Tax</span>
                <span className="font-mono font-semibold text-white">Exempt (US T-Bills)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Custody Fee</span>
                <span className="font-mono font-semibold text-white">$0.00 on Held-to-Maturity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maturity Ladder Table */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">Indicative Treasury Schedule</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Structured Maturities with Automated Rollover
            </h2>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3.5 px-6 font-medium">Treasury Instrument</th>
                  <th className="py-3.5 px-4 font-medium">Indicative Yield</th>
                  <th className="py-3.5 px-4 font-medium">Minimum Allocation</th>
                  <th className="py-3.5 px-6 font-medium">Tax Treatment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tbillTerms.map((row) => (
                  <tr key={row.term} className="hover:bg-slate-50/70">
                    <td className="py-4 px-6 font-semibold text-[#0B192C] whitespace-nowrap">{row.term}</td>
                    <td className="py-4 px-4 font-mono font-bold text-[#10B981] tabular-nums">{row.yield}</td>
                    <td className="py-4 px-4 font-mono text-slate-700 tabular-nums">{row.minInvest}</td>
                    <td className="py-4 px-6 text-slate-600">{row.taxNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};

export const GrowthPage: React.FC<InvestmentServicePageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();

  return (
    <main className="bg-[#F8FAFC]">
      <InvestmentSwitcher active="growth" onNavigatePage={onNavigatePage} />

      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Investment · Long-Term Capital Appreciation
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Disciplined Multi-Asset Growth Portfolios
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              Compound private wealth over 3-to-15-year horizons through {siteSettings.siteName}&apos;s institutional Growth sleeves—combining global technology equities, real assets, and private credit with automated quarterly rebalancing.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Open Growth Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Schedule Portfolio Review
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1E3E62]/35 border border-white/15 rounded-xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <TrendingUp className="h-6 w-6 text-[#10B981]" />
              <span className="text-xs font-mono text-slate-300">Managed Advisory</span>
            </div>
            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Core Equity &amp; Growth Sleeve</span>
                <span className="font-mono font-semibold text-white">70% Global Equities</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Fixed Income &amp; T-Bills</span>
                <span className="font-mono font-semibold text-white">20% Sovereign Reserve</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Private Credit &amp; Real Assets</span>
                <span className="font-mono font-semibold text-[#10B981]">10% Yield Enhancer</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Rebalancing Cadence</span>
                <span className="font-mono font-semibold text-white">Quarterly Automated</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Strategies */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3">
            <LineChart className="h-5 w-5 text-[#1E3E62]" />
            <h3 className="font-display text-lg font-bold text-[#0B192C]">
              Core Compounding Growth
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Broad exposure to cash-generative global enterprises paired with automated dividend reinvestment and tax-loss harvesting.
            </p>
            <div className="pt-2 space-y-1.5 text-xs text-slate-700">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                <span>Targeted 5–10+ year horizon</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                <span>Low-cost institutional index core</span>
              </p>
            </div>
          </article>

          <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3">
            <TrendingUp className="h-5 w-5 text-[#10B981]" />
            <h3 className="font-display text-lg font-bold text-[#0B192C]">
              Global Innovation &amp; Frontier
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Concentrated sleeve targeting semiconductor infrastructure, cloud compute, energy transition, and Gulf Vision industrial growth.
            </p>
            <div className="pt-2 space-y-1.5 text-xs text-slate-700">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                <span>New York &amp; Riyadh research coverage</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                <span>Strict single-position risk caps</span>
              </p>
            </div>
          </article>

          <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3">
            <ShieldCheck className="h-5 w-5 text-[#0B192C]" />
            <h3 className="font-display text-lg font-bold text-[#0B192C]">
              Balanced Treasury + Growth
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pair equity appreciation with a laddered US Treasury Bill cushion so liquidity remains accessible without forced selling.
            </p>
            <div className="pt-2 space-y-1.5 text-xs text-slate-700">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                <span>Drawdown buffer via T-Bills</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                <span>Borrow against holdings via Bridge Loans</span>
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
};
