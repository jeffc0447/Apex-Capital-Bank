import React, {useEffect, useState} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight, Globe2, Landmark, LockKeyhole, ShieldCheck} from 'lucide-react';
import {ASSET_PATHS, useBanking} from '../context/BankingContext';
import type {PublicPage} from './PublicCompanyPages';

interface PublicLandingProps {
  onNavigatePage: (page: PublicPage, hash?: string) => void;
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  onOpenContact: () => void;
}

const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: ASSET_PATHS.heroArchitecture,
    alt: 'Apex Capital Bank glass and marble architectural headquarters lobby',
    headline: 'Next-Generation Digital Banking',
    subtitle:
      'Secure multi-currency checking, institutional custody, and real-time domestic and international settlement from a single unified ledger.',
  },
  {
    id: 'slide-2',
    image: ASSET_PATHS.heroTreasury,
    alt: 'Private wealth advisory boardroom overlooking city skyline at dusk',
    headline: 'Seamless Global Transfers',
    subtitle:
      'Move capital across borders via Fedwire, SWIFT, Zelle, and digital asset rails with multi-stage authorization controls and transparent settlement.',
  },
];

export const PublicLanding: React.FC<PublicLandingProps> = ({
  onNavigatePage,
  onOpenRegister,
  onOpenLogin,
  onOpenContact,
}) => {
  const {siteSettings} = useBanking();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      {/* Hero Carousel */}
      <section id="home" className="relative h-[78vh] min-h-[540px] max-h-[760px] overflow-hidden bg-[#0B192C]">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {!failedImages[slide.id] ? (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({...prev, [slide.id]: true}))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0B192C] via-[#1E3E62] to-[#0F172A] flex items-center justify-center">
                  <Landmark className="h-24 w-24 text-white/15" aria-hidden="true" />
                </div>
              )}

              {/* Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/90 via-[#0B192C]/70 to-[#0B192C]/40" />

              <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
                <div className="max-w-2xl text-white">
                  <p className="text-sm font-medium text-[#10B981] mb-3 tracking-wide">
                    {siteSettings.siteName} · Routing {siteSettings.defaultRoutingNumber}
                  </p>
                  <h1
                    className="font-display font-bold tracking-tight leading-[1.1] text-white mb-5"
                    style={{fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', textWrap: 'balance'}}
                  >
                    {slide.headline}
                  </h1>
                  <p className="text-base md:text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={onOpenRegister}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Open an Account</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenLogin}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Access Online Banking</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Carousel Controls */}
        <div className="absolute bottom-6 left-0 right-0 z-20 max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentSlide ? 'w-10 bg-[#10B981]' : 'w-4 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Previous slide"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Core Banking & Investment Bento Section */}
      <section id="banking" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <h2
              className="font-display text-3xl md:text-4xl font-bold text-[#0B192C] tracking-tight mb-3"
              style={{textWrap: 'balance'}}
            >
              Structured Accounts &amp; Global Treasury Infrastructure
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Built for individuals, family offices, and operating businesses requiring immediate account issuance, deterministic wire routing, and multi-rail digital settlement.
            </p>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono text-[#1E3E62] mb-2">01. Core Deposit Accounts</p>
                <h3 className="font-display text-2xl font-bold text-[#0B192C] mb-3">
                  Instant 12-Digit Account Issuance &amp; Fedwire Routing
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed max-w-xl">
                  Complete our three-step identity and beneficiary onboarding pipeline to receive an active 12-digit account number paired with direct domestic routing{' '}
                  <span className="font-mono text-[#0B192C] font-medium">{siteSettings.defaultRoutingNumber}</span>.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-slate-500">Account Options</p>
                  <p className="text-sm font-semibold text-[#0B192C] mt-1">Checking · Savings · Premier</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Remote Check Clearing</p>
                  <p className="text-sm font-semibold text-[#0B192C] mt-1">Front &amp; Back Capture</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Transfer Authorizations</p>
                  <p className="text-sm font-semibold text-[#0B192C] mt-1">Configurable Security Codes</p>
                </div>
              </div>
            </article>

            <article id="investment" className="bg-[#0B192C] text-white rounded-xl p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono text-[#10B981] mb-2">02. Investment &amp; Credit</p>
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  Private Liquidity &amp; Term Facilities
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Apply for structured personal credit lines, commercial bridge financing, and treasury yield accounts directly from your client portal.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Treasury Custody</p>
                  <p className="text-lg font-mono font-semibold text-white tabular-nums mt-0.5">4.85% APY</p>
                </div>
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="px-4 py-2 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            </article>

            <article className="bg-white border border-slate-200 rounded-xl p-7">
              <p className="text-xs font-mono text-[#1E3E62] mb-2">03. Consumer &amp; P2P Rails</p>
              <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2">
                Zelle, Cash App &amp; Bill Settlement
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Dispatch instant peer-to-peer transfers, utility payments, and municipal tax obligations through a unified authorization workflow.
              </p>
            </article>

            <article className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-lg">
                <p className="text-xs font-mono text-[#1E3E62] mb-2">04. Cross-Border &amp; Digital Asset Clearing</p>
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-2">
                  International SWIFT Wires &amp; Crypto Payout Settlement
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Execute international wires and BTC, ETH, or USDC institutional payouts protected by sequential Tax, IMF, and Insurance verification gates when enabled.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigatePage('zelle')}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 hover:border-[#0B192C] text-[#0B192C] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Zelle · Cash App · Crypto →
                </button>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="px-5 py-2.5 rounded-lg bg-[#1E3E62] hover:bg-[#0B192C] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Explore Client Portal
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* About Us & Institutional Proof Split */}
      <section id="about" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[340px]">
              {!failedImages['wealth-suite'] ? (
                <img
                  src={ASSET_PATHS.wealthSuite}
                  alt="Apex Capital Bank private wealth consultation suite"
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({...prev, 'wealth-suite': true}))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
                  <Globe2 className="h-12 w-12 mb-3 text-[#1E3E62]" />
                  <p className="font-display font-semibold text-[#0B192C]">Private Wealth Advisory</p>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-mono text-[#1E3E62] mb-2">Institutional Governance</p>
                <h2
                  className="font-display text-3xl font-bold text-[#0B192C] tracking-tight mb-4"
                  style={{textWrap: 'balance'}}
                >
                  Disciplined Custody Backed by Multi-Stage Compliance
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  Every newly opened account undergoes KYC document verification and Next-of-Kin registration before treasury funding. Administrative transfer authorization controls allow tailored security verification for high-value domestic, international, and digital asset disbursements.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                <div>
                  <p className="font-display text-2xl font-bold text-[#0B192C] tabular-nums">$18.4B</p>
                  <p className="text-xs text-slate-500 mt-1">Assets Under Institutional Custody</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0B192C] font-mono tabular-nums">
                    {siteSettings.defaultRoutingNumber}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Primary ABA Clearing Routing</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0B192C] tabular-nums">140+</p>
                  <p className="text-xs text-slate-500 mt-1">Global Settlement Corridors</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#10B981] tabular-nums">24/7</p>
                  <p className="text-xs text-slate-500 mt-1">Clearing House Desk Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Architecture & Account Opening Showcase (Replacing Contact Form Section) */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-[#1E3E62] mb-2">Security &amp; Client Onboarding</p>
              <h2
                className="font-display text-3xl font-bold text-[#0B192C] tracking-tight"
                style={{textWrap: 'balance'}}
              >
                Three-Stage Verification from Enrollment to Global Settlement
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="text-sm font-semibold text-[#1E3E62] hover:text-[#0B192C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Speak with Advisory Desk →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white border border-slate-200 rounded-xl p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[#1E3E62]">01. Identity &amp; Next of Kin</span>
                <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Verified KYC Enrollment
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every application pairs government-issued identity documentation and beneficiary records with an instant 12-digit account number.
              </p>
            </article>

            <article className="bg-white border border-slate-200 rounded-xl p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[#1E3E62]">02. Clearing Governance</span>
                <LockKeyhole className="h-4 w-4 text-[#1E3E62]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Transfer Code Safeguards
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                High-value wire, Zelle, Cash App, and digital asset disbursements can enforce sequential Tax, IMF, and Insurance authorization codes.
              </p>
            </article>

            <article className="bg-white border border-slate-200 rounded-xl p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[#1E3E62]">03. Direct Routing</span>
                <Landmark className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-2">
                Unified Multi-Rail Ledger
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Manage remote check deposits, utility bill settlements, loan requests, and cross-border wires under routing{' '}
                <span className="font-mono text-[#0B192C]">{siteSettings.defaultRoutingNumber}</span>.
              </p>
            </article>
          </div>

          {/* Institutional Conversion Banner */}
          <div className="bg-[#0B192C] text-white rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-2"
                style={{textWrap: 'balance'}}
              >
                Open Your {siteSettings.siteName} Account Today
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Complete digital onboarding in under three minutes to receive your 12-digit account number, routing credentials, and immediate dashboard access.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Account Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenLogin}
                className="px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Customer Login
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
