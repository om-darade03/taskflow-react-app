import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TaskProvider } from './context/TaskContext'
import Navbar from './components/Navbar'
import ToastContainer from './components/ToastContainer'
import Dashboard from './pages/Dashboard'
import About from './pages/About'

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white dark:bg-slate-950">
      <div className="relative">
        <div className="w-14 h-14 bg-brand-500 rounded-2xl flex items-center justify-center shadow-lg mb-5">
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-white fill-none stroke-white stroke-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-brand-200 dark:bg-brand-800 rounded-full animate-pulse-soft" />
      </div>
      <p className="font-display font-semibold text-slate-700 dark:text-white text-lg mt-4">TaskFlow</p>
      <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">Loading your workspace…</p>
    </div>
  )
}

function AppInner() {
  const [activePage, setActivePage] = useState('dashboard')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.35 }}
          >
            <LoadingScreen />
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
          {/* Subtle background blobs */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-400/10 dark:bg-brand-500/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-400/8 dark:bg-purple-500/5 rounded-full blur-3xl" />
          </div>

          <Navbar activePage={activePage} setActivePage={setActivePage} />

          <main className="relative">
            <AnimatePresence mode="wait">
              {activePage === 'dashboard' ? (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <Dashboard />
                </motion.div>
              ) : (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <About />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <ToastContainer />
        </div>
      )}
    </>
  )
}

export default function App() {
  return (
    <TaskProvider>
      <AppInner />
    </TaskProvider>
  )
}
