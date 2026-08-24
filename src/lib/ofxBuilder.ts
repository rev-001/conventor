import { BankStatementMetadata, Transaction } from '../types/index';

/**
 * Builds standard OFX 1.02 XML/SGML file for import into QuickBooks (.qbo) or OFX-compatible tools
 */
export function exportToQbo(
  transactions: Transaction[],
  metadata: BankStatementMetadata
): void {
  const now = new Date();
  const dateFormatted = formatDateOfx(now);

  const bankId = '123456789';
  const acctId = metadata.accountNumber ? metadata.accountNumber.replace(/[^0-9]/g, '') || '12345678' : '12345678';
  const acctType = 'CHECKING';

  // Compute start and end dates
  const txDates = transactions
    .map((t) => parseDateForOfx(t.date))
    .filter((d): d is Date => d !== null)
    .sort((a, b) => a.getTime() - b.getTime());

  const dtStart = txDates.length > 0 ? formatDateOfx(txDates[0]) : dateFormatted;
  const dtEnd = txDates.length > 0 ? formatDateOfx(txDates[txDates.length - 1]) : dateFormatted;

  let txListStr = '';

  transactions.forEach((tx, idx) => {
    const txDate = parseDateForOfx(tx.date) || now;
    const txDateStr = formatDateOfx(txDate);
    const trnType = tx.amount >= 0 ? 'CREDIT' : 'DEBIT';
    const fitId = `TX${tx.page || 1}${idx + 1}${txDate.getTime().toString().slice(-6)}`;
    const memo = escapeXml(tx.description);
    const refNum = tx.reference ? `<CHECKNUM>${escapeXml(tx.reference)}</CHECKNUM>` : '';

    txListStr += `
        <STMTTRN>
          <TRNTYPE>${trnType}</TRNTYPE>
          <DTPOSTED>${txDateStr}</DTPOSTED>
          <TRNAMT>${tx.amount.toFixed(2)}</TRNAMT>
          <FITID>${fitId}</FITID>
          ${refNum}
          <NAME>${memo.slice(0, 32)}</NAME>
          <MEMO>${memo}</MEMO>
        </STMTTRN>`;
  });

  const ledgerBal = metadata.closingBalance !== null ? metadata.closingBalance.toFixed(2) : '0.00';

  const ofxContent = `OFXHEADER:100
DATA:OFXSGML
VERSION:102
SECURITY:NONE
ENCODING:USASCII
CHARSET:1252
COMPRESSION:NONE
OLDFILEUID:NONE
NEWFILEUID:NONE

<OFX>
  <SIGNONMSGSRSV1>
    <SONRS>
      <STATUS>
        <CODE>0</CODE>
        <SEVERITY>INFO</SEVERITY>
      </STATUS>
      <DTSERVER>${dateFormatted}</DTSERVER>
      <LANGUAGE>ENG</LANGUAGE>
      <INTU.BID>3000</INTU.BID>
    </SONRS>
  </SIGNONMSGSRSV1>
  <BANKMSGSRSV1>
    <STMTTRNRS>
      <TRNUID>1001</TRNUID>
      <STATUS>
        <CODE>0</CODE>
        <SEVERITY>INFO</SEVERITY>
      </STATUS>
      <STMTRS>
        <CURDEF>${metadata.currency.includes('EUR') ? 'EUR' : metadata.currency.includes('GBP') ? 'GBP' : 'USD'}</CURDEF>
        <BANKACCTFROM>
          <BANKID>${bankId}</BANKID>
          <ACCTID>${acctId}</ACCTID>
          <ACCTTYPE>${acctType}</ACCTTYPE>
        </BANKACCTFROM>
        <BANKTRANLIST>
          <DTSTART>${dtStart}</DTSTART>
          <DTEND>${dtEnd}</DTEND>
          ${txListStr}
        </BANKTRANLIST>
        <LEDGERBAL>
          <BALAMT>${ledgerBal}</BALAMT>
          <DTASOF>${dtEnd}</DTASOF>
        </LEDGERBAL>
      </STMTRS>
    </STMTTRNRS>
  </BANKMSGSRSV1>
</OFX>`;

  const blob = new Blob([ofxContent], { type: 'application/x-ofx;charset=utf-8;' });
  const filename = `${sanitizeFileName(metadata.fileName)}_quickbooks.qbo`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function formatDateOfx(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const tzSuffix = '[-5' + ':EST]';
  return `${yyyy}${mm}${dd}120000${tzSuffix}`;
}

function parseDateForOfx(dateStr: string): Date | null {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (!isNaN(parsed.getTime())) return parsed;

  // Try MM/DD/YYYY or DD/MM/YYYY
  const parts = dateStr.split(/[/.-]/);
  if (parts.length === 3) {
    const p1 = parseInt(parts[0], 10);
    const p2 = parseInt(parts[1], 10);
    let y = parseInt(parts[2], 10);
    if (y < 100) y += 2000;

    // assume month/day/year
    if (p1 <= 12 && p2 <= 31) {
      return new Date(y, p1 - 1, p2);
    }
  }
  return null;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function sanitizeFileName(name?: string): string {
  if (!name) return 'bank_statement';
  return name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_');
}
