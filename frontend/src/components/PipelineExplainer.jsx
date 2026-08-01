import React from 'react'
import { motion } from 'framer-motion'
import { 
  Type, 
  RefreshCw, 
  BarChart3, 
  ShieldCheck, 
  BrainCircuit, 
  CheckCircle2, 
  ArrowRight,
  Layers,
  Cpu,
  Database
} from 'lucide-react'

export default function PipelineExplainer() {
  const steps = [
    {
      step: '01',
      title: 'Syntactic Parsing & Noise Stripping',
      icon: Type,
      subtitle: 'Layer 1 — Token & Phrase Cleansing',
      details: [
        'Tokenizes input string using NLTK word_tokenize and regex pattern matchers.',
        'Strips standard English stop-words (the, a, is, at, of, which, on).',
        'Shields reasoning-critical negations & quantifiers (not, no, never, but, however, because, if, then, should, must).',
        'Eliminates consecutive token repetition loops (e.g., line line line -> line) and decorative log banners.'
      ],
      pctImpact: '25% - 40% Token Reduction'
    },
    {
      step: '02',
      title: 'TF-IDF Cosine Redundancy Deduplication',
      icon: RefreshCw,
      subtitle: 'Layer 2 — Clause & Sentence Matrix Analysis',
      details: [
        'Segmenter breaks prose into sentences, code into statements, and long lines into semantic clause units.',
        'Computes a pairwise TF-IDF Cosine Similarity Matrix across all units.',
        'Identifies near-duplicate phrases with cosine similarity > 0.80.',
        'Prunes duplicate occurrences while maintaining the first canonical statement.'
      ],
      pctImpact: '15% - 30% Token Reduction'
    },
    {
      step: '03',
      title: 'Semantic Information Density Ranking',
      icon: BarChart3,
      subtitle: 'Layer 3 — Salience Pruning & Target Level Tuning',
      details: [
        'Calculates mean TF-IDF salience score for every remaining unit.',
        'Ranks units from highest information density to lowest density.',
        'Prunes lowest-salience units to match the chosen target preset ratio (Light 55%, Medium 35%, Aggressive 20%, Extreme 10%).',
        'Re-orders remaining units to match original document sequence.'
      ],
      pctImpact: '30% - 50% Token Reduction'
    },
    {
      step: '04',
      title: 'Entity & Logic Preservation Verification',
      icon: ShieldCheck,
      subtitle: 'Layer 4 — Verification Enforcer',
      details: [
        'Scans pruned context to verify named entities, proper nouns, and technical variables are present.',
        'Validates numbers, dates, monetary values, and percentage statistics.',
        'Ensures zero hallucination risk or loss of key factual parameters before API response generation.'
      ],
      pctImpact: '100% Factual Protection'
    }
  ]

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm my-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-gray-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 mb-2 inline-block">
            System Architecture & Pipeline Mechanics
          </span>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">
            How NexusZip 4-Layer Compression Works
          </h2>
          <p className="text-xs text-gray-500 mt-1 max-w-xl">
            Detailed breakdown of our multi-pass NLP algorithms engineered to preserve 95%+ downstream LLM reasoning retention.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200">
          <Cpu className="w-4 h-4 text-blue-600" />
          <span className="text-xs font-mono font-bold text-gray-700">4-Pass Pipeline Protocol</span>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {steps.map((s, idx) => {
          const Icon = s.icon
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gray-50/60 border border-gray-100 rounded-xl p-6 hover:bg-blue-50/30 hover:border-blue-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-xl bg-blue-600 text-white shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-gray-200 font-mono">
                    {s.step}
                  </span>
                </div>

                <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                  {s.subtitle}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-3">
                  {s.title}
                </h3>

                <ul className="space-y-2 mb-6 text-xs text-gray-600">
                  {s.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between text-xs font-semibold text-blue-700">
                <span>Impact: {s.pctImpact}</span>
                <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
