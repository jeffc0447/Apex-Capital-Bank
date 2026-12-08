import React, {useEffect, useMemo, useState} from 'react';
import {AlertCircle, CheckCircle2, Info, Lock, ShieldCheck, X} from 'lucide-react';
import type {BankUser, PendingTransferRequest, TransactionRecord} from '../types/banking';
import {formatCurrency} from '../utils/format';

interface TransferModalEngineProps {
  request: PendingTransferRequest | null;
  user: BankUser;
  onClose: () => void;
  onExecute: (req: PendingTransferRequest) => TransactionRecord;
}

interface CodeStep {
  key: 'tax' | 'imf' | 'insurance';
  label: string;
  expected: string;
}

type ModalPhase = 'code_prompt' | 'loading' | 'success';

export const TransferModalEngine: React.FC<TransferModalEngineProps> = ({
  request,
  user,
  onClose,
  onExecute,
}) => {
  const codeSteps = useMemo<CodeStep[]>(() => {
    if (!user.transferCodes.codesEnabled) return [];
    const steps: CodeStep[] = [];
    if (user.transferCodes.demandTaxCode && user.transferCodes.taxCode.trim()) {
      steps.push({key: 'tax', label: 'Tax Code', expected: user.transferCodes.taxCode.trim()});
    }
    if (user.transferCodes.demandImfCode && user.transferCodes.imfCode.trim()) {
      steps.push({key: 'imf', label: 'IMF Code', expected: user.transferCodes.imfCode.trim()});
    }
    if (user.transferCodes.demandInsuranceCode && user.transferCodes.insuranceCode.trim()) {
      steps.push({
        key: 'insurance',
        label: 'Insurance Code',
        expected: user.transferCodes.insuranceCode.trim(),
      });
    }
    return steps;
  }, [user.transferCodes]);

  const [phase, setPhase] = useState<ModalPhase>(() =>
    codeSteps.length > 0 ? 'code_prompt' : 'loading',
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [enteredCode, setEnteredCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [progress, setProgress] = useState(0);
  const [settledTx, setSettledTx] = useState<TransactionRecord | null>(null);

  // Reset state whenever a new request opens
  useEffect(() => {
    if (!request) return;
    setStepIndex(0);
    setEnteredCode('');
    setCodeError('');
    setProgress(0);
    setSettledTx(null);
    setPhase(codeSteps.length > 0 ? 'code_prompt' : 'loading');
  }, [request, codeSteps.length]);

  // Run animated 0% -> 100% loader when in 'loading' phase
  useEffect(() => {
    if (!request || phase !== 'loading') return;

    let current = 0;
    const timer = window.setInterval(() => {
      current += Math.floor(Math.random() * 8) + 4;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(timer);
        const tx = onExecute(request);
        setSettledTx(tx);
        window.setTimeout(() => {
          setPhase('success');
        }, 250);
      } else {
        setProgress(current);
      }
    }, 120);

    return () => window.clearInterval(timer);
  }, [phase, request, onExecute]);

  if (!request) return null;

  const activeStep = codeSteps[stepIndex];

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStep) return;

    if (enteredCode.trim() === activeStep.expected) {
      setCodeError('');
      setEnteredCode('');
      if (stepIndex + 1 < codeSteps.length) {
        setStepIndex((prev) => prev + 1);
      } else {
        setPhase('loading');
      }
    } else {
      setCodeError(
        `Invalid ${activeStep.label}. Please enter a valid authorization code or contact customer support.`,
      );
    }
  };

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (progress / 100) * circumference;

  const clearingMessage =
    progress < 35
      ? 'Verifying account ledger & liquidity...'
      : progress < 75
      ? 'Communicating with secure clearing house node...'
      : 'Finalizing settlement confirmation...';

  return (
    <div className="fixed inset-0 z-50 bg-[#0B192C]/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 bg-[#0B192C] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            <span className="font-display font-semibold text-sm">
              {request.type} · {formatCurrency(request.amount)}
            </span>
          </div>
          {phase !== 'loading' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close transfer modal"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="p-6">
          {phase === 'code_prompt' && activeStep && (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                <div className="h-10 w-10 rounded-lg bg-[#0B192C]/5 flex items-center justify-center shrink-0">
                  <Lock className="h-5 w-5 text-[#1E3E62]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-mono text-[#1E3E62] mb-0.5">
                    Step {stepIndex + 1} of {codeSteps.length}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">
                    Enter {activeStep.label}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Authorization is required before settling {formatCurrency(request.amount)} to{' '}
                    <span className="font-medium text-[#0B192C]">{request.recipientOrSource}</span>.
                  </p>
                </div>
              </div>

              {user.transferCodes.codesEnabled && user.transferCodes.securityMessage?.trim() && (
                <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-start gap-2.5 text-xs text-[#0B192C]">
                  <Info className="h-4 w-4 text-[#1E3E62] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{user.transferCodes.securityMessage}</p>
                </div>
              )}

              {codeError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{codeError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {activeStep.label}
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={enteredCode}
                  onChange={(e) => setEnteredCode(e.target.value)}
                  placeholder={`Enter ${activeStep.label}`}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#1E3E62]"
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 px-4 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-lg bg-[#0B192C] hover:bg-[#1E3E62] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Verify &amp; Continue
                </button>
              </div>
            </form>
          )}

          {phase === 'loading' && (
            <div className="py-6 text-center">
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-6">
                Processing Transaction
              </h3>

              <div className="relative inline-flex items-center justify-center mb-5">
                <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    style={{transition: 'stroke-dashoffset 120ms linear'}}
                  />
                </svg>
                <span className="absolute font-mono text-2xl font-bold text-[#0B192C] tabular-nums">
                  {progress}%
                </span>
              </div>

              <p className="text-sm font-medium text-slate-700">{clearingMessage}</p>
              <p className="text-xs text-slate-500 mt-1">
                {request.type} · {request.recipientOrSource}
              </p>
            </div>
          )}

          {phase === 'success' && (
            <div className="py-4 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#10B981] mx-auto mb-3" />
              <h3 className="font-display text-xl font-bold text-[#0B192C]">
                Payment Transferred Successfully
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 mb-5">
                Your {request.type.toLowerCase()} has been settled.
              </p>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4 text-left space-y-2 text-xs mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-500">Recipient</span>
                  <span className="font-medium text-[#0B192C]">{request.recipientOrSource}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount</span>
                  <span className="font-mono font-bold text-[#0B192C] tabular-nums">
                    {formatCurrency(request.amount)}
                  </span>
                </div>
                {settledTx && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Reference</span>
                    <span className="font-mono text-slate-700">{settledTx.reference}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-lg bg-[#10B981] hover:bg-[#0ea371] text-[#0B192C] font-semibold text-sm transition-colors cursor-pointer"
              >
                Return to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
