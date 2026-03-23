import React from 'react'
import { motion } from 'framer-motion'
import {
  HiLightningBolt, HiShieldCheck, HiRefresh, HiDeviceMobile,
  HiColorSwatch, HiClock
} from 'react-icons/hi'
import { BsCheckCircleFill, BsGithub } from 'react-icons/bs'

const features = [
  { icon: HiLightningBolt, title: 'Lightning Fast',   desc: 'Built with Vite and React for a blazing-fast experience with zero lag.',          color: 'text-amber-500',  bg: 'bg-amber-50   dark:bg-amber-500/10'  },
  { icon: HiShieldCheck,   title: 'Offline First',    desc: 'Your tasks are saved locally — no account needed, no data leaves your device.',   color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
  { icon: HiColorSwatch,   title: 'Dark Mode',        desc: 'Easy on the eyes — switch between light and dark mode with a single click.',      color: 'text-brand-500',   bg: 'bg-brand-50   dark:bg-brand-500/10'   },
  { icon: HiDeviceMobile,  title: 'Fully Responsive', desc: 'Works beautifully on any screen — phone, tablet, or desktop.',                   color: 'text-purple-500',  bg: 'bg-purple-50  dark:bg-purple-500/10'  },
  { icon: HiRefresh,       title: 'Drag & Drop',      desc: 'Reorder your tasks with intuitive drag-and-drop powered by react-beautiful-dnd.', color: 'text-pink-500',    bg: 'bg-pink-50    dark:bg-pink-500/10'    },
  { icon: HiClock,         title: 'Due Dates',        desc: 'Set deadlines and track overdue tasks with smart visual indicators.',             color: 'text-cyan-500',    bg: 'bg-cyan-50    dark:bg-cyan-500/10'    },
]

const stack = ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Beautiful DnD', 'LocalStorage API', 'Context API', 'React Icons']

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
}

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-semibold px-3 py-1.5 rounded-full border border-brand-200 dark:border-brand-500/30 mb-4">
          <BsCheckCircleFill className="text-xs" />
          Open Source Task Manager
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-3 tracking-tight">
          About <span className="text-brand-500">TaskFlow</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
          A premium, offline-first task management app designed for focus, clarity, and productivity.
          Built to feel like a real SaaS product — not a student project.
        </p>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12"
      >
        {features.map((f) => {
          const Icon = f.icon
          return (
            <motion.div
              key={f.title}
              variants={itemVariants}
              className="glass-card rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center mb-3`}>
                <Icon className={`text-lg ${f.color}`} />
              </div>
              <h3 className="font-display font-semibold text-slate-800 dark:text-white text-sm mb-1">{f.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{f.desc}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Tech Stack */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl p-6 shadow-card mb-6"
      >
        <h2 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Footer card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-slate-400 dark:text-slate-500"
      >
        Made with ❤️ using React &amp; Tailwind CSS
      </motion.div>
    </div>
  )
}
