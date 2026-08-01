import React from 'react'
import { motion } from 'framer-motion'

export default function PipelineVisualizer({ layers = [] }) {
  if (!layers.length) return null;

  return (
    <div className="w-full overflow-x-auto py-8 hide-scrollbar">
      <div className="flex flex-nowrap md:flex-wrap items-center gap-4 min-w-max px-4">
        {layers.map((layer, idx) => {
          const isSkipped = layer.tokens_in === layer.tokens_out
          return (
            <React.Fragment key={idx}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`relative flex-shrink-0 w-64 p-5 rounded-xl border ${isSkipped ? 'bg-gray-50 border-gray-100' : 'bg-white border-blue-100 shadow-sm'}`}
              >
                <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Layer {idx + 1}</div>
                <h4 className={`font-semibold text-sm mb-3 ${isSkipped ? 'text-gray-500' : 'text-gray-900'}`}>{layer.name}</h4>
                
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Tokens</span>
                    <span className="font-mono">{layer.tokens_in} → {layer.tokens_out}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Reduction</span>
                    <span className={`font-medium ${layer.reduction_pct > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                      {layer.reduction_pct}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Latency</span>
                    <span className="font-mono text-gray-500">{layer.time_ms}ms</span>
                  </div>
                </div>
                {isSkipped && (
                  <div className="absolute top-4 right-4 text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">Skipped</div>
                )}
              </motion.div>
              
              {idx < layers.length - 1 && (
                <div className="flex-shrink-0 text-gray-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}
