import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sliders, Zap, Check } from 'lucide-react'

export default function DynamicCompressionSlider({ rawText, onApplyRatio }) {
  const [ratio, setRatio] = useState(35) // 35% target size = 65% reduction

  if (!rawText || !rawText.trim()) return null

  const wordCount = rawText.split(/\s+/).filter(Boolean).length
  const estimatedOutputWords = Math.round(wordCount * (ratio / 100))
  const wordsSaved = wordCount - estimatedOutputWords
  const savingsPct = 100 - ratio

  return (
    <div className="bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-white border border-blue-100 rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-600 text-white">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">Dynamic Compression Ratio Tuner</h3>
            <p className="text-gray-500 text-xs">Drag the slider to preview real-time target window size & token savings.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-700 bg-white px-3 py-1 rounded-lg border border-blue-200 shadow-sm">
            Target Size: {ratio}% ({savingsPct}% Pruned)
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <input
          type="range"
          min="10"
          max="80"
          step="5"
          value={ratio}
          onChange={(e) => setRatio(Number(e.target.value))}
          className="w-full h-2.5 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />

        <div className="grid grid-cols-3 gap-3 text-center text-xs">
          <div className="bg-white p-2.5 rounded-xl border border-blue-100 shadow-xs">
            <div className="text-gray-400 text-[10px] uppercase font-bold">Input Words</div>
            <div className="font-mono font-bold text-gray-900 text-sm mt-0.5">{wordCount}</div>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-blue-100 shadow-xs">
            <div className="text-gray-400 text-[10px] uppercase font-bold">Target Words</div>
            <div className="font-mono font-bold text-blue-600 text-sm mt-0.5">{estimatedOutputWords}</div>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-emerald-100 shadow-xs">
            <div className="text-emerald-700 text-[10px] uppercase font-bold">Words Pruned</div>
            <div className="font-mono font-bold text-emerald-600 text-sm mt-0.5">-{wordsSaved} ({savingsPct}%)</div>
          </div>
        </div>
      </div>
    </div>
  )
}
