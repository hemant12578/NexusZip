import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-bold text-xl text-gray-900 tracking-tight">NexusZip</span>
            <span className="text-gray-500 mt-1">Ultra-Low Resource LLM Context Compression Engine</span>
          </div>
          <div className="flex gap-6 text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-blue-600 transition-colors">About</Link>
            <Link to="/app" className="hover:text-blue-600 transition-colors">Engine</Link>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
              Built for National Hackathon 2026
            </span>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-gray-400">
          Powered by TF-IDF + Gemini AI
        </div>
      </div>
    </footer>
  )
}
