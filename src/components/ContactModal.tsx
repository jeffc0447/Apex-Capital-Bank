import React, {useEffect, useState} from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {useBanking} from '../context/BankingContext';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({isOpen, onClose}) => {
  const {siteSettings} = useBanking();
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [accountRef, setAccountRef] = useState('');
  const [selectedBranch, setSelectedBranch] = useState(siteSettings.nyBranchName);
  const [contactTopic, setContactTopic] = useState('Customer Support');

  useEffect(() => {
    setSelectedBranch(siteSettings.nyBranchName);
  }, [siteSettings.nyBranchName]);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
    const refId = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setAccountRef('');
    setContactSubject('');
    setContactMessage('');
  };

  const handleClose = () => {
    setSubmittedRef(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B192C]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-4xl overflow-hidden my-6">
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#0B192C] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg">
              Contact {siteSettings.siteName} · Client Support &amp; Advisory
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact dialog"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5">
          {/* Left Column: Branch Addresses (NY & Saudi Arabia), Support Emails, Phones & Routing */}
          <div className="lg:col-span-2 bg-[#F8FAFC] border-b lg:border-b-0 lg:border-r border-slate-200 p-6 space-y-5">
            {/* Branch Locations */}
            <div className="space-y-4">
              <p className="text-xs font-mono text-[#1E3E62]">Global Branch Directory</p>

              {/* New York Branch */}
              <div className="space-y-1">
                <div className="flex items-start gap-2 text-xs text-[#0B192C]">
                  <MapPin className="h-3.5 w-3.5 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#0B192C]">{siteSettings.nyBranchName}</p>
                    <p className="text-slate-600 leading-relaxed mt-0.5">
                      {siteSettings.bankAddress}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${siteSettings.nyBranchEmail}`}
                        className="font-medium text-[#1E3E62] hover:underline truncate"
                      >
                        {siteSettings.nyBranchEmail}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('ny-email', siteSettings.nyBranchEmail)}
                        aria-label="Copy New York branch email"
                        className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shrink-0 cursor-pointer"
                      >
                        {copiedField === 'ny-email' ? (
                          <Check className="h-3 w-3 text-[#10B981]" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Saudi Arabia Branch */}
              <div className="pt-3 border-t border-slate-200/80 space-y-1">
                <div className="flex items-start gap-2 text-xs text-[#0B192C]">
                  <Building2 className="h-3.5 w-3.5 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#0B192C]">{siteSettings.saBranchName}</p>
                    <p className="text-slate-600 leading-relaxed mt-0.5">
                      {siteSettings.saBranchAddress}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${siteSettings.saBranchEmail}`}
                        className="font-medium text-[#1E3E62] hover:underline truncate"
                      >
                        {siteSettings.saBranchEmail}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('sa-email', siteSettings.saBranchEmail)}
                        aria-label="Copy Saudi Arabia branch email"
                        className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shrink-0 cursor-pointer"
                      >
                        {copiedField === 'sa-email' ? (
                          <Check className="h-3 w-3 text-[#10B981]" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <p className="text-xs font-mono text-[#1E3E62]">Customer Support Emails</p>

              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <p className="text-slate-500">Customer Support &amp; Concierge</p>
                  <a
                    href={`mailto:${siteSettings.supportEmail}`}
                    className="font-medium text-[#0B192C] hover:underline truncate block"
                  >
                    {siteSettings.supportEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('support', siteSettings.supportEmail)}
                  aria-label="Copy customer support email"
                  className="p-1.5 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shrink-0 cursor-pointer"
                >
                  {copiedField === 'support' ? (
                    <Check className="h-3.5 w-3.5 text-[#10B981]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="text-xs">
                <p className="text-slate-500">Wire &amp; Treasury Clearing</p>
                <a
                  href={`mailto:${siteSettings.treasuryEmail}`}
                  className="font-medium text-[#0B192C] hover:underline"
                >
                  {siteSettings.treasuryEmail}
                </a>
              </div>

              <div className="text-xs">
                <p className="text-slate-500">KYC &amp; Compliance Desk</p>
                <a
                  href={`mailto:${siteSettings.complianceEmail}`}
                  className="font-medium text-[#0B192C] hover:underline"
                >
                  {siteSettings.complianceEmail}
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2 text-xs">
              <p className="text-xs font-mono text-[#1E3E62]">Telephone &amp; Clearing IDs</p>
              <div className="flex items-center gap-2 text-[#0B192C]">
                <Phone className="h-3.5 w-3.5 text-[#1E3E62] shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-mono font-semibold tabular-nums">{siteSettings.supportPhone}</span>
                  <span className="text-slate-500 ml-1.5">(24/7 Toll-Free)</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Globe className="h-3.5 w-3.5 text-[#1E3E62] shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">
                  NY: {siteSettings.nyBranchPhone} · KSA: {siteSettings.saBranchPhone}
                </span>
              </div>
              <div className="flex items-start gap-2 text-slate-600">
                <Clock className="h-3.5 w-3.5 text-[#1E3E62] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteSettings.advisoryHours}</span>
              </div>
              <p className="font-mono text-slate-700 tabular-nums pt-1">
                ABA Routing: {siteSettings.defaultRoutingNumber} · SWIFT: {siteSettings.swiftCode}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-3 p-6 sm:p-8">
            {submittedRef ? (
              <div className="h-full flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#10B981] mb-3" />
                <h3 className="font-display text-xl font-bold text-[#0B192C] mb-1.5">
                  Support Inquiry Received
                </h3>
                <p className="text-xs font-mono text-[#1E3E62] mb-3">
                  Ticket Reference: {submittedRef}
                </p>
                <p className="text-sm text-slate-600 max-w-md mb-6">
                  Thank you for contacting {siteSettings.siteName} ({selectedBranch}). A specialist from our advisory desk will respond to your email within one business day.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-[#0B192C] hover:bg-slate-50 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-5 py-2 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#1E3E62] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-display font-bold text-base text-[#0B192C]">
                      Send a Direct Message
                    </h3>
                    <p className="text-xs text-slate-500">
                      Reach customer support, wire operations, or KYC verification directly.
                    </p>
                  </div>
                  <ShieldCheck className="h-5 w-5 text-[#10B981] shrink-0" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Department
                    </label>
                    <select
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                    >
                      <option>Customer Support</option>
                      <option>Private Banking</option>
                      <option>International Wire Desk</option>
                      <option>Commercial Loans</option>
                      <option>KYC &amp; Compliance</option>
                      <option>Fraud &amp; Card Security</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Branch Office
                  </label>
                  <select
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1E3E62]"
                  >
                    <option value={siteSettings.nyBranchName}>
                      {siteSettings.nyBranchName} — {siteSettings.nyBranchEmail}
                    </option>
                    <option value={siteSettings.saBranchName}>
                      {siteSettings.saBranchName} — {siteSettings.saBranchEmail}
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      placeholder="Account or wire inquiry"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Account Number (Optional)
                    </label>
                    <input
                      type="text"
                      value={accountRef}
                      onChange={(e) => setAccountRef(e.target.value)}
                      placeholder="12-digit account number"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Provide details so our client care team can assist quickly..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1E3E62]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
