import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX, HiPlus, HiPencil } from 'react-icons/hi'
import { useTask } from '../context/TaskContext'

const priorities = [
  { id: 'low',    label: 'Low',    dot: 'bg-emerald-400' },
  { id: 'medium', label: 'Medium', dot: 'bg-amber-400'   },
  { id: 'high',   label: 'High',   dot: 'bg-red-500'     },
]

const emptyForm = { title: '', description: '', priority: 'medium', dueDate: '' }

export default function TaskForm({ editTask, onClose }) {
  const { addTask, updateTask } = useTask()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const isEdit = Boolean(editTask)

  useEffect(() => {
    if (editTask) {
      setForm({
        title:       editTask.title || '',
        description: editTask.description || '',
        priority:    editTask.priority || 'medium',
        dueDate:     editTask.dueDate || '',
      })
    }
  }, [editTask])

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    if (isEdit) {
      updateTask({ ...editTask, ...form })
    } else {
      addTask(form)
    }
    onClose()
  }

  const set = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }))
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }))
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200/60 dark:border-white/10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-white/5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-brand-50 dark:bg-brand-500/15 rounded-lg flex items-center justify-center">
                {isEdit ? <HiPencil className="text-brand-500 text-sm" /> : <HiPlus className="text-brand-500 text-sm" />}
              </div>
              <h2 className="font-display font-semibold text-slate-800 dark:text-white text-base">
                {isEdit ? 'Edit Task' : 'New Task'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
            >
              <HiX />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Task Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={e => set('title', e.target.value)}
                placeholder="What needs to be done?"
                className={`input-base ${errors.title ? 'border-red-400 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                autoFocus
              />
              {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="Add some details..."
                rows={3}
                className="input-base resize-none text-sm"
              />
            </div>

            {/* Priority + Due Date row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Priority
                </label>
                <div className="flex flex-col gap-1.5">
                  {priorities.map(p => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => set('priority', p.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                        form.priority === p.id
                          ? 'border-brand-400 bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300'
                          : 'border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${p.dot}`} />
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Due Date
                </label>
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={e => set('dueDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="input-base text-sm"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2.5 pt-2">
              <button type="button" onClick={onClose} className="btn-ghost flex-1 text-sm">
                Cancel
              </button>
              <button type="submit" className="btn-primary flex-1 text-sm flex items-center justify-center gap-1.5">
                {isEdit ? <HiPencil className="text-sm" /> : <HiPlus className="text-sm" />}
                {isEdit ? 'Update Task' : 'Add Task'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
