import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HiPlus } from 'react-icons/hi'
import { useTask } from '../context/TaskContext'
import StatsBar from '../components/StatsBar'
import FilterBar from '../components/FilterBar'
import TaskList from '../components/TaskList'
import TaskForm from '../components/TaskForm'

export default function Dashboard() {
  const { stats } = useTask()
  const [showForm, setShowForm] = useState(false)
  const [editTask, setEditTask] = useState(null)

  const openAdd = () => { setEditTask(null); setShowForm(true) }
  const openEdit = (task) => { setEditTask(task); setShowForm(true) }
  const closeForm = () => { setShowForm(false); setEditTask(null) }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end justify-between mb-7"
      >
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            My Tasks
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {stats.pending === 0
              ? 'All caught up! 🎉'
              : `${stats.pending} task${stats.pending !== 1 ? 's' : ''} remaining`}
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
          onClick={openAdd}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <HiPlus className="text-base" />
          <span className="hidden sm:inline">New Task</span>
          <span className="sm:hidden">Add</span>
        </motion.button>
      </motion.div>

      {/* Stats */}
      <StatsBar />

      {/* Filter + Search */}
      <FilterBar />

      {/* Task List */}
      <TaskList onEdit={openEdit} />

      {/* Form Modal */}
      {showForm && (
        <TaskForm editTask={editTask} onClose={closeForm} />
      )}
    </div>
  )
}
