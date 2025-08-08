import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard.jsx'
import { useState } from 'react'
import Modal from './Modal.jsx'

export default function Column({ projectId, column, onAddTask, onEditTask, onDeleteTask }) {
  const [openNew, setOpenNew] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [assignees, setAssignees] = useState('')

  // Renombrar columna (modal)
  const [openRename, setOpenRename] = useState(false)
  const [newColName, setNewColName] = useState(column.name)

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: 'column', columnId: column.id }
  })

  const addTask = () => {
    if (!title.trim()) return
    const assignedArray = assignees.split(',').map(s => s.trim()).filter(Boolean)
    onAddTask({ title: title.trim(), description: description.trim(), assignees: assignedArray })
    setTitle(''); setDescription(''); setAssignees(''); setOpenNew(false)
  }

  const saveRenameColumn = () => {
    const n = newColName.trim()
    if (n) onEditTask({ renameColumnTo: n })
    setOpenRename(false)
  }

  return (
    <div
      ref={setNodeRef}
      className="w-[92vw] sm:w-72 md:w-80 bg-panel border border-border rounded-xl shadow-lg shrink-0"
      style={{ outline: isOver ? '2px dashed #22c55e' : 'none' }}
    >
      {/* Header: acciones compactas y contrastadas */}
      <header className="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2">
        <strong className="text-slate-100"> {column.name} </strong>
        <div className="flex flex-wrap gap-2">
          <button
            className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-sm rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
            onClick={() => { setNewColName(column.name); setOpenRename(true) }}
          >
            Renombrar
          </button>
          <button
            className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-sm rounded-lg bg-red-600 hover:bg-red-500 text-white transition-colors"
            onClick={() => onEditTask({ deleteColumn: true })}
          >
            Eliminar
          </button>
          <button
            className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-sm rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black transition-colors shadow-lg ring-1 ring-emerald-400/50"
            onClick={() => setOpenNew(v => !v)}
          >
            + Tarea
          </button>
        </div>
      </header>

      <div className="p-4 flex flex-col gap-4 min-h-[80px]">
        {openNew && (
          <div className="bg-card border border-border rounded-lg p-4 shadow-md">
            <input
              className="w-full rounded-lg border border-border bg-card p-2 text-white mb-2"
              placeholder="Título"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <textarea
              rows={2}
              className="w-full rounded-lg border border-border bg-card p-2 text-white mb-2"
              placeholder="Descripción"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
            <input
              className="w-full rounded-lg border border-border bg-card p-2 text-white mb-2"
              placeholder="Asignados (separados por coma)"
              value={assignees}
              onChange={e => setAssignees(e.target.value)}
            />
            <div className="flex gap-2 mt-3">
              <button className="px-3 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors" onClick={() => setOpenNew(false)}>Cancelar</button>
              <button className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black transition-colors shadow ring-1 ring-emerald-400/50" onClick={addTask}>Crear</button>
            </div>
          </div>
        )}

        {column.tasks.map(t => (
          <TaskCard
            key={t.id}
            task={t}
            onUpdate={(updated) => onEditTask({ updateTask: updated })}
            onDelete={() => onDeleteTask(t.id)}
          />
        ))}
      </div>

      {/* Modal renombrar columna */}
      <Modal open={openRename} onClose={() => setOpenRename(false)} title="Renombrar columna">
        <input
          className="mt-1 block w-full rounded-lg border border-border bg-card p-2 text-white"
          value={newColName}
          onChange={e => setNewColName(e.target.value)}
        />
        <footer className="flex justify-end gap-2 mt-4">
          <button className="px-3 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
                  onClick={() => setOpenRename(false)}>Cancelar</button>
          <button className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black transition-colors shadow ring-1 ring-emerald-400/50"
                  onClick={saveRenameColumn}>Guardar</button>
        </footer>
      </Modal>
    </div>
  )
}
