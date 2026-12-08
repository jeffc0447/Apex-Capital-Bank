import {useState} from 'react';
import {AdminPanel} from './components/AdminPanel';
import {
  AdminLoginModal,
  CustomerLoginModal,
  RegisterAccountModal,
} from './components/AuthModals';
import {ContactModal} from './components/ContactModal';
import {
  AboutUsPage,
  CareerPage,
  PublicFooter,
  type PublicPage,
} from './components/PublicCompanyPages';
import {
  CorporateBankingPage,
  LoanBankingPage,
  PersonalBankingPage,
} from './components/PublicBankingPages';
import {PublicHeader} from './components/PublicHeader';
import {
  GrowthPage,
  StockMarketPage,
  TreasuryBillPage,
} from './components/PublicInvestmentPages';
import {PublicLanding} from './components/PublicLanding';
import {
  CashAppServicePage,
  CryptoPaymentServicePage,
  ZelleServicePage,
} from './components/PublicPaymentPages';
import {UserDashboard} from './components/UserDashboard';
import {BankingProvider, useBanking} from './context/BankingContext';

type AppView = 'public' | 'dashboard' | 'admin';

function BankRouter() {
  const {activeUser, logoutUser} = useBanking();
  const [view, setView] = useState<AppView>(() => (activeUser ? 'dashboard' : 'public'));
  const [publicPage, setPublicPage] = useState<PublicPage>('home');

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [adminLoginModalOpen, setAdminLoginModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const navigatePublicPage = (page: PublicPage, hash?: string) => {
    setView('public');
    setPublicPage(page);
    if (hash && page === 'home') {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) {
            el.scrollIntoView({behavior: 'smooth'});
          } else {
            window.scrollTo({top: 0, behavior: 'smooth'});
          }
        }, 40);
      });
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const goHome = () => navigatePublicPage('home');

  return (
    <>
      {view === 'admin' && (
        <AdminPanel
          onExitToPublic={goHome}
          onOpenUserDashboard={() => setView('dashboard')}
        />
      )}

      {view === 'dashboard' && activeUser && (
        <UserDashboard
          onGoHome={goHome}
          onLogout={() => {
            logoutUser();
            navigatePublicPage('home');
          }}
          onSwitchToAdmin={() => setAdminLoginModalOpen(true)}
        />
      )}

      {(view === 'public' || (view === 'dashboard' && !activeUser)) && (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
          <PublicHeader
            activePage={publicPage}
            onGoHome={goHome}
            onNavigatePage={navigatePublicPage}
            onOpenDashboard={() => setView('dashboard')}
            onOpenLogin={() => setLoginModalOpen(true)}
            onOpenRegister={() => setRegisterModalOpen(true)}
            onOpenAdmin={() => setAdminLoginModalOpen(true)}
            onOpenContact={() => setContactModalOpen(true)}
          />

          <div className="flex-1">
            {publicPage === 'home' && (
              <PublicLanding
                onNavigatePage={navigatePublicPage}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenAdmin={() => setAdminLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'personal_banking' && (
              <PersonalBankingPage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'corporate_banking' && (
              <CorporateBankingPage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'loan' && (
              <LoanBankingPage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'stock_market' && (
              <StockMarketPage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'treasury_bill' && (
              <TreasuryBillPage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'growth' && (
              <GrowthPage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'about' && (
              <AboutUsPage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'career' && (
              <CareerPage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'zelle' && (
              <ZelleServicePage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'cashapp' && (
              <CashAppServicePage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}

            {publicPage === 'crypto' && (
              <CryptoPaymentServicePage
                onNavigatePage={navigatePublicPage}
                onOpenRegister={() => setRegisterModalOpen(true)}
                onOpenLogin={() => setLoginModalOpen(true)}
                onOpenContact={() => setContactModalOpen(true)}
              />
            )}
          </div>

          <PublicFooter
            onNavigatePage={navigatePublicPage}
            onOpenLogin={() => setLoginModalOpen(true)}
            onOpenRegister={() => setRegisterModalOpen(true)}
            onOpenAdmin={() => setAdminLoginModalOpen(true)}
            onOpenContact={() => setContactModalOpen(true)}
          />
        </div>
      )}

      <CustomerLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => {
          setLoginModalOpen(false);
          setView('dashboard');
        }}
        onSwitchToRegister={() => {
          setLoginModalOpen(false);
          setRegisterModalOpen(true);
        }}
      />

      <RegisterAccountModal
        isOpen={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
        onCompleteToDashboard={() => {
          setRegisterModalOpen(false);
          setView('dashboard');
        }}
      />

      <AdminLoginModal
        isOpen={adminLoginModalOpen}
        onClose={() => setAdminLoginModalOpen(false)}
        onSuccess={() => {
          setAdminLoginModalOpen(false);
          setView('admin');
        }}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </>
  );
}

export default function App() {
  return (
    <BankingProvider>
      <BankRouter />
    </BankingProvider>
  );
}
