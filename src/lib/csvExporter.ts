import { BankStatementMetadata, ExportOptions, Transaction } from '../types/index';

export function exportToCsv(
  transactions: Transaction[],
  metadata: BankStatementMetadata,
  options?: Partial<ExportOptions>
): void {
  const delimiter = options?.delimiter || ',';
  let txList = [...transactions];
  if (options?.reverseOrder) {
    txList.reverse();
  }

  const lines: string[] = [];

  // UTF-8 BOM for perfect Excel symbol rendering
  const BOM = '\uFEFF';

  // Headers
  const headers = ['Date', 'Description'];
  if (options?.includeReference !== false) headers.push('Reference');
  if (options?.splitDebitCredit !== false) {
    headers.push('Debit', 'Credit');
  } else {
    headers.push('Amount');
  }
  if (options?.includeBalance !== false) headers.push('Balance');
  if (options?.includePageNumber !== false) headers.push('Page');

  lines.push(headers.map(escapeCsvField).join(delimiter));

  // Rows
  for (const tx of txList) {
    const fields: string[] = [
      tx.date,
      tx.description,
    ];

    if (options?.includeReference !== false) {
      fields.push(tx.reference || '');
    }

    if (options?.splitDebitCredit !== false) {
      fields.push(tx.debit !== null ? tx.debit.toFixed(2) : '');
      fields.push(tx.credit !== null ? tx.credit.toFixed(2) : '');
    } else {
      fields.push(tx.amount.toFixed(2));
    }

    if (options?.includeBalance !== false) {
      fields.push(tx.balance !== null ? tx.balance.toFixed(2) : '');
    }

    if (options?.includePageNumber !== false) {
      fields.push(String(tx.page));
    }

    lines.push(fields.map(escapeCsvField).join(delimiter));
  }

  const csvContent = BOM + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, `${sanitizeFileName(metadata.fileName)}_converted.csv`);
}

export function exportToJson(
  transactions: Transaction[],
  metadata: BankStatementMetadata
): void {
  const exportPayload = {
    exportDate: new Date().toISOString(),
    generator: 'Bank Statement Converter (Up to 1000 Pages)',
    metadata,
    transactionsCount: transactions.length,
    transactions,
  };

  const jsonContent = JSON.stringify(exportPayload, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  downloadBlob(blob, `${sanitizeFileName(metadata.fileName)}_converted.json`);
}

export function copyToClipboard(
  transactions: Transaction[],
  format: 'tsv' | 'csv' = 'tsv'
): Promise<boolean> {
  const delimiter = format === 'tsv' ? '\t' : ',';
  const headers = ['Date', 'Description', 'Reference', 'Debit', 'Credit', 'Amount', 'Balance', 'Page'];
  const lines: string[] = [headers.join(delimiter)];

  for (const tx of transactions) {
    const row = [
      tx.date,
      tx.description.replace(/[\r\n\t]/g, ' '),
      tx.reference || '',
      tx.debit !== null ? tx.debit.toFixed(2) : '',
      tx.credit !== null ? tx.credit.toFixed(2) : '',
      tx.amount.toFixed(2),
      tx.balance !== null ? tx.balance.toFixed(2) : '',
      String(tx.page),
    ];
    lines.push(row.join(delimiter));
  }

  return navigator.clipboard.writeText(lines.join('\n')).then(() => true).catch(() => false);
}

function escapeCsvField(val: string): string {
  if (val.includes(',') || val.includes('"') || val.includes('\n') || val.includes(';')) {
    return `"${val.replace(/"/g, '""')}"`;
  }
  return val;
}

function sanitizeFileName(name?: string): string {
  if (!name) return 'bank_statement';
  return name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_');
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
