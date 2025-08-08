import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import './App.css'

export default function App() {
  return (
    <div className="min-h-dvh text-slate-100">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Outlet />   {/* <- Aquí se renderiza Home o Board */}
      </main>
    </div>
  )
}
