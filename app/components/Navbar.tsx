'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LogoIcon from './icons/LogoIcon'
import Avtar from './icons/Avtar'
import ChvronIcon from './icons/ChvronIcon'
import LightMode from './icons/LightMode'
import DarkMode from './icons/DarkMode'

const navItems = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Projects', href: '/projects' },
  { label: 'Tasks', href: '/tasks' },
  { label: 'Profile', href: '/profile' },
]

const Navbar = () => {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Apply the theme to <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <div className="flex justify-between w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 items-center">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-[9px] text-[17px] font-bold text-foreground"
        >
          <LogoIcon />
          Northline Labs
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-[7px]">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium p-[13px] rounded-[8px] transition-colors ${
                  isActive
                    ? 'text-primary bg-primary-light font-semibold'
                    : 'text-muted hover:text-foreground hover:bg-background'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Right side */}
        <div className="flex gap-[15px] items-center">

          {/* Theme toggle */}
          <div
            role="group"
            aria-label="Color theme"
            className="flex rounded-[99px] border border-border bg-background p-1"
          >
            <button
              type="button"
              aria-label="Light mode"
              aria-pressed={theme === 'light'}
              onClick={() => setTheme('light')}
              className={`flex size-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                theme === 'light'
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <LightMode />
            </button>
            <button
              type="button"
              aria-label="Dark mode"
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme('dark')}
              className={`flex size-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                theme === 'dark'
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <DarkMode />
            </button>
          </div>

          {/* User */}
          <button
            type="button"
            className="hidden items-center gap-[8px] text-foreground sm:flex"
          >
            <Avtar />
            <p className="text-[13px] font-semibold">
              Alex Morgan
            </p>
            <ChvronIcon />
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] text-foreground md:hidden"
          >
            <span
              className={`block h-[2px] w-5 bg-current transition-transform ${
                menuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-5 bg-current transition-opacity ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-5 bg-current transition-transform ${
                menuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <nav
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 border-t border-border' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col gap-1 bg-surface p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[14px] font-medium px-4 py-3 rounded-[8px] ${
                  isActive
                    ? 'text-primary bg-primary-light font-semibold'
                    : 'text-muted hover:text-foreground hover:bg-background'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      </nav>
    </header>
  )
}

export default Navbar