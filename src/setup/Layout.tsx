import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const nav = [
  { to: '/dashboard', label: 'Главная' },
  { to: '/projects', label: 'Проекты' },
  { to: '/documents', label: 'Документы' },
  { to: '/analytics', label: 'Аналитика' },
  { to: '/marketing', label: 'Маркетинг' },
  { to: '/team', label: 'Команда' },
  { to: '/tasks', label: 'Задачи' },
  { to: '/profile', label: 'Профиль' }
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const loc = useLocation()
  return (
    <div className="min-h-screen bg-gray-50">
      <aside className="fixed top-0 left-0 h-full w-56 bg-white border-r border-gray-200 p-4">
        <div className="font-bold text-lg mb-4">Hermes</div>
        <nav className="space-y-1">
          {nav.map(i => (
            <Link key={i.to} to={i.to} className={`block px-3 py-2 rounded ${loc.pathname===i.to? 'bg-purple-600 text-white':'hover:bg-gray-100 text-gray-800'}`}>
              {i.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="ml-56 p-6">
        {children}
      </main>
    </div>
  )
}


