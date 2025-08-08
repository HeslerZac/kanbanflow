import { Link } from 'react-router-dom'
import { useProjectContext } from '../store/ProjectContext.jsx'
import { useState } from 'react'
import Modal from '../components/Modal.jsx'

export default function Home() {
  const { state, addProject, renameProject, deleteProject } = useProjectContext()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')

  const create = () => {
    if (!name.trim()) return
    addProject(name.trim())
    setName('')
    setOpen(false)
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex items-center justify-between mt-2 mb-4">
        <h3 className="text-2xl font-bold">Proyectos</h3>
        <button
          className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-400 text-black transition-colors"
          onClick={() => setOpen(true)}
        >
          Nuevo Proyecto
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {state.map(p => (
          <div
            key={p.id}
            className="
              bg-panel border border-border rounded-xl p-5 shadow-lg
              hover:shadow-2xl hover:border-emerald-500 hover:-translate-y-1
              transition-all duration-200 ease-out
            "
          >
            <div className="flex justify-between items-center mb-2">
              <strong className="text-lg">{p.name}</strong>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Columnas: {p.columns.length} · Tareas:{' '}
              {p.columns.reduce((a, c) => a + c.tasks.length, 0)}
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-400 text-black transition-colors"
                to={`/board/${p.id}`}
              >
                Abrir tablero
              </Link>
              <button
                className="px-4 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
                onClick={() => {
                  const n = prompt('Nuevo nombre del proyecto', p.name)
                  if (n) renameProject(p.id, n)
                }}
              >
                Renombrar
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white transition-colors"
                onClick={() => {
                  if (confirm('¿Eliminar proyecto?')) deleteProject(p.id)
                }}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Nuevo Proyecto">
        <label className="block">
          <span className="text-sm">Nombre</span>
          <input
            className="mt-1 block w-full rounded-lg border border-border bg-card p-2 text-white"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Ej. Lanzamiento Q4"
          />
        </label>
        <footer className="flex justify-end gap-2 mt-4">
          <button
            className="px-3 py-2 rounded-lg bg-slate-700 border border-border hover:bg-slate-600 transition-colors"
            onClick={() => setOpen(false)}
          >
            Cancelar
          </button>
          <button
            className="px-3 py-2 rounded-lg bg-green-500 hover:bg-green-400 text-black transition-colors"
            onClick={create}
          >
            Crear
          </button>
        </footer>
      </Modal>
    </div>
  )
}
