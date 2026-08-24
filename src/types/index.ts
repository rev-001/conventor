export interface Transaction {
  id: string;
  date: string;
  rawDate?: string;
  description: string;
  reference?: string;
  debit: number | null;
  credit: number | null;
  amount: number; // positive for deposit/credit, negative for debit/withdrawal
  balance: number | null;
  page: number;
  confidence?: 'high' | 'medium' | 'low';
  category?: string;
  isModified?: boolean;
}

export interface BankStatementMetadata {
  bankName?: string;
  accountNumber?: string;
  accountType?: string;
  accountHolder?: string;
  statementPeriod?: {
    startDate?: string;
    endDate?: string;
  };
  currency: string;
  openingBalance: number | null;
  closingBalance: number | null;
  totalDebits: number;
  totalCredits: number;
  netChange: number;
  pageCount: number;
  fileName: string;
  fileSize: number;
  reconciliationStatus?: 'balanced' | 'discrepancy' | 'unverified';
  reconciliationDiff?: number;
}

export interface ConversionResult {
  id: string;
  fileName: string;
  fileSize: number;
  pageCount: number;
  transactions: Transaction[];
  metadata: BankStatementMetadata;
  extractedPages: { pageNum: number; text: string; itemsCount: number }[];
  processedPages: number;
  durationMs: number;
  warnings: string[];
}

export interface ProcessingProgress {
  status: 'idle' | 'reading_file' | 'extracting_pages' | 'detecting_tables' | 'reconciling' | 'completed' | 'error';
  currentPage: number;
  totalPages: number;
  progressPct: number;
  transactionsFound: number;
  currentFileName: string;
  speedPagesPerSec?: number;
  etaSeconds?: number;
  message?: string;
  error?: string;
}

export interface ExportOptions {
  format: 'xlsx' | 'csv' | 'json' | 'qbo' | 'tsv';
  dateOrder: 'YYYY-MM-DD' | 'MM/DD/YYYY' | 'DD/MM/YYYY';
  splitDebitCredit: boolean;
  includeBalance: boolean;
  includePageNumber: boolean;
  includeReference: boolean;
  delimiter: ',' | ';' | '\t';
  currencySymbol: string;
  includeSummaryHeader: boolean;
  reverseOrder: boolean;
}
