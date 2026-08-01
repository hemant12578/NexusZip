import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, X, Copy, Check } from 'lucide-react'

export default function CodeExportModal({ isOpen, onClose, selectedModel = 'gpt-4', targetRatio = 0.35 }) {
  const [activeTab, setActiveTab] = useState('python')
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const snippets = {
    python: `# NexusZip Python SDK Integration
import requests

def compress_and_query(prompt: str, question: str):
    # 1. Strip semantic redundancy via NexusZip API
    resp = requests.post("http://localhost:8888/api/compress", json={
        "text": prompt,
        "level": "medium",
        "model": "${selectedModel}"
    })
    data = resp.json()
    compressed_prompt = data["compressed_text"]
    
    print(f"Original Tokens: {data['original_tokens']} -> Compressed: {data['compressed_tokens']}")
    print(f"Tokens Saved: {data['tokens_saved']} ({data['compression_pct']}% reduction)")
    
    return compressed_prompt

# Usage
prompt = "Your 5,000-word codebase or legal document here..."
compressed = compress_and_query(prompt, "What is the primary SLA uptime commitment?")`,

    js: `// NexusZip JavaScript / Node.js SDK
import fetch from 'node-fetch';

async function compressPrompt(rawText) {
  const response = await fetch('http://localhost:8888/api/compress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: rawText,
      level: 'medium',
      model: '${selectedModel}'
    })
  });
  
  const data = await response.json();
  console.log(\`Saved \${data.tokens_saved} tokens (\${data.compression_pct}% ratio)\`);
  return data.compressed_text;
}`,

    curl: `# cURL API Request
curl -X POST http://localhost:8888/api/compress \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Your long prompt context here...",
    "level": "medium",
    "model": "${selectedModel}"
  }'`,

    langchain: `# NexusZip LangChain Document Pre-processor
from langchain.schema import BaseDocumentTransformer, Document
import requests

class NexusZipCompressor(BaseDocumentTransformer):
    def transform_documents(self, documents, **kwargs):
        compressed_docs = []
        for doc in documents:
            res = requests.post("http://localhost:8888/api/compress", json={
                "text": doc.page_content,
                "level": "medium"
            }).json()
            compressed_docs.append(Document(page_content=res["compressed_text"], metadata=doc.metadata))
        return compressed_docs`
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(snippets[activeTab])
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white border border-gray-100 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">Developer SDK & API Code Generator</h3>
                <p className="text-xs text-gray-500">1-click integration code snippet for your application</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-200/50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Code Tabs */}
          <div className="flex border-b border-gray-100 bg-white px-6 pt-3 gap-2">
            {[
              { id: 'python', label: 'Python SDK' },
              { id: 'js', label: 'Node.js / JS' },
              { id: 'curl', label: 'cURL API' },
              { id: 'langchain', label: 'LangChain' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50/40'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Code Content Box */}
          <div className="p-6 bg-slate-950 relative">
            <button
              onClick={handleCopy}
              className="absolute top-8 right-8 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 transition-colors flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
            <pre className="font-mono text-xs text-blue-300 overflow-x-auto leading-relaxed max-h-[300px] p-2">
              <code>{snippets[activeTab]}</code>
            </pre>
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs">
            <span className="text-gray-500">API Endpoint: <code className="bg-gray-200 px-1.5 py-0.5 rounded text-gray-800 font-mono">POST http://localhost:8888/api/compress</code></span>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
