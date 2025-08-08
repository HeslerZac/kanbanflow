import { useParams, Link } from 'react-router-dom'
import useProjects from '../hooks/useProjects.js'
import Column from '../components/Column.jsx'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  useSensor,
  useSensors,
  PointerSensor,
} from '@dnd-kit/core'
import { useMemo, useState } from 'react'
import TaskCard from '../components/TaskCard.jsx'
import Modal from '../components/Modal.jsx'

export default function Board() {
  const { projectId } = useParams()
  const {
    project,
    addColumn,
    renameColumn,
    deleteColumn,
    addTask,
    updateTask,
    deleteTask,
    moveTask
  } = useProjects(projectId)

  const [activeTask, setActiveTask] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  )

  // Modal: Nueva columna
  const [openAddCol, setOpenAddCol] = useState(false)
  const [newColName, setNewColName] = useState('')
  const openAddColumn = () => { setNewColName(''); setOpenAddCol(true) }
  const saveAddColumn = () => {
    const name = newColName.trim()
    if (!name) return
    addColumn(project.id, name)
    setOpenAddCol(false)
    setNewColName('')
  }

  if (!project) {
    return (
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-2 mt-4">
          <Link
            to="/"
            className="px-3 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
          >
            ← Volver
          </Link>
          <span className="text-slate-400">Proyecto no encontrado</span>
        </div>
      </div>
    )
  }

  const totalTasks = useMemo(
    () => project.columns.reduce((a, c) => a + c.tasks.length, 0),
    [project]
  )

  const handleDragStart = (e) => {
    if (e.active?.data?.current?.type === 'task') {
      setActiveTask(e.active.data.current.task)
    }
  }

  const handleDragEnd = (e) => {
    const { active, over } = e
    setActiveTask(null)
    if (!over) return
    const taskId = active.id
    const fromColId = findColumnId(project, taskId)
    const toColId = over?.id
    if (!fromColId || !toColId || fromColId === toColId) return
    moveTask(project.id, String(taskId), String(fromColId), String(toColId))
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Header responsivo */}
      <div className="flex flex-col lg:flex-row lg:justify-between gap-3 mt-2">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="px-3 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
          >
            ← Proyectos
          </Link>
          <h3 className="text-xl sm:text-2xl font-bold">{project.name}</h3>
          <span className="px-2 py-1 text-xs rounded bg-slate-800 border border-border">
            {totalTasks} tareas
          </span>
        </div>
        <div className="flex gap-2">
          <button
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black transition-colors shadow-lg ring-1 ring-emerald-400/50"
            onClick={openAddColumn}
          >
            + Columna
          </button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {/* Carrusel de columnas responsivo */}
        <div className="flex gap-3 sm:gap-5 items-start overflow-x-auto pb-6 mt-4 -mx-4 px-4 smooth-scroll-x">
          {project.columns.map(col => (
            <Column
              key={col.id}
              projectId={project.id}
              column={col}
              onAddTask={(task) => addTask(project.id, col.id, task)}
              onEditTask={(action) => {
                if (action.renameColumnTo) renameColumn(project.id, col.id, action.renameColumnTo)
                else if (action.deleteColumn) deleteColumn(project.id, col.id)
                else if (action.updateTask) updateTask(project.id, action.updateTask)
              }}
              onDeleteTask={(taskId) => deleteTask(project.id, taskId)}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask && (
            <div className="w-72">
              <TaskCard task={activeTask} onUpdate={()=>{}} onDelete={()=>{}} />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {/* Modal: crear nueva columna */}
      <Modal open={openAddCol} onClose={() => setOpenAddCol(false)} title="Nueva columna">
        <label className="block">
          <span className="text-sm">Nombre</span>
          <input
            className="mt-1 block w-full rounded-lg border border-border bg-card p-2 text-white"
            value={newColName}
            onChange={e => setNewColName(e.target.value)}
            placeholder="Ej. Pendiente"
          />
        </label>
        <footer className="flex justify-end gap-2 mt-4">
          <button
            className="px-3 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
            onClick={() => setOpenAddCol(false)}
          >
            Cancelar
          </button>
          <button
            className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black transition-colors shadow-lg ring-1 ring-emerald-400/50"
            onClick={saveAddColumn}
          >
            Crear
          </button>
        </footer>
      </Modal>
    </div>
  )
}

function findColumnId(project, taskId) {
  for (const c of project.columns) {
    if (c.tasks.some(t => t.id === taskId)) return c.id
  }
  return null
}
