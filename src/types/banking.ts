export type AccountStatus = 'Active' | 'Pending Approval' | 'Suspended';

export type AccountType = 'Checking' | 'Savings' | 'Business Premier';

export type TransactionType =
  | 'Local Transfer'
  | 'International Wire'
  | 'Zelle'
  | 'Cash App'
  | 'Check Deposit'
  | 'Bill Payment'
  | 'Crypto Pay'
  | 'Currency Exchange'
  | 'Card Payment'
  | 'Loan Disbursement'
  | 'Wire Deposit'
  | 'ACH Deposit'
  | 'Admin Credit'
  | 'Admin Debit';

export type TransactionStatus = 'Settled' | 'Pending Clearing' | 'Rejected' | 'Reversed';

export interface TransactionRecord {
  id: string;
  reference: string;
  date: string;
  type: TransactionType;
  recipientOrSource: string;
  creditorOrDebitName?: string;
  creditorBank?: string;
  originCountry?: string;
  direction: 'credit' | 'debit';
  amount: number;
  status: TransactionStatus;
  memo?: string;
}

export interface AdminBalanceAdjustOptions {
  creditorOrDebitName?: string;
  creditorBank?: string;
  originCountry?: string;
  transferType?: TransactionType;
  date?: string;
}

export interface TransactionEditPayload {
  amount: number;
  date: string;
  type: TransactionType;
  creditorOrDebitName: string;
  creditorBank: string;
  originCountry: string;
  direction: 'credit' | 'debit';
  status: TransactionStatus;
  memo: string;
}

export interface LoanApplication {
  id: string;
  loanType: 'Personal Loan' | 'Business Expansion' | 'Mortgage Bridge';
  amount: number;
  termMonths: number;
  annualIncome: number;
  purpose: string;
  status: 'Under Review' | 'Approved' | 'Disbursed' | 'Declined';
  submittedAt: string;
}

export interface CreditCardRecord {
  id: string;
  cardNumberMasked: string;
  cardHolderName: string;
  cardType: 'Virtual' | 'Physical';
  tier: 'Apex Platinum' | 'Apex Black';
  expiry: string;
  cvv: string;
  creditLimit: number;
  spent: number;
  status: 'Pending Approval' | 'Active' | 'Frozen' | 'Declined';
  requestedAt: string;
}

export interface ExchangeOrder {
  id: string;
  fromCurrency: string;
  toCurrency: string;
  fromAmount: number;
  rate: number;
  toAmount: number;
  status: 'Pending Review' | 'Settled' | 'Cancelled';
  createdAt: string;
}

export interface ExchangeRatePair {
  pair: string;
  from: string;
  to: string;
  rate: number;
  updatedAt: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: 'Normal' | 'Urgent';
  message: string;
  status: 'Open' | 'Resolved';
  createdAt: string;
  adminReply?: string;
}

export interface TransferCodeConfig {
  codesEnabled: boolean;
  demandTaxCode: boolean;
  demandImfCode: boolean;
  demandInsuranceCode: boolean;
  taxCode: string;
  imfCode: string;
  insuranceCode: string;
  securityMessage?: string;
}

export interface NextOfKin {
  name: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
}

export interface BankUser {
  id: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  password: string;
  pin: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
  nextOfKin: NextOfKin;
  accountType: AccountType;
  idDocumentName: string;
  avatarUrl: string;
  accountNumber: string;
  routingNumber: string;
  balance: number;
  status: AccountStatus;
  createdAt: string;
  transferCodes: TransferCodeConfig;
  transactions: TransactionRecord[];
  loans: LoanApplication[];
  creditCards: CreditCardRecord[];
  exchanges: ExchangeOrder[];
  tickets: SupportTicket[];
}

export interface SiteSettings {
  siteName: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  supportEmail: string;
  supportPhone: string;
  bankAddress: string;
  nyBranchName: string;
  nyBranchEmail: string;
  nyBranchPhone: string;
  saBranchName: string;
  saBranchAddress: string;
  saBranchEmail: string;
  saBranchPhone: string;
  treasuryEmail: string;
  complianceEmail: string;
  advisoryHours: string;
  swiftCode: string;
  defaultRoutingNumber: string;
}

export interface EmailSettings {
  smtpHost: string;
  smtpPort: string;
  smtpEncryption: 'TLS' | 'SSL' | 'STARTTLS';
  senderName: string;
  senderEmail: string;
  smtpUsername: string;
  smtpPassword: string;
  welcomeSubject: string;
  welcomeBody: string;
  alertSubject: string;
  alertBody: string;
}

export interface RegistrationPayload {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  password: string;
  pin: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
  nextOfKin: NextOfKin;
  accountType: AccountType;
  idDocumentName: string;
}

export interface PendingTransferRequest {
  type: TransactionType;
  amount: number;
  recipientOrSource: string;
  memo?: string;
}
