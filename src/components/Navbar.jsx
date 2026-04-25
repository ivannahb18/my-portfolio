import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#87a878]/35 bg-[#f8f5f0]/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-4 px-6 py-5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `relative px-1 py-1 text-sm font-medium tracking-wide text-[#1a1a1a] transition-colors duration-200 sm:text-base ${
                isActive
                  ? 'text-[#6b1f2a] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#6b1f2a]'
                  : 'hover:text-[#6b1f2a] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:h-[2px] hover:after:w-full hover:after:bg-[#6b1f2a]'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
