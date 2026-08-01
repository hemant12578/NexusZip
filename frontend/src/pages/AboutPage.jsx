import React from 'react'
import { motion } from 'framer-motion'
import { Type, BarChart3, BrainCircuit, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react'

export default function AboutPage() {
  const cards = [
    {
      title: "Layer 1: Syntactic Cleaning",
      icon: Type,
      desc: "Strips stop-words, filler characters, and whitespace noise using NLTK tokenization while preserving reasoning-critical negations, conditionals, and quantifiers."
    },
    {
      title: "Layer 2: Semantic TF-IDF Scoring",
      icon: BarChart3,
      desc: "Ranks every sentence by information density using Scikit-learn TF-IDF vectorization. Low-value sentences are pruned algorithmically while preserving order."
    },
    {
      title: "Layer 3: Multi-Modal Evaluation",
      icon: BrainCircuit,
      desc: "Validates compression integrity by comparing LLM answers from original vs. compressed context using cosine similarity and Gemini 2.0 Flash."
    }
  ]

  const techs = ["FastAPI", "Scikit-learn", "NLTK", "Gemini 2.0 Flash", "React 18", "Three.js", "Tailwind CSS", "Framer Motion"]

  const winningPoints = [
    "Preserves reasoning-critical words (not, no, never, but, however, because, if, then, should, must)",
    "4-layer multi-pass pipeline vs single-pass naive prompt truncation",
    "Multi-model cost analysis across 7 LLM providers (GPT-4, Claude 3, Gemini)",
    "Real-time latency benchmarking with live Gemini API calls",
    "Entity preservation layer ensures zero data loss on named entities, dates, and numbers"
  ]

  return (
    <div className="min-h-screen bg-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 mb-4 inline-block">
            Architecture Specification
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">How NexusZip Works</h1>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            An algorithmic token pre-processor that strips semantic redundancy from prompt windows before LLM submission.
          </p>
        </motion.div>

        {/* 3 Core Architecture Layers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {cards.map((card, idx) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-md hover:border-blue-100 transition-all"
              >
                <div className="p-3.5 rounded-xl bg-blue-50 text-blue-600 w-fit mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{card.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Why NexusZip Wins */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50/70 border border-gray-100 rounded-2xl p-8 mb-16"
        >
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">Why NexusZip Outperforms Naive Compression</h3>
          </div>
          <div className="space-y-3.5">
            {winningPoints.map((point, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Technology Stack</h3>
          <div className="flex flex-wrap justify-center gap-2.5">
            {techs.map(tech => (
              <span key={tech} className="px-4 py-2 bg-white text-gray-800 font-medium text-xs rounded-xl border border-gray-200 shadow-sm">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
        
      </div>
    </div>
  )
}
