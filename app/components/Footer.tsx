import React from 'react'
import LogoIcon from './icons/LogoIcon'
import Link from 'next/link'
import GitHub from './icons/GitHub'
import LinkedIn from './icons/LinkedIn'

const Footer = () => {
  return (
    <footer className="w-full border border-border bg-surface px-4 py-5 sm:px-8 lg:px-[112px]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div className="flex min-w-0 items-center gap-[9px] text-[12px] font-medium whitespace-nowrap">
          <span className="shrink-0"><LogoIcon /></span>
          <span className="truncate">© 2026 Northline Labs</span>
        </div>

        <nav aria-label="Footer navigation" className="col-span-2 row-start-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:col-span-1 sm:row-start-auto sm:justify-start sm:gap-x-[23px]">
          <Link href="/" className="text-[12px] font-medium text-[#595A70]">Dashboard</Link>
          <Link href="/" className="text-[12px] font-medium text-[#595A70]">Projects</Link>
          <Link href="/" className="text-[12px] font-medium text-[#595A70]">Tasks</Link>
          <Link href="/" className="text-[12px] font-medium text-[#595A70]">Profile</Link>
        </nav>

        <div className="col-start-2 row-start-1 flex gap-2 sm:col-start-auto sm:row-start-auto">
          <Link href="/" aria-label="GitHub"><GitHub /></Link>
          <Link href="/" aria-label="LinkedIn"><LinkedIn /></Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer


