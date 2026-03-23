import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiCheckCircle, HiInformationCircle, HiXCircle, HiX } from 'react-icons/hi'
import { useTask } from '../context/TaskContext'

const toastStyles = {
  success: { icon: HiCheckCircle,       cls: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30' },
  info:    { icon: HiInformationCircle, cls: 'text-brand-500',   bg: 'bg-brand-50   dark:bg-brand-500/10   border-brand-200   dark:border-brand-500/30'   },
  error:   { icon: HiXCircle,           cls: 'text-red-500',     bg: 'bg-red-50     dark:bg-red-500/10     border-red-200     dark:border-red-500/30'     },
}

export default function ToastContainer() {
  const { state, removeToast } = useTask()

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {state.toasts.map(toast => {
          const style = toastStyles[toast.type] || toastStyles.success
          const Icon = style.icon
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg backdrop-blur-sm ${style.bg} min-w-[220px] max-w-[300px]`}
            >
              <Icon className={`text-lg flex-shrink-0 ${style.cls}`} />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 flex-1">{toast.message}</p>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
              >
                <HiX className="text-sm" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
