import React from 'react'
import { motion } from 'framer-motion'
import { HiSearch, HiX } from 'react-icons/hi'
import { useTask } from '../context/TaskContext'

const filters = [
  { id: 'all',       label: 'All' },
  { id: 'pending',   label: 'Pending' },
  { id: 'completed', label: 'Completed' },
]

export default function FilterBar() {
  const { state, setFilter, setSearch } = useTask()

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-5">
      {/* Search */}
      <div className="relative flex-1">
        <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none" />
        <input
          type="text"
          value={state.search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="input-base pl-10 pr-10 h-10 text-sm"
        />
        {state.search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            <HiX />
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex gap-1.5 bg-slate-100/80 dark:bg-white/5 rounded-xl p-1 border border-slate-200/50 dark:border-white/5">
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              state.filter === f.id
                ? 'text-brand-600 dark:text-white'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            {state.filter === f.id && (
              <motion.div
                layoutId="filter-pill"
                className="absolute inset-0 bg-white dark:bg-brand-500 rounded-lg shadow-sm"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{f.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
