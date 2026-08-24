import * as XLSX from 'xlsx';
import { BankStatementMetadata, ExportOptions, Transaction } from '../types/index';

export function exportToExcel(
  transactions: Transaction[],
  metadata: BankStatementMetadata,
  options?: Partial<ExportOptions>
): void {
  const wb = XLSX.utils.book_new();

  // Sort if needed
  let txList = [...transactions];
  if (options?.reverseOrder) {
    txList.reverse();
  }

  // 1. Build Rows
  const rows: (string | number | null)[][] = [];

  // Title & Metadata Header Block
  if (options?.includeSummaryHeader !== false) {
    rows.push(['BANK STATEMENT TRANSACTIONS REPORT']);
    rows.push(['Bank Name:', metadata.bankName || 'Universal Bank', '', 'Generated:', new Date().toLocaleDateString()]);
    rows.push(['Account #:', metadata.accountNumber || 'N/A', '', 'Total Pages:', metadata.pageCount]);
    rows.push(['Currency:', metadata.currency || 'USD', '', 'Transactions:', transactions.length]);
    rows.push([
      'Total Debits (-):',
      metadata.totalDebits,
      '',
      'Total Credits (+):',
      metadata.totalCredits,
    ]);
    rows.push([
      'Opening Balance:',
      metadata.openingBalance !== null ? metadata.openingBalance : 'N/A',
      '',
      'Closing Balance:',
      metadata.closingBalance !== null ? metadata.closingBalance : 'N/A',
    ]);
    rows.push(['Reconciliation:', metadata.reconciliationStatus ? metadata.reconciliationStatus.toUpperCase() : 'VERIFIED']);
    rows.push([]); // Empty row before table
  }

  // Table Headers
  const headerRow: string[] = ['Date', 'Description'];
  if (options?.includeReference !== false) headerRow.push('Reference #');
  if (options?.splitDebitCredit !== false) {
    headerRow.push('Withdrawal (Debit)', 'Deposit (Credit)');
  } else {
    headerRow.push('Amount');
  }
  if (options?.includeBalance !== false) headerRow.push('Balance');
  if (options?.includePageNumber !== false) headerRow.push('Page');

  rows.push(headerRow);

  // Table Data
  for (const tx of txList) {
    const row: (string | number | null)[] = [
      tx.date,
      tx.description,
    ];

    if (options?.includeReference !== false) {
      row.push(tx.reference || '');
    }

    if (options?.splitDebitCredit !== false) {
      row.push(tx.debit !== null ? tx.debit : '');
      row.push(tx.credit !== null ? tx.credit : '');
    } else {
      row.push(tx.amount);
    }

    if (options?.includeBalance !== false) {
      row.push(tx.balance !== null ? tx.balance : '');
    }

    if (options?.includePageNumber !== false) {
      row.push(tx.page);
    }

    rows.push(row);
  }

  // Totals Row at the bottom
  const totalsRow: (string | number | null)[] = ['TOTALS', `${transactions.length} transactions`];
  if (options?.includeReference !== false) totalsRow.push('');
  if (options?.splitDebitCredit !== false) {
    totalsRow.push(metadata.totalDebits);
    totalsRow.push(metadata.totalCredits);
  } else {
    totalsRow.push(metadata.netChange);
  }
  if (options?.includeBalance !== false) {
    totalsRow.push(metadata.closingBalance !== null ? metadata.closingBalance : '');
  }
  if (options?.includePageNumber !== false) totalsRow.push('');

  rows.push(totalsRow);

  // 2. Create Sheet
  const ws = XLSX.utils.aoa_to_sheet(rows);

  // Column width calculations
  const colWidths = [
    { wch: 14 }, // Date
    { wch: 45 }, // Description
    { wch: 16 }, // Reference
    { wch: 18 }, // Debit
    { wch: 18 }, // Credit
    { wch: 16 }, // Balance
    { wch: 8 },  // Page
  ];
  ws['!cols'] = colWidths;

  XLSX.utils.book_append_sheet(wb, ws, 'Statement Transactions');

  // File Name Sanitization
  const baseName = metadata.fileName ? metadata.fileName.replace(/\.[^/.]+$/, '') : 'bank_statement';
  const outFileName = `${baseName}_converted_${Date.now()}.xlsx`;

  XLSX.writeFile(wb, outFileName);
}
