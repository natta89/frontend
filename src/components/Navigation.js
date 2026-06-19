'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import LoginModal from '@/components/LoginModal'

const colorMap = {
  home: { text: 'text-slate-700', hoverText: 'hover:text-blue-600', underline: 'after:bg-blue-600', hoverBg: 'hover:bg-blue-50' },
  about: { text: 'text-slate-700', hoverText: 'hover:text-purple-600', underline: 'after:bg-purple-600', hoverBg: 'hover:bg-purple-50' },
  service: { text: 'text-slate-700', hoverText: 'hover:text-emerald-600', underline: 'after:bg-emerald-600', hoverBg: 'hover:bg-emerald-50' },
  contact: { text: 'text-slate-700', hoverText: 'hover:text-orange-600', underline: 'after:bg-orange-600', hoverBg: 'hover:bg-orange-50' },
}

const menuItems = [
  { name: 'หน้าแรก', href: '/home', color: 'home' },
  { name: 'เกี่ยวกับ', href: '/about', color: 'about' },
  { name: 'บริการ', href: '/service', color: 'service' },
  { name: 'ติดต่อ', href: '/contact', color: 'contact' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`sticky top-0 z-50 border-b transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-white'}`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold shadow-md">M</div>
            <h1 className="text-lg font-bold text-gray-900">My Website</h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-3">
            {menuItems.map((item) => {
              const c = colorMap[item.color]
              return (
                <Link key={item.name} href={item.href} className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all ${c.text} ${c.hoverText} hover:bg-slate-50 after:absolute after:left-4 after:right-4 after:-bottom-0.5 after:h-0.5 after:w-0 hover:after:w-[calc(100%-2rem)] ${c.underline}`}>
                  {item.name}
                </Link>
              )
            })}
            <button onClick={() => setIsLoginModalOpen(true)} className="rounded-full px-6 py-2.5 text-sm font-medium bg-gray-900 text-white hover:bg-gray-800 shadow-md">
              เข้าสู่ระบบ
            </button>
          </div>

          {/* Hamburger Button (มือถือเท่านั้น) */}
          <button className="md:hidden p-2 text-gray-700" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t animate-in slide-in-from-top-4 fade-in">
            <div className="flex flex-col gap-2">
              {menuItems.map((item) => (
                <Link key={item.name} href={item.href} className="px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                  {item.name}
                </Link>
              ))}
              <button onClick={() => {setIsLoginModalOpen(true); setIsOpen(false)}} className="mx-4 mt-2 px-4 py-3 bg-gray-900 text-white rounded-lg text-sm font-medium">
                เข้าสู่ระบบ
              </button>
            </div>
          </div>
        )}
      </div>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </nav>
  )
}