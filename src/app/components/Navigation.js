'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import LoginModal from './LoginModal'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  
  // State สำหรับเก็บข้อมูลผู้ใช้ที่ล็อกอินอยู่
  const [currentUser, setCurrentUser] = useState(null)

  // ฟังก์ชันตรวจสอบข้อมูลผู้ใช้จาก localStorage
  const checkUserSession = () => {
    try {
      const savedUser = localStorage.getItem('user')
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser))
      } else {
        setCurrentUser(null)
      }
    } catch (error) {
      console.error("Failed to load user session", error)
    }
  }

  // ฟังก์ชันสำหรับอ่านและคำนวณจำนวนชิ้นสินค้าทั้งหมดในตะกร้าจาก localStorage
  const updateCartCount = () => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('cart')) || []
      const totalCount = savedCart.reduce((acc, item) => acc + item.quantity, 0)
      setCartCount(totalCount)
    } catch (error) {
      console.error("Failed to load cart count", error)
    }
  }

  useEffect(() => {
    // โหลดข้อมูลตอนเริ่มต้น
    updateCartCount()
    checkUserSession()

    // ฟังอีเวนต์การเลื่อนหน้าจอ (Scroll)
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)

    // เช็กอัปเดตตะกร้าและสถานะผู้ใช้ทุกๆ 1 วินาที หรือเมื่อมีการเปลี่ยนแปลง
    const interval = setInterval(() => {
      updateCartCount()
      checkUserSession()
    }, 1000)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearInterval(interval)
    }
  }, [])

  // ฟังก์ชันออกจากระบบ
  const handleLogout = () => {
    localStorage.removeItem('user')
    setCurrentUser(null)
    window.location.reload()
  }
  
  const menuItems = [
    { name: 'หน้าแรก', href: '/' },
    { name: 'เกี่ยวกับเรา', href: '/about' },
    { name: 'บริการของเรา', href: '/service' },
    { name: 'ติดต่อเรา', href: '/contact' },
  ]

  const textColor = 'text-gray-900'
  const hoverBgColor = 'hover:bg-gray-100'

  return (
    <>
      <nav
        className="fixed top-0 w-full z-50 transition-all duration-300 bg-white border-b border-gray-100 shadow-md py-0"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            
            {/* Logo Section */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-bold text-lg shadow-lg shadow-indigo-500/30 transition-transform group-hover:scale-105">
                M
              </div>

              <div className="flex flex-col">
                <h1 className={`text-xl font-extrabold tracking-tight transition-colors duration-300 ${textColor}`}>
                  NextShop
                </h1>
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                  E-Commerce
                </p>
              </div>
            </Link>

            {/* Right Section: Menu, Cart, Login/User Profile, Mobile Toggle */}
            <div className="flex items-center gap-2 md:gap-4">
              
              {/* Desktop Menu Items */}
              <div className="hidden md:flex items-center gap-1 mr-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${textColor} ${hoverBgColor}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Cart Button */}
              <Link
                href="/cart"
                className={`relative p-2.5 rounded-full transition-all duration-300 ${textColor} ${hoverBgColor}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white ring-2 ring-white shadow-sm">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Desktop: แสดงชื่อผู้ใช้ถ้าล็อกอินแล้ว หรือแสดงปุ่มเข้าสู่ระบบถ้ายังไม่ล็อกอิน */}
              <div className="hidden md:block">
                {currentUser ? (
                  <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 px-4 py-2 rounded-full">
                    <span className="text-sm font-medium text-gray-700">
                      👋 สวัสดี, <strong className="text-indigo-600">{currentUser.firstName}</strong>
                    </span>
                    <button
                      onClick={handleLogout}
                      className="text-xs text-red-600 hover:text-red-700 font-semibold transition-colors bg-white px-2.5 py-1 rounded-md shadow-sm border border-red-100"
                    >
                      ออกจากระบบ
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium bg-gray-900 text-white hover:bg-gray-800 shadow-md transition-all duration-300"
                  >
                    เข้าสู่ระบบ
                  </button>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`md:hidden rounded-full p-2.5 transition-all duration-300 ${textColor} ${hoverBgColor}`}
              >
                <div className="space-y-1.5">
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <div
            className={`md:hidden transition-all duration-300 ease-in-out origin-top ${
              isOpen ? 'opacity-100 scale-y-100 mb-4' : 'opacity-0 scale-y-0 h-0'
            }`}
          >
            <div className="flex flex-col gap-1 p-4 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-200/50">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-gray-600 rounded-xl transition-all duration-200 hover:bg-gray-50 hover:text-indigo-600"
                >
                  {item.name}
                </Link>
              ))}
              
              <div className="h-px bg-gray-100 my-2 w-full"></div>
              
              {/* Mobile Auth Section */}
              {currentUser ? (
                <div className="flex flex-col gap-2 p-2 bg-gray-50 rounded-xl">
                  <span className="text-sm font-medium text-gray-700 text-center">
                    👋 สวัสดี, <strong className="text-indigo-600">{currentUser.firstName}</strong>
                  </span>
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      handleLogout()
                    }}
                    className="w-full rounded-xl bg-red-50 px-4 py-2.5 text-center text-sm font-medium text-red-600 border border-red-200 transition-all hover:bg-red-100"
                  >
                    ออกจากระบบ
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsOpen(false)
                    setIsLoginModalOpen(true)
                  }}
                  className="mt-1 w-full rounded-xl bg-gray-900 px-4 py-3 text-center text-sm font-medium text-white shadow-md transition-all hover:bg-gray-800"
                >
                  เข้าสู่ระบบ
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  )
}