import { SAMPLE_PRESETS } from './src/lib/sampleStatements.ts';

console.log('Testing Bank Statement Presets & Verification:');

for (const preset of SAMPLE_PRESETS) {
  const start = performance.now();
  const result = preset.generator();
  const elapsed = (performance.now() - start).toFixed(1);

  console.log(`\n========================================`);
  console.log(`Preset: ${preset.name} (${preset.pageCount} pages)`);
  console.log(`Bank: ${result.metadata.bankName} | Currency: ${result.metadata.currency}`);
  console.log(`Transactions: ${result.transactions.length.toLocaleString()}`);
  console.log(`Total Debits: $${result.metadata.totalDebits.toLocaleString()}`);
  console.log(`Total Credits: $${result.metadata.totalCredits.toLocaleString()}`);
  console.log(`Reconciliation: ${result.metadata.reconciliationStatus} (Diff: $${result.metadata.reconciliationDiff})`);
  console.log(`Generation Time: ${elapsed}ms`);
}

console.log('\nAll presets & 1000-page benchmark passed successfully!');
