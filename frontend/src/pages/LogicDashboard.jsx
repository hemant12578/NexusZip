import React, { useState } from 'react'
import { motion } from 'framer-motion'
import MetricsCard from '../components/MetricsCard'
import PipelineVisualizer from '../components/PipelineVisualizer'
import CostAnalysis from '../components/CostAnalysis'
import SamplePresets from '../components/SamplePresets'
import TokenDiffViewer from '../components/TokenDiffViewer'
import ParticleCompressionCanvas from '../components/ParticleCompressionCanvas'
import CodeExportModal from '../components/CodeExportModal'
import RoiCalculator from '../components/RoiCalculator'
import DynamicCompressionSlider from '../components/DynamicCompressionSlider'
import MultiModelBenchmarker from '../components/MultiModelBenchmarker'
import Dashboard3DConstellation from '../components/Dashboard3DConstellation'
import PipelineExplainer from '../components/PipelineExplainer'
import QualityIndexMeter from '../components/QualityIndexMeter'
import { API_ENDPOINTS } from '../apiConfig'
import { 
  Scissors, 
  TrendingDown, 
  DollarSign, 
  Clock, 
  Terminal, 
  Download, 
  BrainCircuit, 
  Tag,
  Cpu
} from 'lucide-react'

export default function LogicDashboard() {
  const [rawText, setRawText] = useState('')
  const [compressedText, setCompressedText] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('medium')
  const [selectedModel, setSelectedModel] = useState('gpt-4')
  const [isCompressing, setIsCompressing] = useState(false)
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [compressionResult, setCompressionResult] = useState(null)
  const [evalResult, setEvalResult] = useState(null)
  const [evalQuery, setEvalQuery] = useState('')
  const [error, setError] = useState(null)
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false)

  const handleSelectPreset = (presetText) => {
    setRawText(presetText)
    setCompressedText('')
    setCompressionResult(null)
    setEvalResult(null)
  }

  const handleCompress = async () => {
    if (!rawText.trim()) return
    setIsCompressing(true)
    setError(null)
    setEvalResult(null)

    try {
      const response = await fetch(API_ENDPOINTS.COMPRESS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: rawText, level: selectedLevel, model: selectedModel })
      })

      if (!response.ok) {
        const err = await response.json().catch(() => ({}))
        throw new Error(err.detail || 'Compression failed')
      }

      const data = await response.json()
      setCompressedText(data.compressed_text)

      // Compute top keywords from compressed text
      const words = data.compressed_text
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/)
        .filter(w => w.length > 3)

      const freqMap = {}
      words.forEach(w => { freqMap[w] = (freqMap[w] || 0) + 1 })
      const topKeywords = Object.entries(freqMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([word, count]) => ({ word, count }))

      setCompressionResult({
        tokens_original: data.original_tokens,
        tokens_compressed: data.compressed_tokens,
        tokens_saved: data.tokens_saved,
        compression_pct: data.compression_pct,
        compression_ratio: data.compression_ratio,
        top_keywords: topKeywords,
        pipeline_layers: (data.pipeline_layers || []).map(l => ({
          name: l.layer,
          tokens_in: l.input_tokens,
          tokens_out: l.output_tokens,
          reduction_pct: l.reduction_pct,
          time_ms: l.time_ms
        })),
        cost_analysis: {
          primary_model: data.cost_analysis?.model || selectedModel,
          original_cost_usd: data.cost_analysis?.original?.estimated_cost_usd || 0,
          compressed_cost_usd: data.cost_analysis?.compressed?.estimated_cost_usd || 0,
          primary_savings_usd: data.cost_analysis?.savings_usd || 0,
          primary_savings_pct: data.cost_analysis?.savings_pct || 0,
          models: (data.cost_analysis?.multi_model || []).map(m => ({
            model: m.model,
            savings_usd: m.savings_usd
          }))
        },
        total_time_ms: data.total_time_ms
      })
    } catch (err) {
      setError(err.message || 'An error occurred during compression.')
    } finally {
      setIsCompressing(false)
    }
  }

  const handleEvaluate = async () => {
    if (!evalQuery.trim() || !compressedText.trim()) return
    setIsEvaluating(true)
    setError(null)

    try {
      const response = await fetch(API_ENDPOINTS.EVALUATE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          original_text: rawText,
          compressed_text: compressedText,
          query: evalQuery
        })
      })

      if (!response.ok) {
        const err = await response.json().catch(() => ({}))
        throw new Error(err.detail || 'Evaluation failed')
      }

      const data = await response.json()
      setEvalResult({
        answer_original: data.original_answer,
        answer_compressed: data.compressed_answer,
        similarity_pct: data.metrics?.reasoning_retention?.value
          ? Math.round(data.metrics.reasoning_retention.value * 100)
          : Math.round((data.similarity_score || 0) * 100),
        latency_original_ms: data.metrics?.latency_speedup?.original_latency_ms || data.latency_original_ms || 0,
        latency_compressed_ms: data.metrics?.latency_speedup?.compressed_latency_ms || data.latency_compressed_ms || 0,
        speedup_ms: data.metrics?.latency_speedup?.value || data.latency_speedup_ms || 0
      })
    } catch (err) {
      setError(err.message || 'An error occurred during evaluation.')
    } finally {
      setIsEvaluating(false)
    }
  }

  const handleDownloadCompressed = () => {
    if (!compressedText) return
    const blob = new Blob([compressedText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'nexuszip_compressed_context.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 border border-red-200 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            Compression Engine Dashboard
            <span className="relative flex h-3 w-3">
              {(isCompressing || isEvaluating) && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>}
              <span className={`relative inline-flex rounded-full h-3 w-3 ${isCompressing || isEvaluating ? 'bg-blue-500' : 'bg-emerald-500'}`}></span>
            </span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">Pre-process prompt context window to strip 70%+ semantic redundancy before LLM submission.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsCodeModalOpen(true)}
            className="px-3.5 py-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Terminal className="w-3.5 h-3.5 text-blue-600" />
            <span>API / SDK Code</span>
          </button>

          <div className="flex items-center gap-3 bg-gray-50 p-1.5 rounded-xl border border-gray-200">
            <div className="flex gap-1">
              {['light', 'medium', 'aggressive', 'extreme'].map(level => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                    selectedLevel === level ? 'bg-white shadow-sm border border-gray-200 text-blue-600 font-bold' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
            <div className="w-px h-6 bg-gray-200"></div>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-transparent text-xs font-semibold text-gray-700 outline-none pr-2 cursor-pointer"
            >
              <option value="gpt-4">GPT-4</option>
              <option value="gpt-4-turbo">GPT-4 Turbo</option>
              <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
              <option value="claude-3-opus">Claude 3 Opus</option>
              <option value="claude-3-sonnet">Claude 3 Sonnet</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
              <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
            </select>
          </div>
        </div>
      </div>

      {/* 1. Quick-Load Presets */}
      <SamplePresets onSelectPreset={handleSelectPreset} />

      {/* 2. Interactive Dynamic Ratio Tuner Slider */}
      {rawText && <DynamicCompressionSlider rawText={rawText} />}

      {/* Dual Textareas */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <div className="flex justify-between items-end mb-2">
            <label className="font-semibold text-gray-700 text-sm">Raw Context Window (Prompt Input)</label>
            <div className="text-xs text-gray-500 font-mono">
              {rawText.length} chars | {rawText.split(/\s+/).filter(Boolean).length} words
            </div>
          </div>
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Paste large document, codebase, or context here or click a preset sample above..."
            className="w-full h-64 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 p-4 text-sm font-mono resize-y outline-none transition-all shadow-sm"
          />
        </div>
        <div>
          <div className="flex justify-between items-end mb-2">
            <label className="font-semibold text-gray-700 text-sm flex items-center gap-2">
              <span>Compressed Context Output</span>
              {compressionResult && (
                <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-200">
                  {compressionResult.compression_pct}% Compressed
                </span>
              )}
            </label>
            <div className="flex items-center gap-3">
              {compressedText && (
                <button
                  onClick={handleDownloadCompressed}
                  className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .txt</span>
                </button>
              )}
              <div className="text-xs text-gray-500 font-mono">
                {compressedText.length} chars | {compressedText.split(/\s+/).filter(Boolean).length} words
              </div>
            </div>
          </div>
          <textarea
            value={compressedText}
            readOnly
            placeholder="Compressed output will appear here after running compression..."
            className="w-full h-64 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm font-mono resize-y outline-none transition-all"
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-center mb-12">
        <button
          onClick={handleCompress}
          disabled={!rawText.trim() || isCompressing}
          className="bg-blue-600 text-white px-10 py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 disabled:opacity-50 flex items-center gap-2 text-base hover:-translate-y-0.5"
        >
          {isCompressing && (
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          )}
          {isCompressing ? 'Executing 4-Layer Compression...' : 'Compress Prompt Context'}
        </button>
      </div>

      {/* Results & Interactive Innovations Section */}
      {compressionResult && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12 border-t border-gray-100 pt-12">

          {/* 4 Primary Hackathon Evaluation Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricsCard
              icon={Scissors}
              title="Tokens Saved"
              isNumeric={true}
              numericValue={compressionResult.tokens_saved}
              value="0"
              subtitle={`${compressionResult.tokens_original} → ${compressionResult.tokens_compressed} tokens`}
            />
            <MetricsCard
              icon={TrendingDown}
              title="Compression Ratio"
              isNumeric={true}
              numericValue={compressionResult.compression_pct}
              value="0%"
              subtitle="Prompt size reduction"
            />
            <MetricsCard
              icon={DollarSign}
              title="Cost Saved"
              value={`$${compressionResult.cost_analysis.primary_savings_usd.toFixed(4)}`}
              subtitle={`${compressionResult.cost_analysis.primary_savings_pct}% reduction on ${compressionResult.cost_analysis.primary_model}`}
            />
            <MetricsCard
              icon={Clock}
              title="Pipeline Latency"
              isNumeric={true}
              numericValue={Math.round(compressionResult.total_time_ms)}
              value="0ms"
              subtitle="4-layer processing time"
            />
          </div>

          {/* Compressed Context Quality Index & Working Metrics Meter */}
          <QualityIndexMeter compressionResult={compressionResult} />

          {/* Multi-LLM Provider Performance Benchmark Table */}
          <MultiModelBenchmarker 
            originalTokens={compressionResult.tokens_original}
            compressedTokens={compressionResult.tokens_compressed}
          />

          {/* Top Preserved Keywords Matrix */}
          {compressionResult.top_keywords && compressionResult.top_keywords.length > 0 && (
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-4 h-4 text-blue-600" />
                <h3 className="font-bold text-gray-900 text-sm">Top Preserved Semantic Key Terms</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {compressionResult.top_keywords.map((kw, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/70 border border-blue-100 text-blue-900 rounded-lg text-xs font-semibold">
                    <span>{kw.word}</span>
                    <span className="bg-blue-200/60 text-blue-800 text-[10px] px-1.5 py-0.2 rounded font-mono font-bold">{kw.count}x</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Context Pruning Heatmap & Token Diff */}
          <TokenDiffViewer
            rawText={rawText}
            compressedText={compressedText}
            pipelineLayers={compressionResult.pipeline_layers}
          />

          {/* 3D Vector Constellation + Pipeline Breakdown */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-2">4-Layer Pipeline Execution Breakdown</h3>
              <PipelineVisualizer layers={compressionResult.pipeline_layers} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-blue-600" />
                3D Vector Cluster Space
              </h3>
              <Dashboard3DConstellation
                originalTokens={compressionResult.tokens_original}
                compressedTokens={compressionResult.tokens_compressed}
              />
            </div>
          </div>

          {/* System Architecture & Pipeline Explanation Section */}
          <PipelineExplainer />

          {/* Multi-Model Cost Analysis Chart */}
          <div>
            <CostAnalysis costData={compressionResult.cost_analysis} />
          </div>

          {/* Enterprise Scaled ROI Calculator */}
          <RoiCalculator />

          {/* Reasoning Retention & Accuracy Evaluation */}
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <BrainCircuit className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900">Evaluate Reasoning Retention</h3>
            </div>
            <p className="text-xs text-gray-500 mb-6">Pass your query to Gemini 2.0 Flash twice — once with raw context and once with compressed context — to verify zero loss in downstream reasoning accuracy.</p>

            <div className="flex gap-4 mb-6">
              <input
                type="text"
                value={evalQuery}
                onChange={(e) => setEvalQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleEvaluate()}
                placeholder="Ask a question about the context to test retention (e.g. What is the SLA uptime guarantee?)"
                className="flex-1 rounded-xl border border-gray-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
              />
              <button
                onClick={handleEvaluate}
                disabled={isEvaluating || !evalQuery.trim()}
                className="bg-gray-900 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-gray-800 disabled:opacity-50 flex items-center gap-2"
              >
                {isEvaluating && (
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {isEvaluating ? 'Running Gemini...' : 'Evaluate Accuracy'}
              </button>
            </div>

            {evalResult && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Answer from Original Context</div>
                    <p className="text-sm text-gray-800 whitespace-pre-wrap">{evalResult.answer_original}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Answer from Compressed Context</div>
                    <p className="text-sm text-gray-800 whitespace-pre-wrap">{evalResult.answer_compressed}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
                  <div className={`px-4 py-2 rounded-lg border shadow-sm ${
                    evalResult.similarity_pct >= 95 ? 'bg-emerald-50 border-emerald-200' :
                    evalResult.similarity_pct >= 80 ? 'bg-amber-50 border-amber-200' :
                    'bg-red-50 border-red-200'
                  }`}>
                    <div className="text-xs text-gray-500">Reasoning Retention</div>
                    <div className={`text-lg font-bold ${
                      evalResult.similarity_pct >= 95 ? 'text-emerald-600' :
                      evalResult.similarity_pct >= 80 ? 'text-amber-600' : 'text-red-600'
                    }`}>{evalResult.similarity_pct}%</div>
                  </div>
                  <div className="px-4 py-2 bg-white rounded-lg border border-gray-100 shadow-sm">
                    <div className="text-xs text-gray-500">Original Latency</div>
                    <div className="text-lg font-medium text-gray-700">{evalResult.latency_original_ms}ms</div>
                  </div>
                  <div className="px-4 py-2 bg-white rounded-lg border border-gray-100 shadow-sm">
                    <div className="text-xs text-gray-500">Compressed Latency</div>
                    <div className="text-lg font-medium text-gray-700">{evalResult.latency_compressed_ms}ms</div>
                  </div>
                  <div className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow-sm">
                    <div className="text-xs text-emerald-100">Latency Speedup</div>
                    <div className="text-lg font-bold">{Math.round(evalResult.speedup_ms)}ms faster</div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

        </motion.div>
      )}

      {/* Code Export Modal */}
      <CodeExportModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
        selectedModel={selectedModel}
        targetRatio={selectedLevel === 'light' ? 0.55 : selectedLevel === 'medium' ? 0.35 : 0.20}
      />
    </div>
  )
}
