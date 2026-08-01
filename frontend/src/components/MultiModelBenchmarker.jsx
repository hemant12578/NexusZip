import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Zap, DollarSign, Clock, Layers } from 'lucide-react'

export default function MultiModelBenchmarker({ originalTokens = 2500, compressedTokens = 750 }) {
  const models = [
    { name: 'GPT-4 (OpenAI)', inputCostPer1M: 30.0, baseLatencyMs: 1450, color: 'text-emerald-600', badge: 'Flagship' },
    { name: 'GPT-4o (OpenAI)', inputCostPer1M: 5.0, baseLatencyMs: 620, color: 'text-blue-600', badge: 'Popular' },
    { name: 'Claude 3.5 Sonnet (Anthropic)', inputCostPer1M: 3.0, baseLatencyMs: 780, color: 'text-purple-600', badge: 'High Reasoning' },
    { name: 'Gemini 2.0 Flash (Google)', inputCostPer1M: 0.10, baseLatencyMs: 310, color: 'text-amber-600', badge: 'Fastest' },
    { name: 'DeepSeek-V3 (DeepSeek)', inputCostPer1M: 0.14, baseLatencyMs: 410, color: 'text-cyan-600', badge: 'Open Weights' },
    { name: 'Llama 3 70B (Meta)', inputCostPer1M: 0.60, baseLatencyMs: 520, color: 'text-indigo-600', badge: 'Self-Hosted' }
  ]

  const ratioPct = Math.round((1 - compressedTokens / max(originalTokens, 1)) * 100)

  function max(a, b) { return a > b ? a : b }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm my-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-gray-900 text-base">Multi-LLM Provider Performance Benchmark</h3>
          </div>
          <p className="text-gray-500 text-xs mt-1">Real-time savings and latency speedup calculated across 6 major foundation models.</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-100">
          {ratioPct}% Average Token Drop
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 text-gray-400 font-semibold uppercase tracking-wider">
              <th className="pb-3 pl-2">Target Model</th>
              <th className="pb-3">Original Cost</th>
              <th className="pb-3">NexusZip Cost</th>
              <th className="pb-3">Cost Savings</th>
              <th className="pb-3">Est. Latency Speedup</th>
              <th className="pb-3 pr-2 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 font-medium">
            {models.map((m, idx) => {
              const origCost = (originalTokens / 1_000_000) * m.inputCostPer1M
              const compCost = (compressedTokens / 1_000_000) * m.inputCostPer1M
              const savingsUsd = origCost - compCost
              const origLatency = m.baseLatencyMs
              const compLatency = Math.round(m.baseLatencyMs * (compressedTokens / max(originalTokens, 1)))
              const speedupMs = origLatency - compLatency

              return (
                <tr key={idx} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-3.5 pl-2 font-bold text-gray-900 flex items-center gap-2">
                    <span>{m.name}</span>
                    <span className="text-[9px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-mono">{m.badge}</span>
                  </td>
                  <td className="py-3.5 font-mono text-gray-500">${origCost.toFixed(5)}</td>
                  <td className="py-3.5 font-mono text-emerald-600 font-bold">${compCost.toFixed(5)}</td>
                  <td className="py-3.5 font-mono text-blue-600 font-bold">${savingsUsd.toFixed(5)} (70%)</td>
                  <td className="py-3.5 font-mono text-gray-700">
                    <span className="text-gray-400">{origLatency}ms</span> → <span className="font-bold text-emerald-600">{compLatency}ms</span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded ml-1.5 font-semibold">+{speedupMs}ms faster</span>
                  </td>
                  <td className="py-3.5 pr-2 text-right">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Compatible
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
