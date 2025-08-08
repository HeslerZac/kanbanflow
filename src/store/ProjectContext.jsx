import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { v4 as uuid } from 'uuid'

const defaultData = () => ([
  {
    id: uuid(),
    name: 'Proyecto Demo',
    columns: [
      { id: 'todo', name: 'Pendiente', tasks: [
        { id: uuid(), title: 'Configurar proyecto', description: 'Vite + React + Router', assignees: ['Ana'] },
        { id: uuid(), title: 'Diseñar estado', description: 'Context + Reducer + localStorage', assignees: ['Luis'] },
      ]},
      { id: 'doing', name: 'En Proceso', tasks: [
        { id: uuid(), title: 'Drag & Drop', description: 'Implementar con dnd-kit', assignees: ['Ana', 'Luis'] },
      ]},
      { id: 'done', name: 'Completado', tasks: [] },
    ]
  }
])

const ProjectContext = createContext()

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return action.payload
    case 'ADD_PROJECT':
      return [...state, { id: uuid(), name: action.name, columns: [
        { id: 'todo', name: 'Pendiente', tasks: [] },
        { id: 'doing', name: 'En Proceso', tasks: [] },
        { id: 'done', name: 'Completado', tasks: [] },
      ]}]
    case 'RENAME_PROJECT': {
      return state.map(p => p.id === action.id ? { ...p, name: action.name } : p)
    }
    case 'DELETE_PROJECT': {
      return state.filter(p => p.id !== action.id)
    }
    case 'ADD_COLUMN': {
      return state.map(p => p.id === action.projectId
        ? { ...p, columns: [...p.columns, { id: uuid(), name: action.name, tasks: [] }] }
        : p)
    }
    case 'RENAME_COLUMN': {
      return state.map(p => p.id === action.projectId
        ? { ...p, columns: p.columns.map(c => c.id === action.columnId ? { ...c, name: action.name } : c) }
        : p)
    }
    case 'DELETE_COLUMN': {
      return state.map(p => p.id === action.projectId
        ? { ...p, columns: p.columns.filter(c => c.id !== action.columnId) }
        : p)
    }
    case 'ADD_TASK': {
      return state.map(p => {
        if (p.id !== action.projectId) return p
        return {
          ...p,
          columns: p.columns.map(c => c.id === action.columnId
            ? { ...c, tasks: [...c.tasks, { id: uuid(), ...action.task }] }
            : c)
        }
      })
    }
    case 'UPDATE_TASK': {
      return state.map(p => {
        if (p.id !== action.projectId) return p
        return {
          ...p,
          columns: p.columns.map(c => ({
            ...c,
            tasks: c.tasks.map(t => t.id === action.task.id ? { ...t, ...action.task } : t)
          }))
        }
      })
    }
    case 'DELETE_TASK': {
      return state.map(p => {
        if (p.id !== action.projectId) return p
        return {
          ...p,
          columns: p.columns.map(c => ({ ...c, tasks: c.tasks.filter(t => t.id !== action.taskId) }))
        }
      })
    }
    case 'MOVE_TASK': {
      const { projectId, taskId, fromColId, toColId, toIndex } = action
      return state.map(p => {
        if (p.id !== projectId) return p
        let movedTask = null
        const columns = p.columns.map(c => {
          if (c.id === fromColId) {
            const idx = c.tasks.findIndex(t => t.id === taskId)
            if (idx >= 0) movedTask = c.tasks[idx]
            return { ...c, tasks: c.tasks.filter(t => t.id !== taskId) }
          }
          return c
        }).map(c => {
          if (c.id === toColId && movedTask) {
            const nt = [...c.tasks]
            const insertAt = Math.max(0, Math.min(toIndex ?? nt.length, nt.length))
            nt.splice(insertAt, 0, movedTask)
            return { ...c, tasks: nt }
          }
          return c
        })
        return { ...p, columns }
      })
    }
    default:
      return state
  }
}

export function ProjectProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, [])

  // cargar de localStorage
  useEffect(() => {
    const raw = localStorage.getItem('kanbanflow:data')
    if (raw) {
      dispatch({ type: 'LOAD', payload: JSON.parse(raw) })
    } else {
      dispatch({ type: 'LOAD', payload: defaultData() })
    }
    // eslint-disable-next-line
  }, [])

  // persistir
  useEffect(() => {
    if (state.length) localStorage.setItem('kanbanflow:data', JSON.stringify(state))
  }, [state])

  const api = useMemo(() => ({
    state,
    addProject: (name) => dispatch({ type: 'ADD_PROJECT', name }),
    renameProject: (id, name) => dispatch({ type: 'RENAME_PROJECT', id, name }),
    deleteProject: (id) => dispatch({ type: 'DELETE_PROJECT', id }),
    addColumn: (projectId, name) => dispatch({ type: 'ADD_COLUMN', projectId, name }),
    renameColumn: (projectId, columnId, name) => dispatch({ type: 'RENAME_COLUMN', projectId, columnId, name }),
    deleteColumn: (projectId, columnId) => dispatch({ type: 'DELETE_COLUMN', projectId, columnId }),
    addTask: (projectId, columnId, task) => dispatch({ type: 'ADD_TASK', projectId, columnId, task }),
    updateTask: (projectId, task) => dispatch({ type: 'UPDATE_TASK', projectId, task }),
    deleteTask: (projectId, taskId) => dispatch({ type: 'DELETE_TASK', projectId, taskId }),
    moveTask: (projectId, taskId, fromColId, toColId, toIndex) => dispatch({ type: 'MOVE_TASK', projectId, taskId, fromColId, toColId, toIndex }),
  }), [state])

  return <ProjectContext.Provider value={api}>{children}</ProjectContext.Provider>
}

export const useProjectContext = () => useContext(ProjectContext)
