import { Link, useLocation } from 'react-router-dom'

export default function Sidebar() {
  const { pathname } = useLocation()
  const links = [
    { to: '/admin', label: 'Admin Dashboard' },
    { to: '/doctor', label: 'Doctor Dashboard' },
    { to: '/patient', label: 'Patient Dashboard' },
  ]

  return (
    <aside className="w-64 bg-gray-800 text-gray-200 min-h-screen p-6">
      <nav className="space-y-4">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`block px-4 py-2 rounded hover:bg-gray-700 ${
              pathname === link.to ? 'bg-gray-700 font-semibold' : ''
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
