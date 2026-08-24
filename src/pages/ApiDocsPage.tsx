import React, { useState } from 'react';
import { Code2, Copy, Check, Terminal, FileCode, Zap, Sparkles, BookOpen, Layers, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ApiDocsPage: React.FC = () => {
  const { currentThemeConfig } = useTheme();
  const [activeTab, setActiveTab] = useState<'curl' | 'python' | 'node' | 'go'>('curl');
  const [copied, setCopied] = useState(false);

  const curlCode = `# 1. Convert any PDF bank statement up to 1,000 pages to Excel (.xlsx)
curl -X POST "http://10.215.4.195:5173/api/v1/convert" \\
  -H "Authorization: Bearer sf_live_your_api_key" \\
  -H "Content-Type: multipart/form-data" \\
  -F "file=@annual_statement_1000_pages.pdf" \\
  -F "format=xlsx" \\
  -F "split_debit_credit=true" \\
  -F "reconcile=true" \\
  -o "converted_statement.xlsx"`;

  const pythonCode = `import requests

# StatementFlow 1000 Python Client
API_URL = "http://10.215.4.195:5173/api/v1/convert"
API_KEY = "sf_live_your_api_key"

files = {"file": open("chase_statement_1000_pages.pdf", "rb")}
data = {
    "format": "xlsx",
    "max_pages": 1000,
    "split_debit_credit": True,
    "include_reconciliation": True
}
headers = {"Authorization": f"Bearer {API_KEY}"}

response = requests.post(API_URL, files=files, data=data, headers=headers)

with open("output_transactions.xlsx", "wb") as f:
    f.write(response.content)

print("Statement converted successfully! 1,000 pages parsed.")`;

  const nodeCode = `import fs from 'fs';
import FormData from 'form-data';
import fetch from 'node-fetch';

const form = new FormData();
form.append('file', fs.createReadStream('bofa_statement.pdf'));
form.append('format', 'json');
form.append('max_pages', '1000');

const response = await fetch('http://10.215.4.195:5173/api/v1/convert', {
  method: 'POST',
  headers: { 'Authorization': 'Bearer sf_live_your_api_key' },
  body: form,
});

const result = await response.json();
console.log(\`Extracted \${result.transactions.length} rows across \${result.metadata.pageCount} pages!\`);
console.log(\`Reconciliation Status: \${result.metadata.reconciliationStatus}\`);`;

  const goCode = `package main

import (
	"bytes"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"os"
)

func main() {
	file, _ := os.Open("wells_fargo_statement.pdf")
	defer file.Close()

	body := &bytes.Buffer{}
	writer := multipart.NewWriter(body)
	part, _ := writer.CreateFormFile("file", "statement.pdf")
	io.Copy(part, file)
	writer.WriteField("format", "xlsx")
	writer.Close()

	req, _ := http.NewRequest("POST", "http://10.215.4.195:5173/api/v1/convert", body)
	req.Header.Set("Content-Type", writer.FormDataContentType())

	client := &http.Client{}
	resp, _ := client.Do(req)
	defer resp.Body.Close()

	out, _ := os.Create("converted.xlsx")
	defer out.Close()
	io.Copy(out, resp.Body)
	fmt.Println("Conversion complete!")
}`;

  const getCode = () => {
    switch (activeTab) {
      case 'curl': return curlCode;
      case 'python': return pythonCode;
      case 'node': return nodeCode;
      case 'go': return goCode;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12 animate-fade-in text-slate-800 dark:text-slate-200">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 text-xs font-bold border border-teal-200 dark:border-teal-800 animate-bounce-subtle">
          <Code2 className="w-3.5 h-3.5 text-teal-500" />
          <span>Developer API & CLI Reference</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Developer <span className={`bg-gradient-to-r ${currentThemeConfig.gradient} bg-clip-text text-transparent`}>API Documentation</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Programmatically parse, reconcile, and export up to 1,000 pages per file into your accounting pipelines.
        </p>
      </div>

      {/* Code Interactive Sandbox */}
      <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('curl')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'curl' ? 'bg-teal-500 text-white' : 'text-slate-400 hover:text-white bg-slate-900'
              }`}
            >
              cURL (Terminal)
            </button>
            <button
              onClick={() => setActiveTab('python')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'python' ? 'bg-teal-500 text-white' : 'text-slate-400 hover:text-white bg-slate-900'
              }`}
            >
              Python
            </button>
            <button
              onClick={() => setActiveTab('node')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'node' ? 'bg-teal-500 text-white' : 'text-slate-400 hover:text-white bg-slate-900'
              }`}
            >
              Node.js
            </button>
            <button
              onClick={() => setActiveTab('go')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'go' ? 'bg-teal-500 text-white' : 'text-slate-400 hover:text-white bg-slate-900'
              }`}
            >
              Go (Golang)
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard' : 'Copy Code'}</span>
          </button>
        </div>

        <pre className="font-mono text-xs text-teal-300 leading-relaxed overflow-x-auto p-2">
          <code>{getCode()}</code>
        </pre>
      </div>

      {/* Endpoint Specifications Table */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Terminal className="w-4 h-4 text-teal-500" />
          <span>Endpoint: POST /api/v1/convert</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-sans">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                <th className="py-2.5 px-3">Parameter</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Required</th>
                <th className="py-2.5 px-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-slate-600 dark:text-slate-300">
              <tr>
                <td className="py-3 px-3 font-bold text-teal-600 dark:text-teal-400">file</td>
                <td className="py-3 px-3">File / Binary</td>
                <td className="py-3 px-3 font-semibold text-emerald-600">Yes</td>
                <td className="py-3 px-3 font-sans">PDF bank statement document (supports up to 1,000 pages).</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-teal-600 dark:text-teal-400">format</td>
                <td className="py-3 px-3">string</td>
                <td className="py-3 px-3 text-slate-400">No</td>
                <td className="py-3 px-3 font-sans">Target export: <code>xlsx</code>, <code>csv</code>, <code>json</code>, or <code>qbo</code> (Default: <code>xlsx</code>).</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-teal-600 dark:text-teal-400">max_pages</td>
                <td className="py-3 px-3">number</td>
                <td className="py-3 px-3 text-slate-400">No</td>
                <td className="py-3 px-3 font-sans">Maximum pages to parse (Default: <code>1000</code>).</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-teal-600 dark:text-teal-400">split_debit_credit</td>
                <td className="py-3 px-3">boolean</td>
                <td className="py-3 px-3 text-slate-400">No</td>
                <td className="py-3 px-3 font-sans">Whether to separate withdrawals and deposits into distinct columns (Default: <code>true</code>).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
