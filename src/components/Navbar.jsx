import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HiSun, HiMoon, HiMenuAlt3, HiX } from 'react-icons/hi'
import { BsCheckCircleFill } from 'react-icons/bs'
import { useTask } from '../context/TaskContext'

export default function Navbar({ activePage, setActivePage }) {
  const { state, toggleTheme } = useTask()
  const [mobileOpen, setMobileOpen] = useState(false)
  const isDark = state.theme === 'dark'

  const navLinks = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'about', label: 'About' },
  ]

  return (
    <header className="sticky top-0 z-50">
      <div className="glass-card bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-white/5 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => setActivePage('dashboard')}
          >
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-sm">
              <BsCheckCircleFill className="text-white text-sm" />
            </div>
            <span className="font-display font-700 text-xl text-slate-900 dark:text-white tracking-tight">
              Task<span className="text-brand-500">Flow</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => setActivePage(link.id)}
                className={`px-4 py-2 rounded-lg font-body font-medium text-sm transition-all duration-200 ${
                  activePage === link.id
                    ? 'bg-brand-50 dark:bg-brand-500/15 text-brand-600 dark:text-brand-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
              title="Toggle theme"
            >
              {isDark ? <HiSun className="text-lg" /> : <HiMoon className="text-lg" />}
            </motion.button>

            {/* Mobile menu button */}
            <button
              className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <HiX className="text-lg" /> : <HiMenuAlt3 className="text-lg" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-200/60 dark:border-white/5 px-4 py-3 flex flex-col gap-1"
          >
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => { setActivePage(link.id); setMobileOpen(false) }}
                className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                  activePage === link.id
                    ? 'bg-brand-50 dark:bg-brand-500/15 text-brand-600 dark:text-brand-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  )
}
