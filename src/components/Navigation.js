'use client'

import { useState } from 'react'
import Link from 'next/link'

// เปลี่ยนจาก type มาเป็น Object ธรรมดาสำหรับเก็บค่า Config
const colorMap = {
  home: {
    text: 'text-slate-700',
    hoverText: 'hover:text-blue-600',
    underline: 'after:bg-blue-600',
    hoverBg: 'hover:bg-blue-50',
    pillBg: '',
    pillHover: '',
  },
  about: {
    text: 'text-slate-700',
    hoverText: 'hover:text-purple-600',
    underline: 'after:bg-purple-600',
    hoverBg: 'hover:bg-purple-50',
    pillBg: '',
    pillHover: '',
  },
  service: {
    text: 'text-slate-700',
    hoverText: 'hover:text-emerald-600',
    underline: 'after:bg-emerald-600',
    hoverBg: 'hover:bg-emerald-50',
    pillBg: '',
    pillHover: '',
  },
  contact: {
    text: 'text-slate-700',
    hoverText: 'hover:text-orange-600',
    underline: 'after:bg-orange-600',
    hoverBg: 'hover:bg-orange-50',
    pillBg: '',
    pillHover: '',
  },
  signin: {
    text: 'text-slate-700',
    hoverText: 'hover:text-rose-600',
    underline: 'after:bg-rose-600',
    hoverBg: 'hover:bg-rose-50',
    pillBg: 'border border-rose-200 text-rose-600',
    pillHover: 'hover:bg-rose-600 hover:text-white hover:border-rose-600',
  },
  signup: {
    text: 'text-slate-700',
    hoverText: '',
    underline: '',
    hoverBg: '',
    pillBg: 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white shadow-md',
    pillHover: 'hover:from-indigo-700 hover:to-pink-700 hover:shadow-lg',
  },
}

const menuItems = [
  { name: 'หน้าแรก',    href: '/home',   color: 'home'    },
  { name: 'เกี่ยวกับ',   href: '/about',  color: 'about'   },
  { name: 'บริการ', href: '/service', color: 'service' },
  { name: 'ติดต่อ', href: '/contact', color: 'contact' },
  { name: 'เข้าสู่ระบบ', href: '/login',   color: 'signin'  },
  { name: 'สมัครสมาชิก', href: '/register',color: 'signup'  },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold shadow-md">
              M
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">My Website</h1>
              <p className="text-xs text-gray-500">Next.js + Tailwind</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-3">
            {menuItems.map((item) => {
              const c = colorMap[item.color]
              const isPill = item.color === 'signin' || item.color === 'signup'

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    isPill
                      ? `${c.pillBg} ${c.pillHover}`
                      : `${c.text} ${c.hoverText} hover:bg-slate-50 after:absolute after:left-4 after:right-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:w-0 after:transition-all after:duration-300 ${c.underline} hover:after:w-[calc(100%-2rem)]`
                  }`}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden rounded-lg p-2 text-gray-700 transition hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
            isOpen ? 'max-h-[28rem] opacity-100 py-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const c = colorMap[item.color]
              const isPill = item.color === 'signin' || item.color === 'signup'

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isPill
                      ? `text-center ${c.pillBg} ${c.pillHover}`
                      : `text-slate-700 ${c.hoverText} ${c.hoverBg} border-l-4 border-transparent hover:border-current`
                  }`}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}