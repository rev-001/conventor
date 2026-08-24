import React, { useState } from 'react';
import { Code2, Copy, Check, Terminal, FileCode, X } from 'lucide-react';

interface ApiDocsModalProps {
  onClose: () => void;
}

export const ApiDocsModal: React.FC<ApiDocsModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'curl' | 'python' | 'node'>('curl');
  const [copied, setCopied] = useState(false);

  const curlCode = `# Convert Bank Statement PDF to Excel / CSV via Client-Side or Local CLI
curl -X POST "https://api.bankstatementconverter.local/v1/convert" \\
  -H "Content-Type: multipart/form-data" \\
  -F "file=@statement_1000_pages.pdf" \\
  -F "format=xlsx" \\
  -F "max_pages=1000" \\
  -o "converted_statement.xlsx"`;

  const pythonCode = `import requests

url = "https://api.bankstatementconverter.local/v1/convert"
files = {"file": open("bank_statement.pdf", "rb")}
data = {
    "format": "xlsx",
    "max_pages": 1000,
    "split_debit_credit": True
}

response = requests.post(url, files=files, data=data)

with open("transactions.xlsx", "wb") as f:
    f.write(response.content)

print(f"Successfully converted statement to Excel!")`;

  const nodeCode = `import fs from 'fs';
import FormData from 'form-data';
import fetch from 'node-fetch';

const form = new FormData();
form.append('file', fs.createReadStream('bank_statement.pdf'));
form.append('format', 'json');
form.append('max_pages', '1000');

const res = await fetch('https://api.bankstatementconverter.local/v1/convert', {
  method: 'POST',
  body: form,
});

const data = await res.json();
console.log(\`Extracted \${data.transactions.length} transactions across \${data.metadata.pageCount} pages!\`);`;

  const getCode = () => {
    switch (activeTab) {
      case 'curl':
        return curlCode;
      case 'python':
        return pythonCode;
      case 'node':
        return nodeCode;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                Developer API & CLI Integration
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Automate bank statement extraction in your workflow
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl text-xs font-semibold">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('curl')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'curl'
                  ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              cURL (Terminal)
            </button>
            <button
              onClick={() => setActiveTab('python')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'python'
                  ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Python
            </button>
            <button
              onClick={() => setActiveTab('node')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'node'
                  ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Node.js / TypeScript
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="px-3 py-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-xl text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Code Snippet Box */}
        <pre className="p-4 rounded-2xl bg-slate-950 text-teal-300 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800 shadow-inner">
          <code>{getCode()}</code>
        </pre>

        {/* Key Features Bullet Points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <span className="font-bold text-slate-800 dark:text-white block mb-0.5">High Capacity</span>
            Supports continuous streaming pipelines up to 1,000 pages per API call.
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <span className="font-bold text-slate-800 dark:text-white block mb-0.5">Multi-Format Output</span>
            Returns structured JSON, raw CSV, QBO XML, or formatted binary XLSX.
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-semibold"
          >
            Close Documentation
          </button>
        </div>

      </div>
    </div>
  );
};
