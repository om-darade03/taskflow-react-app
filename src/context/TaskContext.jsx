import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const TaskContext = createContext(null)

const initialState = {
  tasks: [],
  filter: 'all',
  search: '',
  theme: 'light',
  toasts: [],
}

function taskReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, tasks: action.payload.tasks, theme: action.payload.theme || 'light' }

    case 'ADD_TASK': {
      const newTask = {
        id: uuidv4(),
        title: action.payload.title,
        description: action.payload.description || '',
        priority: action.payload.priority || 'medium',
        dueDate: action.payload.dueDate || null,
        completed: false,
        createdAt: new Date().toISOString(),
        order: state.tasks.length,
      }
      return { ...state, tasks: [newTask, ...state.tasks] }
    }

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      }

    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) }

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      }

    case 'REORDER_TASKS':
      return { ...state, tasks: action.payload }

    case 'SET_FILTER':
      return { ...state, filter: action.payload }

    case 'SET_SEARCH':
      return { ...state, search: action.payload }

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' }

    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, { id: uuidv4(), ...action.payload }] }

    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.payload) }

    default:
      return state
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedTasks = JSON.parse(localStorage.getItem('taskflow-tasks') || '[]')
      const savedTheme = localStorage.getItem('taskflow-theme') || 'light'
      dispatch({ type: 'INIT', payload: { tasks: savedTasks, theme: savedTheme } })
    } catch (e) {
      console.error('Failed to load from localStorage', e)
    }
  }, [])

  // Persist tasks to localStorage
  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(state.tasks))
  }, [state.tasks])

  // Persist theme
  useEffect(() => {
    localStorage.setItem('taskflow-theme', state.theme)
    document.documentElement.classList.toggle('dark', state.theme === 'dark')
  }, [state.theme])

  // Auto-dismiss toasts
  useEffect(() => {
    if (state.toasts.length > 0) {
      const last = state.toasts[state.toasts.length - 1]
      const timer = setTimeout(() => {
        dispatch({ type: 'REMOVE_TOAST', payload: last.id })
      }, 3500)
      return () => clearTimeout(timer)
    }
  }, [state.toasts])

  const addTask = (data) => {
    dispatch({ type: 'ADD_TASK', payload: data })
    showToast('Task added successfully!', 'success')
  }

  const updateTask = (data) => {
    dispatch({ type: 'UPDATE_TASK', payload: data })
    showToast('Task updated!', 'info')
  }

  const deleteTask = (id) => {
    dispatch({ type: 'DELETE_TASK', payload: id })
    showToast('Task deleted.', 'error')
  }

  const toggleTask = (id) => dispatch({ type: 'TOGGLE_TASK', payload: id })
  const reorderTasks = (tasks) => dispatch({ type: 'REORDER_TASKS', payload: tasks })
  const setFilter = (f) => dispatch({ type: 'SET_FILTER', payload: f })
  const setSearch = (s) => dispatch({ type: 'SET_SEARCH', payload: s })
  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' })
  const showToast = (message, type = 'success') =>
    dispatch({ type: 'ADD_TOAST', payload: { message, type } })
  const removeToast = (id) => dispatch({ type: 'REMOVE_TOAST', payload: id })

  const filteredTasks = state.tasks
    .filter(t => {
      if (state.filter === 'completed') return t.completed
      if (state.filter === 'pending') return !t.completed
      return true
    })
    .filter(t => {
      if (!state.search) return true
      return t.title.toLowerCase().includes(state.search.toLowerCase()) ||
             t.description.toLowerCase().includes(state.search.toLowerCase())
    })

  const stats = {
    total: state.tasks.length,
    completed: state.tasks.filter(t => t.completed).length,
    pending: state.tasks.filter(t => !t.completed).length,
    high: state.tasks.filter(t => t.priority === 'high' && !t.completed).length,
  }

  return (
    <TaskContext.Provider value={{
      state, dispatch,
      filteredTasks, stats,
      addTask, updateTask, deleteTask, toggleTask, reorderTasks,
      setFilter, setSearch, toggleTheme,
      showToast, removeToast,
    }}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTask = () => {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTask must be used within TaskProvider')
  return ctx
}
