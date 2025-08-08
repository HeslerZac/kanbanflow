import { useState } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import Modal from './Modal.jsx'

export default function TaskCard({ task, onUpdate, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: { type: 'task', task }
  })

  const [openEdit, setOpenEdit] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description || '')
  const [assignees, setAssignees] = useState((task.assignees || []).join(', '))

  const saveTask = () => {
    const updated = {
      ...task,
      title: title.trim() || task.title,
      description: description.trim(),
      assignees: assignees.split(',').map(s => s.trim()).filter(Boolean)
    }
    onUpdate(updated)
    setOpenEdit(false)
  }

  return (
    <div
      className="
        bg-card border border-border rounded-lg p-4
        shadow-md hover:shadow-2xl hover:border-emerald-500
        transition-all duration-200 ease-out
        hover:-translate-y-1
      "
      style={{ opacity: isDragging ? 0.6 : 1 }}
    >
      <div className="flex items-start justify-between gap-2">
        <strong className="text-slate-100 text-base break-words">{task.title}</strong>
        <button
          ref={setNodeRef}
          {...listeners}
          {...attributes}
          className="px-2 py-1 rounded bg-slate-800 border border-border text-slate-300 cursor-grab active:cursor-grabbing"
          title="Arrastrar"
          aria-label="Arrastrar tarea"
          onClick={(e)=>{e.stopPropagation(); e.preventDefault();}}
        >
          ⋮⋮
        </button>
      </div>

      {task.description ? (
        <div className="text-slate-300/80 text-sm mt-1 break-words">{task.description}</div>
      ) : null}

      {task.assignees?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {task.assignees.map(a => (
            <span key={a} className="text-xs px-2 py-0.5 rounded bg-slate-800 border border-border whitespace-nowrap">
              {a}
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-2 mt-3">
        <button
          className="px-3 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
          onClick={(e)=>{ e.stopPropagation(); e.preventDefault(); setOpenEdit(true) }}
        >
          Editar
        </button>
        <button
          className="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white transition-colors"
          onClick={(e)=>{ e.stopPropagation(); e.preventDefault(); onDelete() }}
        >
          Borrar
        </button>
      </div>

      {/* Modal de edición */}
      <Modal open={openEdit} onClose={()=>setOpenEdit(false)} title="Editar Tarea">
        <div className="space-y-3">
          <label className="block">
            <span className="text-sm">Título</span>
            <input
              className="mt-1 block w-full rounded-lg border border-border bg-card p-2 text-white"
              value={title}
              onChange={e=>setTitle(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="text-sm">Descripción</span>
            <textarea
              rows={3}
              className="mt-1 block w-full rounded-lg border border-border bg-card p-2 text-white"
              value={description}
              onChange={e=>setDescription(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="text-sm">Asignados (separados por coma)</span>
            <input
              className="mt-1 block w-full rounded-lg border border-border bg-card p-2 text-white"
              value={assignees}
              onChange={e=>setAssignees(e.target.value)}
            />
          </label>
        </div>
        <footer className="flex justify-end gap-2 mt-4">
          <button
            className="px-3 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
            onClick={()=>setOpenEdit(false)}
          >
            Cancelar
          </button>
          <button
            className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black transition-colors shadow ring-1 ring-emerald-400/50"
            onClick={saveTask}
          >
            Guardar
          </button>
        </footer>
      </Modal>
    </div>
  )
}
