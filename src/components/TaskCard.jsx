import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HiPencil, HiTrash, HiCalendar, HiFlag } from 'react-icons/hi'
import { BsCircle, BsCheckCircleFill } from 'react-icons/bs'
import { useTask } from '../context/TaskContext'
import ConfirmDialog from './ConfirmDialog'

const priorityMap = {
  low:    { label: 'Low',    cls: 'priority-low',    dot: 'bg-emerald-400' },
  medium: { label: 'Medium', cls: 'priority-medium', dot: 'bg-amber-400'   },
  high:   { label: 'High',   cls: 'priority-high',   dot: 'bg-red-500'     },
}

function formatDate(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0,0,0,0)
  const diff = (d - today) / 86400000
  if (diff < 0) return { label: 'Overdue', overdue: true }
  if (diff === 0) return { label: 'Today', today: true }
  if (diff === 1) return { label: 'Tomorrow', soon: true }
  return { label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), normal: true }
}

export default function TaskCard({ task, onEdit, dragHandleProps }) {
  const { toggleTask, deleteTask } = useTask()
  const [confirm, setConfirm] = useState(false)
  const p = priorityMap[task.priority] || priorityMap.medium
  const date = formatDate(task.dueDate)

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        whileHover={{ y: -1 }}
        transition={{ duration: 0.2 }}
        className={`glass-card rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-all duration-200 group ${
          task.completed ? 'opacity-60' : ''
        }`}
      >
        <div className="flex items-start gap-3">
          {/* Drag handle + Checkbox */}
          <div className="flex items-center gap-2 pt-0.5 flex-shrink-0">
            {dragHandleProps && (
              <div
                {...dragHandleProps}
                className="cursor-grab active:cursor-grabbing text-slate-300 dark:text-slate-600 hover:text-slate-400 dark:hover:text-slate-400 transition-colors opacity-0 group-hover:opacity-100"
              >
                <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor">
                  <circle cx="2" cy="2" r="1.5"/><circle cx="8" cy="2" r="1.5"/>
                  <circle cx="2" cy="8" r="1.5"/><circle cx="8" cy="8" r="1.5"/>
                  <circle cx="2" cy="14" r="1.5"/><circle cx="8" cy="14" r="1.5"/>
                </svg>
              </div>
            )}
            <button
              onClick={() => toggleTask(task.id)}
              className="text-xl transition-all duration-200 hover:scale-110"
            >
              {task.completed
                ? <BsCheckCircleFill className="text-brand-500" />
                : <BsCircle className="text-slate-300 dark:text-slate-600 hover:text-brand-400" />
              }
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className={`font-medium text-slate-800 dark:text-white text-sm leading-snug ${task.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
              {task.title}
            </p>
            {task.description && (
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 line-clamp-2">
                {task.description}
              </p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-2 mt-2.5">
              {/* Priority badge */}
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-xs font-medium ${p.cls}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                {p.label}
              </span>

              {/* Due date */}
              {date && (
                <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md border ${
                  date.overdue
                    ? 'bg-red-50 dark:bg-red-500/10 text-red-500 border-red-200 dark:border-red-500/30'
                    : date.today
                    ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/30'
                    : 'bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10'
                }`}>
                  <HiCalendar className="text-xs" />
                  {date.label}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button
              onClick={() => onEdit(task)}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-all"
              title="Edit"
            >
              <HiPencil className="text-sm" />
            </button>
            <button
              onClick={() => setConfirm(true)}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
              title="Delete"
            >
              <HiTrash className="text-sm" />
            </button>
          </div>
        </div>
      </motion.div>

      {confirm && (
        <ConfirmDialog
          message="This task will be permanently deleted."
          onConfirm={() => { deleteTask(task.id); setConfirm(false) }}
          onCancel={() => setConfirm(false)}
        />
      )}
    </>
  )
}
