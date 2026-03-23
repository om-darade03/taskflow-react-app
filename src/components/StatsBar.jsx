import React from 'react'
import { motion } from 'framer-motion'
import { HiCheckCircle, HiClock, HiCollection, HiExclamation } from 'react-icons/hi'
import { useTask } from '../context/TaskContext'

const statCards = [
  { key: 'total',     label: 'Total Tasks',  icon: HiCollection, color: 'brand' },
  { key: 'completed', label: 'Completed',    icon: HiCheckCircle, color: 'emerald' },
  { key: 'pending',   label: 'Pending',      icon: HiClock,       color: 'amber' },
  { key: 'high',      label: 'High Priority',icon: HiExclamation, color: 'red' },
]

const colorMap = {
  brand:   'bg-brand-50   dark:bg-brand-500/10   text-brand-600   dark:text-brand-400',
  emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  amber:   'bg-amber-50   dark:bg-amber-500/10   text-amber-600   dark:text-amber-400',
  red:     'bg-red-50     dark:bg-red-500/10     text-red-600     dark:text-red-400',
}

export default function StatsBar() {
  const { stats } = useTask()

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {statCards.map((card, i) => {
        const Icon = card.icon
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="glass-card rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-shadow"
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${colorMap[card.color]}`}>
              <Icon className="text-base" />
            </div>
            <div className="font-display font-bold text-2xl text-slate-800 dark:text-white leading-none mb-1">
              {stats[card.key]}
            </div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.label}</div>
          </motion.div>
        )
      })}
    </div>
  )
}
