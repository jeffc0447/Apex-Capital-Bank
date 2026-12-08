import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Lock,
  Shield,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import {useBanking} from '../context/BankingContext';
import type {AccountType, BankUser} from '../types/banking';

interface CustomerLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onSwitchToRegister: () => void;
}

export const CustomerLoginModal: React.FC<CustomerLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onSwitchToRegister,
}) => {
  const {loginUser, loginDemoUser, users, siteSettings} = useBanking();
  const [identifier, setIdentifier] = useState('');
  const [credential, setCredential] = useState('');
  const [showCredential, setShowCredential] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = loginUser(identifier, credential);
    if (!result.ok) {
      setError(result.error || 'Authentication failed.');
      return;
    }
    onSuccess();
  };

  const demoClient = users.find((u) => u.username === 'janesmith') || users[0];

  return (
    <div className="fixed inset-0 z-50 bg-[#0B192C]/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-5 bg-[#0B192C] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg">Customer Online Banking</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-sm text-slate-600">
            Sign in to your {siteSettings.siteName} account using your username, email, or 12-digit account number.
          </p>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Username, Email, or Account Number
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="janesmith or 900681101204"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Login Password (or 4-Digit PIN)
            </label>
            <div className="relative">
              <input
                type={showCredential ? 'text' : 'password'}
                required
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
                placeholder="Enter your login password"
                className="w-full pl-3.5 pr-10 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
              />
              <button
                type="button"
                onClick={() => setShowCredential((v) => !v)}
                aria-label={showCredential ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B192C] cursor-pointer"
              >
                {showCredential ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Sign In to Dashboard
          </button>

          {demoClient && (
            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  loginDemoUser(demoClient.id);
                  onSuccess();
                }}
                className="w-full py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-[#1E3E62] cursor-pointer"
              >
                Quick Demo Access: {demoClient.fullName} ({demoClient.accountNumber})
              </button>
            </div>
          )}

          <p className="text-center text-xs text-slate-500 pt-1">
            New to {siteSettings.siteName}?{' '}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="text-[#1E3E62] font-semibold hover:underline cursor-pointer"
            >
              Open an Account
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

const ADMIN_CREDENTIAL_DIGEST =
  '3137108c6a97ff9ebaa79597d0ca9824c5f2afd37c132f71a198cd18ea4274b2';

function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const bitLen = bytes.length * 8;
  const padded = new Uint8Array(((bytes.length + 9 + 63) >> 6) << 6);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(padded.length - 4, bitLen >>> 0, false);
  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let i = 0; i < padded.length; i += 64) {
    for (let t = 0; t < 16; t++) w[t] = view.getUint32(i + t * 4, false);
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }
  return H.map((v) => v.toString(16).padStart(8, '0')).join('');
}

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleClose = () => {
    setAdminPasscode('');
    setShowPasscode(false);
    setError('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digest = sha256Hex(`${adminEmail.trim().toLowerCase()}:${adminPasscode.trim()}`);
    if (digest === ADMIN_CREDENTIAL_DIGEST) {
      setError('');
      setAdminPasscode('');
      setShowPasscode(false);
      onSuccess();
    } else {
      setError('Invalid administrator email or password. Please verify your credentials and try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B192C]/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-5 bg-[#0B192C] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Shield className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg">Administrative Control Portal</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close admin login modal"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs text-slate-600">
            Authorized treasury and compliance officers only. Enter your administrator email and password to access institutional controls.
          </p>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Administrator Email</label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="admin@admin.com"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPasscode ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Enter administrator password"
                value={adminPasscode}
                onChange={(e) => setAdminPasscode(e.target.value)}
                className="w-full pl-3.5 pr-10 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
              />
              <button
                type="button"
                onClick={() => setShowPasscode((v) => !v)}
                aria-label={showPasscode ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B192C] cursor-pointer"
              >
                {showPasscode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] font-semibold text-sm transition-colors cursor-pointer"
          >
            Enter Admin Panel
          </button>
        </form>
      </div>
    </div>
  );
};

interface RegisterAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompleteToDashboard: () => void;
}

export const RegisterAccountModal: React.FC<RegisterAccountModalProps> = ({
  isOpen,
  onClose,
  onCompleteToDashboard,
}) => {
  const {registerAccount, siteSettings} = useBanking();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [createdUser, setCreatedUser] = useState<BankUser | null>(null);
  const [error, setError] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Step 1: Personal & Login Credentials
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [pin, setPin] = useState('');
  const [accountType, setAccountType] = useState<AccountType>('Checking');

  // Step 2: Residential Address
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [country, setCountry] = useState('United States');

  // Step 3: Next of Kin & KYC
  const [nokName, setNokName] = useState('');
  const [nokAddress, setNokAddress] = useState('');
  const [nokCity, setNokCity] = useState('');
  const [nokState, setNokState] = useState('');
  const [nokZipcode, setNokZipcode] = useState('');
  const [nokCountry, setNokCountry] = useState('United States');
  const [idDocumentName, setIdDocumentName] = useState('');

  const resetFormFields = useCallback(() => {
    setStep(1);
    setCreatedUser(null);
    setError('');
    setFullName('');
    setUsername('');
    setEmail('');
    setPhone('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPin('');
    setAccountType('Checking');
    setAddress('');
    setCity('');
    setStateVal('');
    setZipcode('');
    setCountry('United States');
    setNokName('');
    setNokAddress('');
    setNokCity('');
    setNokState('');
    setNokZipcode('');
    setNokCountry('United States');
    setIdDocumentName('');
  }, []);

  const resetAndClose = useCallback(() => {
    resetFormFields();
    onClose();
  }, [onClose, resetFormFields]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        resetAndClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, resetAndClose]);

  useEffect(() => {
    if (isOpen && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({top: 0, behavior: 'auto'});
    }
  }, [isOpen, step, createdUser, error]);

  if (!isOpen) return null;

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !username.trim() || !email.trim() || !phone.trim()) {
      setError('Please complete all personal information fields.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Login password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Login passwords do not match.');
      return;
    }
    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      setError('Security PIN must be exactly 4 digits.');
      return;
    }
    setStep(2);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!address.trim() || !city.trim() || !stateVal.trim() || !zipcode.trim() || !country.trim()) {
      setError('Please complete all residential address fields.');
      return;
    }
    setStep(3);
  };

  const handleCompleteRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!nokName.trim() || !nokAddress.trim() || !nokCity.trim() || !nokState.trim() || !nokZipcode.trim()) {
      setError('Please provide complete Next of Kin details.');
      return;
    }
    if (!idDocumentName) {
      setError('Please upload a government-issued ID document for KYC verification.');
      return;
    }

    const user = registerAccount({
      fullName,
      username,
      email,
      phone,
      password,
      pin,
      address,
      city,
      state: stateVal,
      zipcode,
      country,
      nextOfKin: {
        name: nokName,
        address: nokAddress,
        city: nokCity,
        state: nokState,
        zipcode: nokZipcode,
        country: nokCountry,
      },
      accountType,
      idDocumentName,
    });

    setCreatedUser(user);
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          resetAndClose();
        }
      }}
      className="fixed inset-0 z-50 bg-[#0B192C]/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-modal-title"
        className="bg-white w-full max-w-2xl h-[100dvh] sm:h-auto sm:max-h-[92dvh] rounded-none sm:rounded-2xl border-0 sm:border sm:border-slate-200 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Compact Sticky Modal Header */}
        <div className="shrink-0 px-4 py-3 sm:px-6 sm:py-4 bg-[#0B192C] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <UserPlus className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
            <h2
              id="registration-modal-title"
              className="font-display font-bold text-base sm:text-lg truncate"
            >
              {createdUser ? 'Account Issued Successfully' : `Open an Account · ${siteSettings.siteName}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close registration modal"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X className="h-4 w-4 shrink-0" />
          </button>
        </div>

        {createdUser ? (
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-8 text-center pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <CheckCircle2 className="h-12 w-12 text-[#10B981] mx-auto mb-3 sm:mb-4" />
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B192C] mb-2">
              Welcome, {createdUser.fullName}
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto mb-5 sm:mb-6">
              Your {createdUser.accountType} account has been provisioned and you are automatically signed in. New accounts open with a $0.00 balance until funded or credited by administration.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 sm:p-5 mb-6 text-left">
              <div>
                <p className="text-xs text-slate-500">12-Digit Account Number</p>
                <p className="font-mono text-base font-bold text-[#0B192C] tabular-nums mt-1 break-all">
                  {createdUser.accountNumber}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Routing Number</p>
                <p className="font-mono text-base font-bold text-[#0B192C] tabular-nums mt-1">
                  {createdUser.routingNumber}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Starting Balance</p>
                <p className="font-mono text-base font-bold text-[#10B981] tabular-nums mt-1">
                  $0.00
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                resetFormFields();
                onCompleteToDashboard();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] font-semibold text-sm cursor-pointer"
            >
              <span>Enter Client Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
          >
            {/* Step Progress Indicator */}
            <div className="flex items-center justify-between gap-1.5 sm:gap-3 border-b border-slate-200 pb-3.5 sm:pb-4 mb-5 sm:mb-6 text-xs font-medium">
              <div className={`flex items-center gap-1.5 sm:gap-2 shrink-0 ${step >= 1 ? 'text-[#0B192C]' : 'text-slate-400'}`}>
                <span
                  className={`h-6 w-6 rounded-full flex items-center justify-center font-mono text-xs shrink-0 ${
                    step === 1
                      ? 'bg-[#0B192C] text-white'
                      : step > 1
                      ? 'bg-[#10B981] text-[#0B192C]'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  1
                </span>
                <span className="sm:hidden whitespace-nowrap">Personal</span>
                <span className="hidden sm:inline whitespace-nowrap">Personal &amp; Password</span>
              </div>
              <div className="flex-1 h-px bg-slate-200 min-w-[12px]" />
              <div className={`flex items-center gap-1.5 sm:gap-2 shrink-0 ${step >= 2 ? 'text-[#0B192C]' : 'text-slate-400'}`}>
                <span
                  className={`h-6 w-6 rounded-full flex items-center justify-center font-mono text-xs shrink-0 ${
                    step === 2
                      ? 'bg-[#0B192C] text-white'
                      : step > 2
                      ? 'bg-[#10B981] text-[#0B192C]'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  2
                </span>
                <span className="whitespace-nowrap">Address</span>
              </div>
              <div className="flex-1 h-px bg-slate-200 min-w-[12px]" />
              <div className={`flex items-center gap-1.5 sm:gap-2 shrink-0 ${step === 3 ? 'text-[#0B192C]' : 'text-slate-400'}`}>
                <span
                  className={`h-6 w-6 rounded-full flex items-center justify-center font-mono text-xs shrink-0 ${
                    step === 3 ? 'bg-[#0B192C] text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  3
                </span>
                <span className="sm:hidden whitespace-nowrap">KYC</span>
                <span className="hidden sm:inline whitespace-nowrap">Next of Kin &amp; KYC</span>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {error}
              </div>
            )}

            {step === 1 && (
              <form onSubmit={handleNextStep1} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Full Legal Name</label>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Vance"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Username</label>
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      autoCapitalize="none"
                      autoCorrect="off"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="jvance"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@example.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      required
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Create Login Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full min-h-[44px] pl-3.5 pr-11 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Hide login password' : 'Show login password'}
                        className="absolute right-0 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-[#0B192C] cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Confirm Login Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter login password"
                        className="w-full min-h-[44px] pl-3.5 pr-11 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        aria-label={
                          showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'
                        }
                        className="absolute right-0 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-[#0B192C] cursor-pointer"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Account Type</label>
                    <select
                      value={accountType}
                      onChange={(e) => setAccountType(e.target.value as AccountType)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                    >
                      <option value="Checking">Checking</option>
                      <option value="Savings">Savings</option>
                      <option value="Business Premier">Business Premier</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">4-Digit Security PIN</label>
                    <input
                      type="password"
                      required
                      inputMode="numeric"
                      pattern="\d{4}"
                      maxLength={4}
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="1234"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm font-mono tracking-widest focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <X className="h-4 w-4 text-slate-500 shrink-0" />
                    <span>Cancel Registration</span>
                  </button>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                  >
                    <span>Continue to Address</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleNextStep2} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Street Address</label>
                  <input
                    type="text"
                    required
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="742 Evergreen Terrace, Apt 4B"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">City</label>
                    <input
                      type="text"
                      required
                      autoComplete="address-level2"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="New York"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">State / Province</label>
                    <input
                      type="text"
                      required
                      autoComplete="address-level1"
                      value={stateVal}
                      onChange={(e) => setStateVal(e.target.value)}
                      placeholder="NY"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">ZIP / Postal Code</label>
                    <input
                      type="text"
                      required
                      autoComplete="postal-code"
                      value={zipcode}
                      onChange={(e) => setZipcode(e.target.value)}
                      placeholder="10017"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Country</label>
                    <input
                      type="text"
                      required
                      autoComplete="country-name"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:text-red-700 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4 shrink-0" />
                      <span>Cancel</span>
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold cursor-pointer"
                  >
                    <span>Continue to Next of Kin &amp; KYC</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handleCompleteRegistration} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Next of Kin Full Name</label>
                    <input
                      type="text"
                      required
                      value={nokName}
                      onChange={(e) => setNokName(e.target.value)}
                      placeholder="Morgan Vance"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Next of Kin Street Address</label>
                    <input
                      type="text"
                      required
                      value={nokAddress}
                      onChange={(e) => setNokAddress(e.target.value)}
                      placeholder="120 Broadway"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">City</label>
                    <input
                      type="text"
                      required
                      value={nokCity}
                      onChange={(e) => setNokCity(e.target.value)}
                      placeholder="New York"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">State / Province</label>
                    <input
                      type="text"
                      required
                      value={nokState}
                      onChange={(e) => setNokState(e.target.value)}
                      placeholder="NY"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">ZIP / Postal Code</label>
                    <input
                      type="text"
                      required
                      value={nokZipcode}
                      onChange={(e) => setNokZipcode(e.target.value)}
                      placeholder="10271"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Country</label>
                    <input
                      type="text"
                      required
                      value={nokCountry}
                      onChange={(e) => setNokCountry(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>

                {/* KYC ID Document Upload */}
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Government-Issued ID / Passport (KYC Verification)
                  </label>
                  <label className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 min-h-[52px] px-4 py-3.5 rounded-lg border border-dashed border-slate-300 hover:border-[#1E3E62] bg-[#F8FAFC] cursor-pointer transition-colors">
                    <div className="flex items-start sm:items-center gap-3 min-w-0">
                      {idDocumentName ? (
                        <FileText className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5 sm:mt-0" />
                      ) : (
                        <Upload className="h-5 w-5 text-slate-500 shrink-0 mt-0.5 sm:mt-0" />
                      )}
                      <span className="text-sm text-slate-700 break-words sm:truncate">
                        {idDocumentName || 'Choose Passport, Driver License, or National ID (PDF, PNG, JPG)'}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#1E3E62] whitespace-nowrap shrink-0 self-end sm:self-center">
                      {idDocumentName ? 'Change File' : 'Select File'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setIdDocumentName(file.name);
                      }}
                    />
                  </label>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:text-red-700 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4 shrink-0" />
                      <span>Cancel</span>
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] text-sm font-semibold cursor-pointer"
                  >
                    <span>Complete Account Opening</span>
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
