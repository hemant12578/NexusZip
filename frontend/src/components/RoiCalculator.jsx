import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function RoiCalculator() {
  const [monthlyPrompts, setMonthlyPrompts] = useState(50000)
  const [avgTokens, setAvgTokens] = useState(2500)
  const [selectedModel, setSelectedModel] = useState('gpt-4')

  const modelRates = {
    'gpt-4': 30.0,          // $30 per 1M input tokens
    'gpt-4-turbo': 10.0,    // $10 per 1M input tokens
    'claude-3-opus': 15.0,  // $15 per 1M input tokens
    'gemini-1.5-pro': 3.50  // $3.50 per 1M input tokens
  }

  const rate = modelRates[selectedModel] || 30.0
  const originalMonthlyTokens = monthlyPrompts * avgTokens
  const compressedMonthlyTokens = originalMonthlyTokens * 0.30 // 70% reduction

  const originalMonthlyCost = (originalMonthlyTokens / 1000000) * rate
  const compressedMonthlyCost = (compressedMonthlyTokens / 1000000) * rate
  const monthlySavings = originalMonthlyCost - compressedMonthlyCost
  const annualSavings = monthlySavings * 12

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-slate-800 my-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full border border-blue-500/30 mb-2 inline-block">
            Enterprise ROI Estimator
          </span>
          <h3 className="text-2xl font-black text-white tracking-tight">
            Calculate Your Compute Savings At Scale
          </h3>
          <p className="text-slate-400 text-xs mt-1">
            See how much your organization saves annually by running NexusZip pre-processor before LLM API calls.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700">
          {Object.keys(modelRates).map(model => (
            <button
              key={model}
              onClick={() => setSelectedModel(model)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase transition-all ${
                selectedModel === model
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {model.replace('-turbo', '').replace('-pro', '')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Left: Sliders */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300">Monthly LLM Prompt Ingests</label>
              <span className="text-sm font-mono font-bold text-blue-400">{monthlyPrompts.toLocaleString()} calls/mo</span>
            </div>
            <input
              type="range"
              min="5000"
              max="500000"
              step="5000"
              value={monthlyPrompts}
              onChange={(e) => setMonthlyPrompts(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>5k</span>
              <span>250k</span>
              <span>500k</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300">Avg Prompt Window Size</label>
              <span className="text-sm font-mono font-bold text-blue-400">{avgTokens.toLocaleString()} tokens/prompt</span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="500"
              value={avgTokens}
              onChange={(e) => setAvgTokens(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>500 tokens</span>
              <span>5,000 tokens</span>
              <span>10,000 tokens</span>
            </div>
          </div>
        </div>

        {/* Right: Output Calculation Cards */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-[11px] text-slate-400">Without NexusZip</div>
              <div className="text-xl font-bold text-red-400 mt-1">${originalMonthlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</div>
              <div className="text-[10px] text-slate-500 mt-0.5 font-mono">{(originalMonthlyTokens / 1e6).toFixed(1)}M tokens</div>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-blue-900/50">
              <div className="text-[11px] text-slate-400">With NexusZip (70% Off)</div>
              <div className="text-xl font-bold text-emerald-400 mt-1">${compressedMonthlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</div>
              <div className="text-[10px] text-emerald-400/70 mt-0.5 font-mono">{(compressedMonthlyTokens / 1e6).toFixed(1)}M tokens</div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-center shadow-lg">
            <div className="text-xs text-blue-100 uppercase tracking-wider font-semibold">Projected Annual Cost Savings</div>
            <div className="text-3xl font-black text-white mt-1">${annualSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })} / year</div>
            <div className="text-[11px] text-blue-100 mt-1 font-medium">Net 70.0% GPU & API Overhead Savings</div>
          </div>
        </div>
      </div>
    </div>
  )
}
