import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Globe2,
  Landmark,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {ASSET_PATHS, useBanking} from '../context/BankingContext';

export type PublicPage =
  | 'home'
  | 'personal_banking'
  | 'corporate_banking'
  | 'loan'
  | 'stock_market'
  | 'treasury_bill'
  | 'growth'
  | 'about'
  | 'career'
  | 'zelle'
  | 'cashapp'
  | 'crypto';

interface PublicFooterProps {
  onNavigatePage: (page: PublicPage, hash?: string) => void;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onOpenAdmin: () => void;
  onOpenContact: () => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({
  onNavigatePage,
  onOpenLogin,
  onOpenRegister,
  onOpenAdmin,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();

  return (
    <footer className="bg-[#0B192C] text-slate-400 py-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm">
        <div>
          <button
            type="button"
            onClick={() => onNavigatePage('home')}
            className="font-display font-bold text-white hover:text-[#10B981] transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
          >
            {siteSettings.siteName}
          </button>
          <p className="text-xs text-slate-400 mt-1">
            Member FDIC · Equal Housing Lender · Routing {siteSettings.defaultRoutingNumber}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <button
            type="button"
            onClick={() => onNavigatePage('personal_banking')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Personal Banking
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('corporate_banking')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Corporates Banking
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('loan')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Loan
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('treasury_bill')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Treasury Bill
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('zelle')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Zelle
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('cashapp')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Cash App
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('crypto')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Crypto Payment
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('about')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('career')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Career
          </button>
          <button type="button" onClick={onOpenContact} className="hover:text-white transition-colors cursor-pointer">
            Contact
          </button>
          <button type="button" onClick={onOpenRegister} className="hover:text-white transition-colors cursor-pointer">
            Open Account
          </button>
          <button type="button" onClick={onOpenLogin} className="hover:text-white transition-colors cursor-pointer">
            Customer Login
          </button>
          <button type="button" onClick={onOpenAdmin} className="text-[#10B981] hover:underline cursor-pointer">
            Admin Portal
          </button>
        </div>
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {siteSettings.siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

interface CompanyPageProps {
  onNavigatePage: (page: PublicPage, hash?: string) => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenContact: () => void;
}

export const AboutUsPage: React.FC<CompanyPageProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <main className="bg-[#F8FAFC]">
      {/* Hero Banner */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#10B981] mb-3">
              Company · About {siteSettings.siteName}
            </p>
            <h1
              className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
            >
              Institutional Custody, Cross-Border Treasury &amp; Modern Private Banking
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              {siteSettings.siteName} bridges traditional fiduciary banking with modern digital settlement rails—operating regulated treasury corridors across North America, Europe, and the Middle East from our New York Headquarters and Riyadh Financial District branch.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                <span>Open an Account</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('career')}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
              >
                Explore Careers
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-white/15 bg-[#1E3E62]/30 h-80">
            {!imgFailed ? (
              <img
                src={ASSET_PATHS.wealthSuite}
                alt="Apex Capital Bank executive advisory suite"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-300">
                <Landmark className="h-12 w-12 text-[#10B981] mb-3" />
                <p className="font-display font-semibold">{siteSettings.siteName}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Institutional Metrics Row */}
      <section className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-3xl font-bold text-[#0B192C] tabular-nums">$18.4B</p>
            <p className="text-xs text-slate-500 mt-1">Assets Under Institutional Custody</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-[#0B192C] font-mono tabular-nums">
              {siteSettings.defaultRoutingNumber}
            </p>
            <p className="text-xs text-slate-500 mt-1">Primary ABA Clearing Routing</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-[#0B192C] tabular-nums">140+</p>
            <p className="text-xs text-slate-500 mt-1">Global SWIFT &amp; FX Corridors</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-[#10B981] tabular-nums">2 Hubs</p>
            <p className="text-xs text-slate-500 mt-1">New York HQ &amp; Riyadh KAFD Branch</p>
          </div>
        </div>
      </section>

      {/* Heritage & Governance Narrative */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">01. Our Charter &amp; Mission</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight" style={{textWrap: 'balance'}}>
              Built for Accountable Capital Movement Without Legacy Friction
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              {siteSettings.siteName} was founded to serve individuals, family offices, and global operating enterprises that demand institutional-grade custody alongside immediate digital execution. Rather than fragmenting checking balances, international wires, peer-to-peer payouts, credit lines, and digital asset transfers across disconnected vendors, our unified ledger executes every rail under a single auditable architecture.
            </p>
            <p>
              Every client account begins with structured three-step Know-Your-Customer (KYC) onboarding and verified Next-of-Kin beneficiary registration. Upon enrollment, accounts receive a dedicated 12-digit ledger number linked directly to ABA routing{' '}
              <span className="font-mono font-semibold text-[#0B192C]">{siteSettings.defaultRoutingNumber}</span> and SWIFT{' '}
              <span className="font-mono font-semibold text-[#0B192C]">{siteSettings.swiftCode}</span>.
            </p>
            <p>
              Security governance sits at the core of our clearing model. Our compliance desk maintains configurable multi-stage transfer code verification—enforcing sequential Tax, IMF, and Insurance authorization codes on high-value domestic, international, and crypto disbursements whenever institutional risk policies require enhanced clearance.
            </p>
          </div>
        </div>
      </section>

      {/* Core Banking Pillars */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">02. Institutional Pillars</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Comprehensive Banking Capabilities Under One Roof
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <Landmark className="h-5 w-5 text-[#1E3E62] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Core Checking, Savings &amp; Business Premier
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Immediate 12-digit account issuance, downloadable official PDF Account Statements, remote front-and-back check capture, and real-time Fedwire/ACH settlement.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <Globe2 className="h-5 w-5 text-[#1E3E62] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Multi-Currency FX &amp; Cross-Border Wires
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Direct SWIFT disbursements across 140+ countries plus live institutional FX conversion across USD, EUR, GBP, SAR, AED, USDC, BTC, and ETH.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <LockKeyhole className="h-5 w-5 text-[#10B981] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Credit Lines, Commercial Loans &amp; Cards
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tailored personal, business expansion, and mortgage bridge loans paired with Apex Platinum and Apex Black virtual and physical metal credit cards.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Global Branch Footprint */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono text-[#1E3E62] mb-2">03. Global Presence</p>
              <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
                Our Flagship Offices
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="text-sm font-semibold text-[#1E3E62] hover:text-[#0B192C] cursor-pointer whitespace-nowrap"
            >
              Contact Branch Desks →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-7 space-y-3">
              <div className="flex items-center gap-2 text-[#1E3E62] text-xs font-mono">
                <Building2 className="h-4 w-4 text-[#10B981]" />
                <span>North America Flagship Headquarters</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0B192C]">
                {siteSettings.nyBranchName}
              </h3>
              <p className="text-sm text-slate-600 flex items-start gap-2">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{siteSettings.bankAddress}</span>
              </p>
              <p className="text-xs font-mono text-slate-500">
                Email: {siteSettings.nyBranchEmail} · Tel: {siteSettings.nyBranchPhone}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-7 space-y-3">
              <div className="flex items-center gap-2 text-[#1E3E62] text-xs font-mono">
                <Building2 className="h-4 w-4 text-[#10B981]" />
                <span>MENA Regional Treasury Hub</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0B192C]">
                {siteSettings.saBranchName}
              </h3>
              <p className="text-sm text-slate-600 flex items-start gap-2">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{siteSettings.saBranchAddress}</span>
              </p>
              <p className="text-xs font-mono text-slate-500">
                Email: {siteSettings.saBranchEmail} · Tel: {siteSettings.saBranchPhone}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

interface JobOpening {
  id: string;
  title: string;
  department: 'Treasury & Markets' | 'Engineering' | 'Risk & Compliance' | 'Client Advisory';
  location: string;
  type: string;
  compensation: string;
  summary: string;
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-01',
    title: 'Senior Treasury Settlement Engineer',
    department: 'Engineering',
    location: 'New York, NY (Hybrid)',
    type: 'Full-Time',
    compensation: '$185,000 – $225,000',
    summary:
      'Architect deterministic ledger engines, Fedwire/SWIFT ISO 20022 pipelines, and real-time multi-rail balance reconciliation services.',
  },
  {
    id: 'job-02',
    title: 'Director of Cross-Border FX & Liquidity',
    department: 'Treasury & Markets',
    location: 'Riyadh, KAFD · Saudi Arabia',
    type: 'Full-Time',
    compensation: '$210,000 – $260,000',
    summary:
      'Lead SAR/USD/EUR institutional liquidity corridors, intraday desk pricing, and sovereign/corporate client foreign exchange execution.',
  },
  {
    id: 'job-03',
    title: 'AML, KYC & Transfer Authorization Officer',
    department: 'Risk & Compliance',
    location: 'New York, NY',
    type: 'Full-Time',
    compensation: '$145,000 – $175,000',
    summary:
      'Oversee enhanced due diligence, Next-of-Kin custody compliance, and multi-stage Tax/IMF/Insurance transfer governance workflows.',
  },
  {
    id: 'job-04',
    title: 'Private Wealth Relationship Manager',
    department: 'Client Advisory',
    location: 'Riyadh, KAFD · Saudi Arabia',
    type: 'Full-Time',
    compensation: '$160,000 – $205,000 + Bonus',
    summary:
      'Advise high-net-worth families and institutional treasurers on Business Premier accounts, bridge financing, and Apex Black card facilities.',
  },
  {
    id: 'job-05',
    title: 'Digital Asset Custody & Payment Architect',
    department: 'Engineering',
    location: 'New York, NY or Remote (US)',
    type: 'Full-Time',
    compensation: '$175,000 – $215,000',
    summary:
      'Build institutional USDC, USDT, BTC, and ETH settlement workflows integrated with bank-grade ledger security and audit statements.',
  },
];

export const CareerPage: React.FC<CompanyPageProps> = ({onOpenContact}) => {
  const {siteSettings} = useBanking();
  const [deptFilter, setDeptFilter] = useState<'All' | JobOpening['department']>('All');
  const [applyingRole, setApplyingRole] = useState<JobOpening | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantLink, setApplicantLink] = useState('');
  const [applicantResume, setApplicantResume] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [submittedRoles, setSubmittedRoles] = useState<Record<string, boolean>>({});

  const filteredJobs = useMemo(() => {
    if (deptFilter === 'All') return JOB_OPENINGS;
    return JOB_OPENINGS.filter((j) => j.department === deptFilter);
  }, [deptFilter]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingRole) return;
    setSubmittedRoles((prev) => ({...prev, [applyingRole.id]: true}));
    setApplyingRole(null);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantLink('');
    setApplicantResume('');
    setApplicantNote('');
  };

  return (
    <main className="bg-[#F8FAFC]">
      {/* Hero */}
      <section className="bg-[#0B192C] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-mono text-[#10B981] mb-3">
            Company · Careers at {siteSettings.siteName}
          </p>
          <h1
            className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5 max-w-3xl"
            style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance'}}
          >
            Build the Infrastructure Behind Global Custody &amp; Real-Time Settlement
          </h1>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
            At {siteSettings.siteName}, engineers, quantitative treasury specialists, compliance officers, and private bankers collaborate directly across New York and Riyadh to deliver transparent, fault-tolerant banking.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#open-roles"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold"
            >
              <span>View Open Roles ({JOB_OPENINGS.length})</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium cursor-pointer"
            >
              Contact Recruiting Desk
            </button>
          </div>
        </div>
      </section>

      {/* Why Apex Capital Bank */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-[#1E3E62] mb-2">Life &amp; Standards</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
              Why Financial Technologists &amp; Advisors Choose {siteSettings.siteName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <Briefcase className="h-5 w-5 text-[#1E3E62] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Global Corridor Mobility
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Work alongside treasury and engineering leaders operating out of Park Avenue in New York and King Abdullah Financial District (KAFD) in Riyadh, with paid cross-office rotations.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <ShieldCheck className="h-5 w-5 text-[#10B981] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Top-Quartile Compensation &amp; Ownership
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Competitive institutional base salaries, performance-tied annual cash bonuses, private healthcare coverage for families, and an annual $5,000 credential &amp; research stipend.
              </p>
            </article>

            <article className="p-7 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <Landmark className="h-5 w-5 text-[#1E3E62] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                High-Autonomy Small Teams
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No bureaucratic committee layers. Product engineers ship directly alongside clearing officers and relationship managers serving real institutional capital.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="open-roles" className="py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-[#1E3E62] mb-1">Open Positions</p>
              <h2 className="font-display text-3xl font-bold text-[#0B192C] tracking-tight">
                Current Opportunities
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg text-xs">
              {(
                ['All', 'Engineering', 'Treasury & Markets', 'Risk & Compliance', 'Client Advisory'] as const
              ).map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDeptFilter(dept)}
                  className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    deptFilter === dept
                      ? 'bg-white text-[#0B192C] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredJobs.map((job) => {
              const applied = submittedRoles[job.id];
              return (
                <div
                  key={job.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#1E3E62]">{job.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#0B192C]">{job.compensation}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B192C]">{job.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{job.summary}</p>
                  </div>

                  <div className="shrink-0">
                    {applied ? (
                      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                        <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                        <span>Application Received</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setApplyingRole(job)}
                        className="px-5 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Apply for Role
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role Application Modal */}
      {applyingRole && (
        <div className="fixed inset-0 z-50 bg-[#0B192C]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-lg my-8 overflow-hidden">
            <div className="px-6 py-4 bg-[#0B192C] text-white flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-base">Apply: {applyingRole.title}</h3>
                <p className="text-xs text-slate-300 mt-0.5">{applyingRole.location}</p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingRole(null)}
                aria-label="Close job application"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Jordan Vance"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  placeholder="jordan@domain.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">LinkedIn / GitHub URL</label>
                <input
                  type="url"
                  value={applicantLink}
                  onChange={(e) => setApplicantLink(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                />
              </div>
              <label className="border border-dashed border-slate-300 hover:border-[#1E3E62] rounded-xl p-3.5 bg-[#F8FAFC] cursor-pointer flex items-center gap-3">
                <Upload className="h-4 w-4 text-[#1E3E62] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#0B192C]">Upload CV / Resume (PDF or DOCX)</p>
                  <p className="text-xs text-slate-500 truncate">{applicantResume || 'No file selected'}</p>
                </div>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setApplicantResume(f.name);
                  }}
                />
              </label>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Brief Cover Note</label>
                <textarea
                  rows={3}
                  required
                  value={applicantNote}
                  onChange={(e) => setApplicantNote(e.target.value)}
                  placeholder="Share relevant experience in banking, treasury, or distributed systems..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setApplyingRole(null)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-xs font-semibold cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
