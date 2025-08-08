import { useMemo } from 'react'
import { useProjectContext } from '../store/ProjectContext.jsx'

export default function useProjects(projectId) {
  const ctx = useProjectContext()
  const project = useMemo(
    () => ctx.state.find(p => p.id === projectId),
    [ctx.state, projectId]
  )
  return { ...ctx, project }
}
