import React, {useEffect, useRef, useState} from 'react';
import {
  BarChart3,
  Bitcoin,
  Briefcase,
  Building2,
  ChevronDown,
  FileSpreadsheet,
  Landmark,
  LayoutDashboard,
  Lock,
  Menu,
  Send,
  Shield,
  Smartphone,
  TrendingUp,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import {useBanking} from '../context/BankingContext';
import type {PublicPage} from './PublicCompanyPages';

interface PublicHeaderProps {
  activePage: PublicPage;
  onGoHome: () => void;
  onNavigatePage: (page: PublicPage, hash?: string) => void;
  onOpenDashboard: () => void;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onOpenAdmin: () => void;
  onOpenContact: () => void;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  activePage,
  onGoHome,
  onNavigatePage,
  onOpenDashboard,
  onOpenLogin,
  onOpenRegister,
  onOpenAdmin,
  onOpenContact,
}) => {
  const {siteSettings, activeUser} = useBanking();
  const [openMenu, setOpenMenu] = useState<
    'none' | 'banking' | 'investment' | 'payments' | 'company' | 'login'
  >('none');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu('none');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isBankingActive =
    activePage === 'personal_banking' ||
    activePage === 'corporate_banking' ||
    activePage === 'loan';
  const isInvestmentActive =
    activePage === 'stock_market' || activePage === 'treasury_bill' || activePage === 'growth';
  const isPaymentsActive =
    activePage === 'zelle' || activePage === 'cashapp' || activePage === 'crypto';
  const isCompanyActive = activePage === 'about' || activePage === 'career';

  const handleNavPage = (page: PublicPage, hash?: string) => {
    setOpenMenu('none');
    setMobileMenuOpen(false);
    onNavigatePage(page, hash);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-[#0B192C] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu('none');
            onGoHome();
          }}
          className="flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981] bg-transparent border-0 cursor-pointer p-0"
        >
          {siteSettings.logoUrl ? (
            <img
              src={siteSettings.logoUrl}
              alt={siteSettings.siteName}
              referrerPolicy="no-referrer"
              className="h-7 w-7 rounded object-cover"
            />
          ) : (
            <Landmark className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
          )}
          <span>{siteSettings.siteName}</span>
        </button>

        {/* Zone 2: Clean single-line nav links & dropdowns */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => handleNavPage('home', '#home')}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b cursor-pointer ${
              activePage === 'home' ? 'border-[#10B981] text-white' : 'border-transparent hover:border-[#10B981]'
            }`}
          >
            Home
          </button>

          {/* Banking Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'banking' ? 'none' : 'banking'))}
              aria-expanded={openMenu === 'banking'}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b cursor-pointer ${
                isBankingActive ? 'border-[#10B981] text-white' : 'border-transparent hover:border-[#10B981]'
              }`}
            >
              <span>Banking</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'banking' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === 'banking' && (
              <div
                role="menu"
                className="absolute left-0 mt-3 w-56 rounded-lg bg-white text-[#0F172A] shadow-xl border border-slate-200 py-1.5 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('personal_banking')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'personal_banking'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <User className="h-4 w-4 text-[#1E3E62]" aria-hidden="true" />
                  <span>Personal Banking</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('corporate_banking')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'corporate_banking'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Building2 className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>Corporates Banking</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('loan')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'loan'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <FileSpreadsheet className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
                  <span>Loan</span>
                </button>
              </div>
            )}
          </div>

          {/* Investment Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'investment' ? 'none' : 'investment'))}
              aria-expanded={openMenu === 'investment'}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b cursor-pointer ${
                isInvestmentActive ? 'border-[#10B981] text-white' : 'border-transparent hover:border-[#10B981]'
              }`}
            >
              <span>Investment</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'investment' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === 'investment' && (
              <div
                role="menu"
                className="absolute left-0 mt-3 w-56 rounded-lg bg-white text-[#0F172A] shadow-xl border border-slate-200 py-1.5 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('stock_market')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'stock_market'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <BarChart3 className="h-4 w-4 text-[#1E3E62]" aria-hidden="true" />
                  <span>Stock Market</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('treasury_bill')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'treasury_bill'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Landmark className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>Treasury Bill</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('growth')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'growth'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <TrendingUp className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
                  <span>Growth</span>
                </button>
              </div>
            )}
          </div>

          {/* Payments Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'payments' ? 'none' : 'payments'))}
              aria-expanded={openMenu === 'payments'}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b cursor-pointer ${
                isPaymentsActive ? 'border-[#10B981] text-white' : 'border-transparent hover:border-[#10B981]'
              }`}
            >
              <span>Payments</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'payments' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === 'payments' && (
              <div
                role="menu"
                className="absolute left-0 mt-3 w-56 rounded-lg bg-white text-[#0F172A] shadow-xl border border-slate-200 py-1.5 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('zelle')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'zelle'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Send className="h-4 w-4 text-[#1E3E62]" aria-hidden="true" />
                  <span>Zelle</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('cashapp')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'cashapp'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Smartphone className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>Cash App</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('crypto')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'crypto'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Bitcoin className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
                  <span>Crypto Payment</span>
                </button>
              </div>
            )}
          </div>

          {/* Company Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'company' ? 'none' : 'company'))}
              aria-expanded={openMenu === 'company'}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b cursor-pointer ${
                isCompanyActive ? 'border-[#10B981] text-white' : 'border-transparent hover:border-[#10B981]'
              }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'company' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === 'company' && (
              <div
                role="menu"
                className="absolute left-0 mt-3 w-52 rounded-lg bg-white text-[#0F172A] shadow-xl border border-slate-200 py-1.5 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('about')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'about'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Building2 className="h-4 w-4 text-[#1E3E62]" aria-hidden="true" />
                  <span>About Us</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavPage('career')}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 cursor-pointer ${
                    activePage === 'career'
                      ? 'bg-slate-50 font-semibold text-[#0B192C]'
                      : 'font-medium text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Briefcase className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>Career</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setOpenMenu('none');
              onOpenContact();
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#10B981] cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action with Dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'login' ? 'none' : 'login'))}
              aria-expanded={openMenu === 'login'}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeUser ? 'Account' : 'Login'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'login' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === 'login' && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 rounded-lg bg-white text-[#0F172A] shadow-xl border border-slate-200 py-1.5 z-50"
              >
                {activeUser && (
                  <>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setOpenMenu('none');
                        onOpenDashboard();
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm font-semibold text-[#0B192C] bg-emerald-50/70 hover:bg-emerald-50 flex items-center gap-2.5 cursor-pointer"
                    >
                      <LayoutDashboard className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                      <span className="truncate">Dashboard ({activeUser.fullName})</span>
                    </button>
                    <div className="my-1 border-t border-slate-100" />
                  </>
                )}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenMenu('none');
                    onOpenLogin();
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
                >
                  <Lock className="h-4 w-4 text-[#1E3E62]" aria-hidden="true" />
                  <span>Customer Login</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenMenu('none');
                    onOpenRegister();
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
                >
                  <UserPlus className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>Open Account</span>
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpenMenu('none');
                    onOpenAdmin();
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
                >
                  <Shield className="h-4 w-4 text-[#0B192C]" aria-hidden="true" />
                  <span>Admin Portal</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer (All Header Features) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B192C] border-t border-white/10 px-6 py-4 space-y-3 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleNavPage('home', '#home')}
              className="block w-full text-left py-2.5 text-sm font-semibold text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Home
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-1">
            <p className="text-xs font-mono text-slate-400 pb-1">Banking</p>
            <button
              type="button"
              onClick={() => handleNavPage('personal_banking')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Personal Banking
            </button>
            <button
              type="button"
              onClick={() => handleNavPage('corporate_banking')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Corporates Banking
            </button>
            <button
              type="button"
              onClick={() => handleNavPage('loan')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Loan
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-1">
            <p className="text-xs font-mono text-slate-400 pb-1">Investment</p>
            <button
              type="button"
              onClick={() => handleNavPage('stock_market')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Stock Market
            </button>
            <button
              type="button"
              onClick={() => handleNavPage('treasury_bill')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Treasury Bill
            </button>
            <button
              type="button"
              onClick={() => handleNavPage('growth')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Growth
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-1">
            <p className="text-xs font-mono text-slate-400 pb-1">Payments</p>
            <button
              type="button"
              onClick={() => handleNavPage('zelle')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Zelle
            </button>
            <button
              type="button"
              onClick={() => handleNavPage('cashapp')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Cash App
            </button>
            <button
              type="button"
              onClick={() => handleNavPage('crypto')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Crypto Payment
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-1">
            <p className="text-xs font-mono text-slate-400 pb-1">Company</p>
            <button
              type="button"
              onClick={() => handleNavPage('about')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleNavPage('career')}
              className="block w-full text-left py-2 pl-3 text-sm text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Career
            </button>
          </div>

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="block w-full text-left py-2.5 text-sm font-semibold text-slate-200 hover:text-[#10B981] cursor-pointer"
            >
              Contact
            </button>
          </div>

          <div className="pt-3 border-t border-white/10 space-y-2">
            <p className="text-xs font-mono text-slate-400 pb-1">Account &amp; Portals</p>
            {activeUser && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDashboard();
                }}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#1E3E62] text-white text-left text-sm font-semibold flex items-center gap-2.5 cursor-pointer"
              >
                <LayoutDashboard className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span className="truncate">Dashboard ({activeUser.fullName})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#10B981] text-[#0B192C] text-left text-sm font-semibold flex items-center gap-2.5 cursor-pointer"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Customer Login</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegister();
              }}
              className="w-full px-3.5 py-2.5 rounded-lg border border-white/20 text-white text-left text-sm font-medium flex items-center gap-2.5 cursor-pointer"
            >
              <UserPlus className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              <span>Open Account</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full px-3.5 py-2.5 rounded-lg border border-white/15 text-slate-200 text-left text-sm font-medium flex items-center gap-2.5 cursor-pointer"
            >
              <Shield className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
