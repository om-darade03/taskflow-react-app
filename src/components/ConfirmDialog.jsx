import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiExclamation } from 'react-icons/hi'

export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={(e) => { if (e.target === e.currentTarget) onCancel() }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200/60 dark:border-white/10 p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-red-50 dark:bg-red-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <HiExclamation className="text-red-500 text-xl" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-slate-800 dark:text-white">Delete Task?</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{message}</p>
            </div>
          </div>
          <div className="flex gap-2 mt-5">
            <button
              onClick={onCancel}
              className="btn-ghost flex-1 text-sm"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-xl px-4 py-2.5 transition-all active:scale-95"
            >
              Delete
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
