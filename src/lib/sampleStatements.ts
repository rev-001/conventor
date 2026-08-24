import { BankStatementMetadata, ConversionResult, Transaction } from '../types/index';

export interface SampleStatementPreset {
  id: string;
  name: string;
  bankName: string;
  currency: string;
  currencySymbol: string;
  pageCount: number;
  description: string;
  badge?: string;
  generator: () => ConversionResult;
}

const DESCRIPTIONS_EXPENSE = [
  'AMAZON.COM*MD829 SEATTLE WA',
  'STARBUCKS STORE #10842 NEW YORK NY',
  'UBER *TRIP 84920 SAN FRANCISCO CA',
  'SHELL OIL 57442144 CHICAGO IL',
  'WALMART SUPERCENTER #2844 DALLAS TX',
  'MICROSOFT*365 SUBSCR REDMOND WA',
  'GOOGLE *CLOUD SVCS G.CO/HELPPAY CA',
  'DELTA AIR LINES 0062847294 ATLANTA GA',
  'OFFICE DEPOT #8492 BOSTON MA',
  'SLACK TECHNOLOGIES INV-993821 CA',
  'FEDEX 7948201948 MEMPHIS TN',
  'COMCAST CABLE PAYMENTS PHILADELPHIA PA',
  'TARGET STORE T-0842 MINNEAPOLIS MN',
  'WHOLE FOODS MARKET AUSTIN TX',
  'APPLE.COM/BILL 800-692-7753 CA',
  'ZOOM.US 888-799-9666 SAN JOSE CA',
  'ADOBE SYSTEMS CREATIVE CLOUD CA',
  'HOME DEPOT #4928 ATLANTA GA',
  'VERIZON WIRELESS PMT NEW YORK NY',
  'CHEVRON 0039281 HOUSTON TX',
];

const DESCRIPTIONS_INCOME = [
  'PAYROLL DIRECT DEP ACME CORP',
  'STRIPE PAYMENTS TRANSFER P_99382',
  'CLIENT WIRE TRANSFER GLOBAL LOGISTICS',
  'INTEREST EARNED ON OPERATING BALANCE',
  'REFUND MERCHANT RETURN ADJUSTMENT',
  'CONSULTING SERVICES RETAINER INVOICE #402',
  'SQUARE INC DIRECT DEPOSIT',
  'CHECK DEPOSIT MOBILE APP CHK#9201',
];

function generateRandomTransactions(
  pageCount: number,
  txsPerPage = 12,
  startBalance = 15420.5,
  currency = 'USD ($)',
  bankName = 'Chase Bank',
  accountNumber = '•••• 7824'
): ConversionResult {
  const transactions: Transaction[] = [];
  let currentBalance = startBalance;
  let totalDebits = 0;
  let totalCredits = 0;

  const startDate = new Date(2024, 0, 1);

  for (let page = 1; page <= pageCount; page++) {
    for (let i = 0; i < txsPerPage; i++) {
      const isDeposit = Math.random() < 0.22; // ~22% deposits, 78% debits
      const dayOffset = Math.floor((page - 1) * 3 + (i / txsPerPage) * 3);
      const txDate = new Date(startDate);
      txDate.setDate(txDate.getDate() + dayOffset);

      const mm = String(txDate.getMonth() + 1).padStart(2, '0');
      const dd = String(txDate.getDate()).padStart(2, '0');
      const yyyy = txDate.getFullYear();
      const dateStr = `${mm}/${dd}/${yyyy}`;

      let amount = 0;
      let debit: number | null = null;
      let credit: number | null = null;
      let desc = '';
      let ref: string | undefined = undefined;

      if (isDeposit) {
        credit = Math.round((Math.random() * 4500 + 400) * 100) / 100;
        amount = credit;
        totalCredits += credit;
        currentBalance += credit;
        desc = DESCRIPTIONS_INCOME[Math.floor(Math.random() * DESCRIPTIONS_INCOME.length)];
        if (Math.random() < 0.3) ref = `DEP-${Math.floor(10000 + Math.random() * 90000)}`;
      } else {
        debit = Math.round((Math.random() * 650 + 12.5) * 100) / 100;
        amount = -debit;
        totalDebits += debit;
        currentBalance -= debit;
        desc = DESCRIPTIONS_EXPENSE[Math.floor(Math.random() * DESCRIPTIONS_EXPENSE.length)];
        if (Math.random() < 0.25) ref = `CHK-${Math.floor(1000 + Math.random() * 9000)}`;
      }

      currentBalance = Math.round(currentBalance * 100) / 100;

      transactions.push({
        id: `tx-sample-${page}-${i + 1}-${Math.random().toString(36).substr(2, 6)}`,
        date: dateStr,
        rawDate: dateStr,
        description: desc,
        reference: ref,
        debit,
        credit,
        amount,
        balance: currentBalance,
        page,
        confidence: 'high',
      });
    }
  }

  const closingBalance = currentBalance;
  const netChange = Math.round((totalCredits - totalDebits) * 100) / 100;

  const metadata: BankStatementMetadata = {
    bankName,
    accountNumber,
    accountType: 'Commercial Checking Account',
    currency,
    openingBalance: startBalance,
    closingBalance,
    totalDebits: Math.round(totalDebits * 100) / 100,
    totalCredits: Math.round(totalCredits * 100) / 100,
    netChange,
    pageCount,
    fileName: `${bankName.toLowerCase().replace(/\s+/g, '_')}_statement_${pageCount}pages.pdf`,
    fileSize: pageCount * 45 * 1024,
    reconciliationStatus: 'balanced',
    reconciliationDiff: 0,
  };

  return {
    id: `sample-conv-${Date.now()}`,
    fileName: metadata.fileName,
    fileSize: metadata.fileSize,
    pageCount,
    transactions,
    metadata,
    extractedPages: Array.from({ length: pageCount }, (_, i) => ({
      pageNum: i + 1,
      text: `Page ${i + 1} of ${pageCount} - ${bankName} Transaction Summary`,
      itemsCount: txsPerPage * 5,
    })),
    processedPages: pageCount,
    durationMs: Math.round(pageCount * 2.5),
    warnings: [],
  };
}

export const SAMPLE_PRESETS: SampleStatementPreset[] = [
  {
    id: 'chase-personal',
    name: 'Chase Personal Checking',
    bankName: 'Chase Bank',
    currency: 'USD ($)',
    currencySymbol: '$',
    pageCount: 4,
    description: 'Standard 4-page consumer checking statement with debit card transactions and mobile deposits.',
    badge: 'Popular',
    generator: () => generateRandomTransactions(4, 11, 8450.2, 'USD ($)', 'Chase Bank', '•••• 3819'),
  },
  {
    id: 'bofa-business',
    name: 'Bank of America Business',
    bankName: 'Bank of America',
    currency: 'USD ($)',
    currencySymbol: '$',
    pageCount: 15,
    description: '15-page corporate operating account with separate Debit & Credit columns and check numbers.',
    badge: '15 Pages',
    generator: () => generateRandomTransactions(15, 14, 48200.0, 'USD ($)', 'Bank of America', '•••• 9204'),
  },
  {
    id: 'barclays-uk',
    name: 'Barclays UK Current Account',
    bankName: 'Barclays',
    currency: 'GBP (£)',
    currencySymbol: '£',
    pageCount: 8,
    description: '8-page UK statement featuring GBP (£), Sort Code, Faster Payments, and Direct Debits.',
    badge: 'UK / GBP',
    generator: () => generateRandomTransactions(8, 12, 12850.75, 'GBP (£)', 'Barclays Bank UK', '20-04-15 48920194'),
  },
  {
    id: 'wells-fargo-commercial',
    name: 'Wells Fargo Commercial',
    bankName: 'Wells Fargo',
    currency: 'USD ($)',
    currencySymbol: '$',
    pageCount: 50,
    description: '50-page high-volume commercial statement with 650+ transactions and running balances.',
    badge: '50 Pages',
    generator: () => generateRandomTransactions(50, 13, 185000.0, 'USD ($)', 'Wells Fargo Commercial', '•••• 6621'),
  },
  {
    id: 'enterprise-1000-pages',
    name: '⚡ 1,000 Pages Mega Statement',
    bankName: 'Universal Institutional Bank',
    currency: 'USD ($)',
    currencySymbol: '$',
    pageCount: 1000,
    description: 'Ultimate 1,000-page benchmark statement containing 12,000+ transactions to verify unlimited processing.',
    badge: '⚡ Max 1000 Pages',
    generator: () => generateRandomTransactions(1000, 12, 500000.0, 'USD ($)', 'Universal Institutional Bank', '•••• 1000'),
  },
];
