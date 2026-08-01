import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path ? "text-blue-600" : "text-gray-600 hover:text-gray-900"

  return (
    <>
      <div className="h-0.5 w-full bg-gradient-to-r from-blue-600 to-purple-600" />
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <span className="text-2xl font-black text-gray-900 tracking-tighter">Nexus<span className="text-blue-600">Zip</span></span>
              </Link>
            </div>
            <div className="flex items-center gap-8">
              <Link to="/" className={`font-medium text-sm transition-colors ${isActive('/')}`}>Home</Link>
              <Link to="/about" className={`font-medium text-sm transition-colors ${isActive('/about')}`}>About</Link>
              <Link to="/app" className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                Launch Engine
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
