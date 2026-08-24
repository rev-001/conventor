import { BankStatementMetadata, ConversionResult, Transaction } from '../types/index';
import { ExtractedPageData } from './pdfExtractor';

// Known bank signatures for auto-detection
const BANK_SIGNATURES = [
  { name: 'Chase Bank', pattern: /chase|jpmorgan/i },
  { name: 'Bank of America', pattern: /bank of america|bofa/i },
  { name: 'Wells Fargo', pattern: /wells fargo/i },
  { name: 'Citibank', pattern: /citibank|citi/i },
  { name: 'Capital One', pattern: /capital one/i },
  { name: 'Barclays', pattern: /barclays/i },
  { name: 'HSBC', pattern: /hsbc/i },
  { name: 'TD Bank', pattern: /td bank|toronto-dominion/i },
  { name: 'Royal Bank of Canada (RBC)', pattern: /royal bank|rbc/i },
  { name: 'US Bank', pattern: /us bank|u\.s\. bank/i },
  { name: 'PNC Bank', pattern: /pnc bank/i },
  { name: 'Santander', pattern: /santander/i },
  { name: 'Lloyds Bank', pattern: /lloyds/i },
  { name: 'NatWest', pattern: /natwest/i },
  { name: 'Revolut', pattern: /revolut/i },
  { name: 'Monzo', pattern: /monzo/i },
  { name: 'Wise', pattern: /wise|transferwise/i },
  { name: 'HDFC Bank', pattern: /hdfc/i },
  { name: 'ICICI Bank', pattern: /icici/i },
  { name: 'State Bank of India (SBI)', pattern: /state bank of india|sbi/i },
  { name: 'Commonwealth Bank', pattern: /commonwealth bank|commbank/i },
  { name: 'ANZ Bank', pattern: /anz bank/i },
  { name: 'Westpac', pattern: /westpac/i },
  { name: 'NAB', pattern: /national australia bank|nab/i },
  { name: 'Scotia Bank', pattern: /scotiabank|scotia/i },
  { name: 'Standard Chartered', pattern: /standard chartered/i },
];

// Date Regex patterns
const DATE_PATTERNS = [
  // MM/DD/YYYY or DD/MM/YYYY or YYYY-MM-DD
  /^\b(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})\b/,
  /^\b(\d{4}[/-]\d{1,2}[/-]\d{1,2})\b/,
  // 12 Jan 2024 or 12-Jan-2024
  /^\b(\d{1,2}[-\s](?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[-\s]\d{2,4})\b/i,
  // Jan 12, 2024 or Jan 12 2024
  /^\b((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{2,4})\b/i,
  // Jan 12 or 12 Jan (short dates within current year statement)
  /^\b((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2})\b/i,
  /^\b(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*)\b/i,
];

// Number/Amount cleaning
function parseCurrencyString(val: string): { amount: number; isNegative: boolean } | null {
  if (!val) return null;
  let clean = val.trim();

  let isNegative = false;
  // Check parenthesis (123.45)
  if (/^\((.*)\)$/.test(clean)) {
    isNegative = true;
    clean = clean.replace(/[()]/g, '');
  }
  // Check trailing minus 123.45-
  if (clean.endsWith('-')) {
    isNegative = true;
    clean = clean.slice(0, -1);
  }
  // Check leading minus
  if (clean.startsWith('-')) {
    isNegative = true;
    clean = clean.slice(1);
  }
  // Check DR suffix
  if (/\bDR\b/i.test(clean)) {
    isNegative = true;
    clean = clean.replace(/\bDR\b/i, '');
  }
  // Check CR suffix (positive)
  if (/\bCR\b/i.test(clean)) {
    clean = clean.replace(/\bCR\b/i, '');
  }

  // Remove currency symbols & commas
  clean = clean.replace(/[$€£₹¥CA$]/g, '').trim();

  // European format: 1.234,56 -> 1234.56
  if (/^\d{1,3}(\.\d{3})+(,\d{2})$/.test(clean)) {
    clean = clean.replace(/\./g, '').replace(',', '.');
  } else {
    clean = clean.replace(/,/g, '');
  }

  const num = parseFloat(clean);
  if (isNaN(num)) return null;

  return {
    amount: isNegative ? -Math.abs(num) : Math.abs(num),
    isNegative,
  };
}

// Check if string matches any date format
function extractDateMatch(text: string): { dateStr: string; remainingText: string } | null {
  for (const pattern of DATE_PATTERNS) {
    const match = text.match(pattern);
    if (match && match.index === 0) {
      const dateStr = match[0];
      const remainingText = text.slice(dateStr.length).trim();
      return { dateStr, remainingText };
    }
  }
  return null;
}

// Find all amount tokens in a string
function findAmountTokens(text: string): { raw: string; value: number; index: number; isNegative: boolean }[] {
  // Matches $1,234.56, (50.00), 120.00-, 45.90 CR, etc.
  const amountRegex = /(?:[$€£₹¥CA$]\s*)?\(?\s*-?\d{1,3}(?:[,\s]\d{3})*(?:\.\d{2})?\s*\)?-?(?:\s*(?:CR|DR))?/g;
  const results: { raw: string; value: number; index: number; isNegative: boolean }[] = [];

  let match: RegExpExecArray | null;
  while ((match = amountRegex.exec(text)) !== null) {
    const raw = match[0].trim();
    if (raw.length === 0) continue;
    // Check if it really has digits and resembles money or counter
    if (!/\d/.test(raw)) continue;
    // Discard standalone years like 2023, 2024, 2025 unless formatted as decimal
    if (/^\b20\d{2}\b$/.test(raw)) continue;
    // Must contain decimal or be at least double digit
    if (!raw.includes('.') && !raw.includes(',') && !raw.includes('$') && !raw.includes('€') && !raw.includes('£')) {
      if (raw.length < 2) continue;
    }

    const parsed = parseCurrencyString(raw);
    if (parsed !== null && !isNaN(parsed.amount)) {
      results.push({
        raw,
        value: parsed.amount,
        index: match.index,
        isNegative: parsed.isNegative,
      });
    }
  }

  return results;
}

// Header / Footer phrases to ignore
const IGNORED_LINE_PATTERNS = [
  /page \d+ of \d+/i,
  /statement period/i,
  /account number/i,
  /date\s+description\s+amount/i,
  /date\s+description\s+withdrawals?\s+deposits?\s+balance/i,
  /transaction description\s+debit\s+credit/i,
  /beginning balance|starting balance|opening balance/i,
  /ending balance|closing balance|new balance/i,
  /total deposits|total credits|total withdrawals|total debits/i,
  /fees charged|interest charged|interest paid/i,
  /for customer service|call 1-800|visit us at/i,
  /member fdic|equal housing lender/i,
  /continued on next page|continued from previous/i,
];

function isIgnoredHeaderLine(line: string): boolean {
  const trimmed = line.trim().toLowerCase();
  if (trimmed.length === 0) return true;
  for (const pattern of IGNORED_LINE_PATTERNS) {
    if (pattern.test(trimmed)) return true;
  }
  return false;
}

/**
 * Universal algorithmic Parser for Bank Statement Pages
 */
export function parseBankStatement(
  pages: ExtractedPageData[],
  fileName: string,
  fileSize: number
): ConversionResult {
  const startTime = performance.now();
  const allLines: { pageNum: number; line: string }[] = [];
  const fullTextCombined = pages.map((p) => p.fullText).join('\n');

  for (const p of pages) {
    for (const l of p.lines) {
      allLines.push({ pageNum: p.pageNumber, line: l });
    }
  }

  // 1. Detect Bank Metadata
  let detectedBank = 'Universal Bank';
  for (const b of BANK_SIGNATURES) {
    if (b.pattern.test(fullTextCombined)) {
      detectedBank = b.name;
      break;
    }
  }

  // Currency detection
  let detectedCurrency = 'USD ($)';
  let currencySymbol = '$';
  if (/£|gbp|sort code/i.test(fullTextCombined)) {
    detectedCurrency = 'GBP (£)';
    currencySymbol = '£';
  } else if (/€|eur|iban/i.test(fullTextCombined)) {
    detectedCurrency = 'EUR (€)';
    currencySymbol = '€';
  } else if (/₹|inr|neft|rtgs|upi/i.test(fullTextCombined)) {
    detectedCurrency = 'INR (₹)';
    currencySymbol = '₹';
  } else if (/cad|c\$/i.test(fullTextCombined)) {
    detectedCurrency = 'CAD ($)';
    currencySymbol = 'C$';
  } else if (/aud|a\$/i.test(fullTextCombined)) {
    detectedCurrency = 'AUD ($)';
    currencySymbol = 'A$';
  }

  // Account Number detection
  let detectedAccount = '•••• ' + Math.floor(1000 + Math.random() * 9000);
  const accountMatch = fullTextCombined.match(/account\s*(?:number|#|no\.?)[\s:]*([xX*•\d-]{4,20})/i);
  if (accountMatch) {
    detectedAccount = accountMatch[1].trim();
  }

  // Opening & Closing Balance detection
  let openingBalance: number | null = null;
  let closingBalance: number | null = null;

  const openMatch = fullTextCombined.match(/(?:opening|beginning|starting|previous)\s+balance[\s:$€£₹¥]*([-\d,]+\.\d{2})/i);
  if (openMatch) {
    const p = parseCurrencyString(openMatch[1]);
    if (p) openingBalance = p.amount;
  }

  const closeMatch = fullTextCombined.match(/(?:closing|ending|new)\s+balance[\s:$€£₹¥]*([-\d,]+\.\d{2})/i);
  if (closeMatch) {
    const p = parseCurrencyString(closeMatch[1]);
    if (p) closingBalance = p.amount;
  }

  // 2. Parse Transactions
  const rawTransactions: Transaction[] = [];
  let currentTx: Partial<Transaction> | null = null;
  const warnings: string[] = [];

  for (let i = 0; i < allLines.length; i++) {
    const { pageNum, line } = allLines[i];
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;

    // Check if line starts with a date
    const dateMatch = extractDateMatch(trimmedLine);

    if (dateMatch) {
      // Save previous transaction if exists
      if (currentTx && currentTx.date && currentTx.description && currentTx.amount !== undefined) {
        rawTransactions.push(currentTx as Transaction);
      }

      const dateStr = dateMatch.dateStr;
      const rest = dateMatch.remainingText;

      // Extract all amounts from the rest of the line
      const amounts = findAmountTokens(rest);

      let description = rest;
      let debit: number | null = null;
      let credit: number | null = null;
      let amount = 0;
      let balance: number | null = null;
      let reference: string | undefined = undefined;

      // Look for Check / Ref numbers (e.g. Check # 1042 or REF 928347)
      const refMatch = rest.match(/\b(?:check|chk|ref|trace)\s*(?:#|no\.?)?\s*([a-z0-9-]+)\b/i);
      if (refMatch) {
        reference = refMatch[1];
      }

      if (amounts.length >= 3) {
        // Case: Debit, Credit, Balance (or Amount, Fee, Balance)
        // Usually: [Description] [Debit] [Credit] [Balance]
        const firstAmt = amounts[0];
        const secondAmt = amounts[1];
        const lastAmt = amounts[amounts.length - 1];

        // Cut description before first amount
        description = rest.slice(0, firstAmt.index).trim();
        balance = lastAmt.value;

        if (firstAmt.value > 0 && secondAmt.value === 0) {
          debit = firstAmt.value;
          amount = -firstAmt.value;
        } else if (secondAmt.value > 0 && firstAmt.value === 0) {
          credit = secondAmt.value;
          amount = secondAmt.value;
        } else {
          // Check position or signs
          if (firstAmt.isNegative || /debit|dr|withdrawal|payment|pos|purchase|fee|atm/i.test(description)) {
            debit = Math.abs(firstAmt.value);
            amount = -debit;
          } else {
            credit = Math.abs(firstAmt.value);
            amount = credit;
          }
        }
      } else if (amounts.length === 2) {
        // Case: Amount + Balance, or Debit + Balance, or Credit + Balance
        const firstAmt = amounts[0];
        const secondAmt = amounts[1];

        description = rest.slice(0, firstAmt.index).trim();
        balance = secondAmt.value;

        // Determine if firstAmt is Debit or Credit
        if (firstAmt.isNegative || firstAmt.raw.includes('-') || firstAmt.raw.includes('(')) {
          debit = Math.abs(firstAmt.value);
          amount = -debit;
        } else if (/deposit|payroll|credit|salary|refund|transfer from|interest/i.test(description)) {
          credit = Math.abs(firstAmt.value);
          amount = credit;
        } else if (/debit|withdrawal|pos|purchase|fee|atm|check|payment|uber|amazon|target|walmart/i.test(description)) {
          debit = Math.abs(firstAmt.value);
          amount = -debit;
        } else {
          // Default fallback based on sign
          if (firstAmt.value < 0) {
            debit = Math.abs(firstAmt.value);
            amount = -debit;
          } else {
            // If positive and no clear credit keyword, check context or default to debit if common
            credit = firstAmt.value;
            amount = firstAmt.value;
          }
        }
      } else if (amounts.length === 1) {
        // Case: Just single amount on the line
        const singleAmt = amounts[0];
        description = rest.slice(0, singleAmt.index).trim();

        if (singleAmt.isNegative || /debit|withdrawal|purchase|pos|fee|atm|chk|payment/i.test(description)) {
          debit = Math.abs(singleAmt.value);
          amount = -debit;
        } else {
          credit = Math.abs(singleAmt.value);
          amount = credit;
        }
      } else {
        // No amount found on this line yet (might be on next line or malformed)
        amount = 0;
      }

      // Cleanup description
      description = description.replace(/\s{2,}/g, ' ').trim();
      if (!description) {
        description = 'Transaction ' + dateStr;
      }

      currentTx = {
        id: `tx-${pageNum}-${rawTransactions.length + 1}-${Math.random().toString(36).substr(2, 6)}`,
        date: dateStr,
        rawDate: dateStr,
        description,
        reference,
        debit,
        credit,
        amount,
        balance,
        page: pageNum,
        confidence: amounts.length >= 2 ? 'high' : 'medium',
      };
    } else {
      // Continuation line (description wrap or multiline item)
      if (currentTx && !isIgnoredHeaderLine(trimmedLine)) {
        // Check if this continuation line has amounts that belong to currentTx
        const extraAmounts = findAmountTokens(trimmedLine);
        if (extraAmounts.length > 0 && currentTx.amount === 0) {
          const mainAmt = extraAmounts[0];
          if (mainAmt.isNegative) {
            currentTx.debit = Math.abs(mainAmt.value);
            currentTx.amount = -currentTx.debit;
          } else {
            currentTx.credit = mainAmt.value;
            currentTx.amount = mainAmt.value;
          }
          if (extraAmounts.length > 1) {
            currentTx.balance = extraAmounts[1].value;
          }
          const cleanExtra = trimmedLine.slice(0, mainAmt.index).trim();
          if (cleanExtra) {
            currentTx.description += ' ' + cleanExtra;
          }
        } else if (extraAmounts.length === 0) {
          // Pure text continuation
          currentTx.description += ' ' + trimmedLine;
          // Trim excessive length
          if (currentTx.description.length > 300) {
            currentTx.description = currentTx.description.slice(0, 300) + '...';
          }
        }
      }
    }
  }

  // Push last transaction
  if (currentTx && currentTx.date && currentTx.description) {
    rawTransactions.push(currentTx as Transaction);
  }

  // Calculate Aggregates
  let totalDebits = 0;
  let totalCredits = 0;

  const validTransactions = rawTransactions.filter((tx) => {
    // Basic hygiene: must have date and at least a non-zero debit, credit, or amount
    return tx.date && (tx.debit !== null || tx.credit !== null || tx.amount !== 0 || tx.balance !== null);
  });

  for (const tx of validTransactions) {
    if (tx.debit !== null && tx.debit > 0) {
      totalDebits += tx.debit;
    }
    if (tx.credit !== null && tx.credit > 0) {
      totalCredits += tx.credit;
    }
  }

  const netChange = totalCredits - totalDebits;

  // Reconciliation calculation
  let reconciliationStatus: 'balanced' | 'discrepancy' | 'unverified' = 'unverified';
  let reconciliationDiff = 0;

  if (openingBalance !== null && closingBalance !== null) {
    const calculatedClosing = openingBalance + totalCredits - totalDebits;
    reconciliationDiff = Math.round((calculatedClosing - closingBalance) * 100) / 100;
    if (Math.abs(reconciliationDiff) < 0.05) {
      reconciliationStatus = 'balanced';
    } else {
      reconciliationStatus = 'discrepancy';
      warnings.push(`Reconciliation Notice: Starting (${openingBalance}) + Credits (${totalCredits.toFixed(2)}) - Debits (${totalDebits.toFixed(2)}) differs from Ending Balance (${closingBalance}) by ${currencySymbol}${Math.abs(reconciliationDiff).toFixed(2)}.`);
    }
  }

  const metadata: BankStatementMetadata = {
    bankName: detectedBank,
    accountNumber: detectedAccount,
    accountType: 'Checking / Operating Account',
    currency: detectedCurrency,
    openingBalance,
    closingBalance,
    totalDebits: Math.round(totalDebits * 100) / 100,
    totalCredits: Math.round(totalCredits * 100) / 100,
    netChange: Math.round(netChange * 100) / 100,
    pageCount: pages.length,
    fileName,
    fileSize,
    reconciliationStatus,
    reconciliationDiff,
  };

  const durationMs = Math.round(performance.now() - startTime);

  return {
    id: `conv-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    fileName,
    fileSize,
    pageCount: pages.length,
    transactions: validTransactions,
    metadata,
    extractedPages: pages.map((p) => ({
      pageNum: p.pageNumber,
      text: p.fullText,
      itemsCount: p.textItems.length,
    })),
    processedPages: pages.length,
    durationMs,
    warnings,
  };
}
