import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ThreeDModel from '../components/ThreeDModel'
import { 
  Sparkles, 
  DollarSign, 
  Clock, 
  Cpu, 
  Type, 
  RefreshCw, 
  BarChart3, 
  ShieldCheck, 
  TrendingDown, 
  Target, 
  Zap, 
  ArrowRight, 
  ChevronDown,
  Layers,
  Server
} from 'lucide-react'

export default function LandingPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <div className="flex flex-col bg-white">
      {/* Section 1: Hero */}
      <section className="min-h-[92vh] flex items-center relative overflow-hidden bg-white pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50/70 via-white to-white opacity-80 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-12 gap-8 items-center py-16">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold text-blue-800 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Context Compression Engine v2.5</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.08] mb-6">
              Shrink Context.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                Save Compute.
              </span>
            </h1>
            
            <p className="text-lg text-gray-500 mb-8 max-w-xl leading-relaxed font-normal">
              NexusZip is an algorithmic token pre-processor that strips semantic redundancy from prompt windows, condensing prompt size by over 70% while retaining 95%+ of original downstream answer accuracy.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <Link 
                to="/app" 
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5"
              >
                <span>Launch Engine</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a 
                href="#problem" 
                className="inline-flex items-center gap-2 rounded-xl bg-gray-50 border border-gray-200 px-7 py-4 text-sm font-bold text-gray-800 hover:bg-gray-100 transition-all"
              >
                <span>Explore Architecture</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </a>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-gray-100">
              <div>
                <div className="font-black text-gray-900 text-2xl tracking-tight">70%+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mt-0.5">Compression</div>
              </div>
              <div>
                <div className="font-black text-gray-900 text-2xl tracking-tight">95%+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mt-0.5">Accuracy</div>
              </div>
              <div>
                <div className="font-black text-gray-900 text-2xl tracking-tight">4-Layer</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mt-0.5">Pipeline</div>
              </div>
              <div>
                <div className="font-black text-gray-900 text-2xl tracking-tight">7+ LLMs</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mt-0.5">Supported</div>
              </div>
            </div>
          </motion.div>

          {/* 3D Model Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8, delay: 0.2 }} 
            className="lg:col-span-5 h-[480px] sm:h-[550px] w-full relative"
          >
            <ThreeDModel />
          </motion.div>
        </div>
      </section>

      {/* Section 2: The Problem */}
      <section id="problem" className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Industry Pain Point
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-3 tracking-tight">The Context Window Bottleneck</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm">Deploying extensive codebases, customer logs, and legal histories creates heavy memory overhead, high latency, and steep API costs.</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:border-blue-100 transition-all">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600 w-fit mb-6">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Steep API Costs</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Large context windows mean massive token bills. GPT-4 costs $30 per 1M input tokens. Redundant prompt boilerplate burns budget needlessly.</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:border-blue-100 transition-all">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600 w-fit mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">High Latency</h3>
              <p className="text-gray-500 text-sm leading-relaxed">More input tokens = slower time-to-first-token. Every millisecond counts in real-time user-facing AI applications.</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:border-blue-100 transition-all">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600 w-fit mb-6">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Wasted GPU Compute</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Up to 70% of long context windows consist of repetitive syntax, empty boilerplate, and filler that add zero reasoning value.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: The Solution */}
      <section className="py-24 bg-gray-50/60 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Algorithmic Solution
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-3 tracking-tight">4-Layer Algorithmic Compression</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm">Multi-pass NLP pipeline designed to strip semantic noise while protecting critical reasoning nodes.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Type, title: 'Syntactic Cleaning', desc: 'Strips stop-words & filler noise while shielding logic negations, conditionals, and quantifiers.', num: '01' },
              { icon: RefreshCw, title: 'Redundancy Detection', desc: 'Identifies & drops near-duplicate sentences using cosine similarity matrix thresholds (>0.85).', num: '02' },
              { icon: BarChart3, title: 'Semantic TF-IDF', desc: 'Ranks sentences by information density. Algorithmic pruning preserves original document order.', num: '03' },
              { icon: ShieldCheck, title: 'Entity Preservation', desc: 'Verifies named entities, numbers, dates, and proper nouns are retained without loss.', num: '04' }
            ].map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white rounded-2xl p-6 border border-gray-100 relative shadow-sm hover:border-blue-200 transition-colors">
                  <div className="p-3 rounded-xl bg-blue-50 text-blue-600 w-fit mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">Layer {step.num}</div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Evaluation Metrics */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Benchmark Verification
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-3 tracking-tight">Evaluated Across 4 Hackathon Metrics</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm">Empirical runtime evaluation proving zero loss in reasoning retention.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: TrendingDown, title: 'Compression Ratio', val: '70%+', desc: 'Significant reduction in prompt token size before passing to target model.' },
              { icon: DollarSign, title: 'Cost Reduction', val: '70%+', desc: 'Direct savings on API and GPU compute processing per prompt window.' },
              { icon: Target, title: 'Reasoning Retention', val: '95%+', desc: 'High cosine similarity verification between downstream LLM reasoning outputs.' },
              { icon: Zap, title: 'Inference Latency Speedup', val: 'Sub-Second', desc: 'Drastic reduction in time-to-first-token and total model response latency.' }
            ].map((metric, i) => {
              const Icon = metric.icon
              return (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white border border-gray-100 rounded-2xl p-8 flex items-start gap-6 hover:shadow-md transition-shadow">
                  <div className="p-3.5 rounded-xl bg-blue-50 text-blue-600 flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-gray-500 font-semibold text-xs uppercase tracking-wider mb-1">{metric.title}</h4>
                    <div className="text-3xl font-black text-gray-900 mb-1 tracking-tight">{metric.val}</div>
                    <p className="text-xs text-gray-500 leading-relaxed">{metric.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 5: CTA */}
      <section className="py-24 bg-gray-950 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-transparent to-transparent"></div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Ready to Compress Context?</h2>
          <p className="text-gray-400 text-sm mb-8 max-w-md mx-auto">Test real-time prompt context compression with zero demo data.</p>
          <Link to="/app" className="inline-flex justify-center items-center gap-2 rounded-xl bg-blue-600 px-9 py-4 text-sm font-bold text-white hover:bg-blue-500 transition-colors shadow-2xl shadow-blue-600/40 hover:-translate-y-0.5">
            <span>Launch Compression Engine</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
