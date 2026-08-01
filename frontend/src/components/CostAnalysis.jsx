import React from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

export default function CostAnalysis({ costData }) {
  if (!costData || !costData.models) return null;
  
  const chartData = costData.models.map(m => ({
    name: m.model,
    savings: m.savings_usd
  }))

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900">Cost Savings</h3>
        <p className="text-gray-500 text-sm">Estimated savings per 1000 prompts across models</p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 0, left: 40, bottom: 0 }}>
            <XAxis type="number" tickFormatter={(val) => `$${val}`} axisLine={false} tickLine={false} />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
            <Tooltip 
              formatter={(value) => [`$${value.toFixed(4)}`, 'Savings']}
              cursor={{ fill: '#f3f4f6' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="savings" radius={[0, 4, 4, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.name === costData.primary_model ? '#2563eb' : '#93c5fd'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 flex items-center justify-between bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
        <div>
          <div className="text-sm text-gray-500">Primary Model ({costData.primary_model})</div>
          <div className="text-xs text-gray-400 mt-1">
            ${costData.original_cost_usd} → ${costData.compressed_cost_usd}
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-blue-600">${costData.primary_savings_usd} Saved</div>
          <div className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full inline-block mt-1">
            {costData.primary_savings_pct}% Reduction
          </div>
        </div>
      </div>
    </motion.div>
  )
}
