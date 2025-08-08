import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'

// Páginas
import Home from './pages/Home.jsx'
import Board from './pages/Board.jsx'

// (Opcional) si tu contexto está en ProjectContext, envuélvelo aquí
import { ProjectProvider } from './store/ProjectContext.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,             // <- App dibuja la Navbar y el <Outlet />
    children: [
      { index: true, element: <Home /> },                // "/" -> Home
      { path: 'board/:projectId', element: <Board /> },  // "/board/ID" -> Board
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ProjectProvider>
      <RouterProvider router={router} />
    </ProjectProvider>
  </React.StrictMode>,
)
