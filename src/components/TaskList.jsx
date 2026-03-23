import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { HiClipboardList } from 'react-icons/hi'
import { useTask } from '../context/TaskContext'
import TaskCard from './TaskCard'

function EmptyState({ filter, search }) {
  let emoji = '✅'
  let title = 'No tasks yet'
  let sub = 'Add your first task to get started!'

  if (search) { emoji = '🔍'; title = 'No results'; sub = `No tasks match "${search}"` }
  else if (filter === 'completed') { emoji = '🎉'; title = 'No completed tasks'; sub = 'Complete a task to see it here!' }
  else if (filter === 'pending') { emoji = '☕'; title = 'All done!'; sub = 'No pending tasks — great work!' }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-20"
    >
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="font-display font-semibold text-slate-700 dark:text-slate-300 text-lg mb-1">{title}</h3>
      <p className="text-slate-400 dark:text-slate-500 text-sm">{sub}</p>
    </motion.div>
  )
}

export default function TaskList({ onEdit }) {
  const { filteredTasks, reorderTasks, state } = useTask()

  const handleDragEnd = (result) => {
    if (!result.destination) return
    const items = Array.from(filteredTasks)
    const [moved] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, moved)
    reorderTasks(items)
  }

  if (!filteredTasks.length) {
    return <EmptyState filter={state.filter} search={state.search} />
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="task-list">
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex flex-col gap-2.5 transition-colors ${snapshot.isDraggingOver ? 'bg-brand-50/30 dark:bg-brand-500/5 rounded-2xl p-2 -mx-2' : ''}`}
          >
            <AnimatePresence mode="popLayout">
              {filteredTasks.map((task, index) => (
                <Draggable key={task.id} draggableId={task.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={snapshot.isDragging ? 'opacity-80 rotate-1' : ''}
                    >
                      <TaskCard
                        task={task}
                        onEdit={onEdit}
                        dragHandleProps={provided.dragHandleProps}
                      />
                    </div>
                  )}
                </Draggable>
              ))}
            </AnimatePresence>
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  )
}
