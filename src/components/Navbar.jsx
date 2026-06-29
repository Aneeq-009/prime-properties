import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Building2, Home, Sparkles, Building, Info, MessageSquare } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Properties', path: '/properties', icon: Building },
    { name: 'Services', path: '/services', icon: Sparkles },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: MessageSquare },
  ]

  return (
    <nav
      className={`fixed top-0 left-0  right-0 z-50 transition-all duration-300
   
  `}
    >
      <div className="max-w-7xl mx-auto px-4 bg-blue-500 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group cursor-pointer">
            <div>
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Prime<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Properties</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-1.5 bg-black-300 p-1.5 rounded-xl border border-gray-800/50 backdrop-blur-sm">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-350 cursor-pointer ${
                      isActive
                        ? 'text-white bg-gray-800 shadow-inner border border-gray-700/50'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </NavLink>
              )
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-bold text-white rounded-xl group bg-gradient-to-br from-purple-600 to-indigo-500 group-hover:from-purple-600 group-hover:to-indigo-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-800 transition-all duration-300"
            >
              <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-gray-950 rounded-xl group-hover:bg-opacity-0">
                Book Concierge
              </span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-gray-900 border border-gray-800/80 transition-all duration-200 cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 border-b border-gray-800 bg-gray-950/95 backdrop-blur-2xl transition-all duration-300 ease-in-out ${
          isOpen
            ? 'opacity-100 translate-y-0 visible animate-fade-in-down'
            : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-2 shadow-2xl">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white bg-indigo-600/10 border border-indigo-500/30'
                      : 'text-gray-400 hover:text-white hover:bg-gray-900'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </NavLink>
            )
          })}
          <div className="pt-4 border-t border-gray-800/80 mt-4 px-2">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full py-3.5 rounded-xl text-center text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-xl shadow-indigo-600/15 cursor-pointer hover:opacity-90 active:scale-[0.98] transition-transform duration-100"
            >
              Book Concierge
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
