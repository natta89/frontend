'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Swal from 'sweetalert2'

const API_URL = "https://6a7e6fb43183f5fd884a14c2.mockapi.io/NextShop";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  
  // State สำหรับเก็บข้อมูลผู้ใช้ที่ล็อกอินอยู่
  const [currentUser, setCurrentUser] = useState(null)

  // State สำหรับควบคุมการเปิด-ปิด Popup Modal ('login', 'register', หรือ null)
  const [modalMode, setModalMode] = useState(null)

  // State สำหรับฟอร์ม Login
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // State สำหรับฟอร์ม Register
  const [regFirstName, setRegFirstName] = useState('')
  const [regLastName, setRegLastName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')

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
    updateCartCount()
    checkUserSession()

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)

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
    localStorage.removeItem('token')
    setCurrentUser(null)
    Swal.fire({
      icon: 'success',
      title: 'ออกจากระบบสำเร็จ',
      showConfirmButton: false,
      timer: 1200
    }).then(() => {
      window.location.reload()
    })
  }

  // จัดการการเข้าสู่ระบบผ่าน Popup
  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(API_URL)
      const users = await res.json()
      
      const foundUser = users.find(
        (u) => u.email === loginEmail && u.password === loginPassword
      )

      if (foundUser) {
        const fakeToken = "mock-jwt-token-" + Date.now()
        localStorage.setItem("token", fakeToken)
        localStorage.setItem("user", JSON.stringify(foundUser))
        
        setCurrentUser(foundUser)
        setModalMode(null)
        setLoginEmail('')
        setLoginPassword('')

        Swal.fire({
          icon: 'success',
          title: 'เข้าสู่ระบบสำเร็จ!',
          text: `ยินดีต้อนรับคุณ ${foundUser.firstName || foundUser.name}`,
          timer: 1500,
          showConfirmButton: false
        })
      } else {
        Swal.fire({
          icon: 'error',
          title: 'เข้าสู่ระบบไม่สำเร็จ',
          text: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'
        })
      }
    } catch (err) {
      console.error(err)
      Swal.fire({
        icon: 'error',
        title: 'เกิดข้อผิดพลาด',
        text: 'ไม่สามารถเชื่อมต่อกับระบบได้'
      })
    }
  }

  // จัดการการสมัครสมาชิกผ่าน Popup
  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    try {
      const newUser = {
        firstName: regFirstName,
        lastName: regLastName,
        email: regEmail,
        password: regPassword,
      }

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      })

      if (!res.ok) throw new Error("Register failed")

      Swal.fire({
        icon: 'success',
        title: 'สมัครสมาชิกสำเร็จ!',
        text: 'กรุณาเข้าสู่ระบบใหม่อีกครั้ง',
        timer: 1500,
        showConfirmButton: false
      })

      // รีเซ็ตค่าและสลับไปหน้า Modal Login
      setRegFirstName('')
      setRegLastName('')
      setRegEmail('')
      setRegPassword('')
      setModalMode('login')
    } catch (err) {
      console.error(err)
      Swal.fire({
        icon: 'error',
        title: 'เกิดข้อผิดพลาด',
        text: 'ไม่สามารถสมัครสมาชิกได้ในขณะนี้'
      })
    }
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
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white border-b border-gray-100 shadow-md py-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-3 group">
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

            {/* Right Section */}
            <div className="flex items-center gap-2 md:gap-4">
              
              {/* Desktop Menu Items */}
              <div className="hidden md:flex items-center gap-1 mr-2">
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

              {/* Desktop: Auth Buttons or User Greeting */}
              <div className="hidden md:flex items-center gap-2">
                {currentUser ? (
                  <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 px-4 py-2 rounded-full">
                    <span className="text-sm font-medium text-gray-700">
                      👋 สวัสดี, <strong className="text-indigo-600">{currentUser.firstName || currentUser.name}</strong>
                    </span>
                    <button
                      onClick={handleLogout}
                      className="text-xs text-red-600 hover:text-red-700 font-semibold transition-colors bg-white px-2.5 py-1 rounded-md shadow-sm border border-red-100"
                    >
                      ออกจากระบบ
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => setModalMode('login')}
                      className="inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-all duration-300 border border-gray-200"
                    >
                      เข้าสู่ระบบ
                    </button>
                    <button
                      onClick={() => setModalMode('register')}
                      className="inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium bg-gray-900 text-white hover:bg-gray-800 shadow-md transition-all duration-300"
                    >
                      สมัครสมาชิก
                    </button>
                  </>
                )}
              </div>

              {/* Mobile Menu Toggle */}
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
          <div className={`md:hidden transition-all duration-300 ease-in-out origin-top ${isOpen ? 'opacity-100 scale-y-100 mb-4' : 'opacity-0 scale-y-0 h-0'}`}>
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
              
              {currentUser ? (
                <div className="flex flex-col gap-2 p-2 bg-gray-50 rounded-xl">
                  <span className="text-sm font-medium text-gray-700 text-center">
                    👋 สวัสดี, <strong className="text-indigo-600">{currentUser.firstName || currentUser.name}</strong>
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
                <div className="flex flex-col gap-2 mt-1">
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      setModalMode('login')
                    }}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-center text-sm font-medium text-gray-700 transition-all hover:bg-gray-50"
                  >
                    เข้าสู่ระบบ
                  </button>
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      setModalMode('register')
                    }}
                    className="w-full rounded-xl bg-gray-900 px-4 py-3 text-center text-sm font-medium text-white shadow-md transition-all hover:bg-gray-800"
                  >
                    สมัครสมาชิก
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ===================== POPUP MODAL (LOGIN / REGISTER) ===================== */}
      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 overflow-hidden">
            
            {/* ปุ่มปิด Modal (X) */}
            <button
              onClick={() => setModalMode(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* ถ้า modalMode เป็น 'login' */}
            {modalMode === 'login' ? (
              <div>
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">ยินดีต้อนรับกลับมา 👋</h2>
                  <p className="text-sm text-gray-500 mt-1">กรอกข้อมูลเพื่อเข้าสู่ระบบ NextShop</p>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">อีเมล</label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">รหัสผ่าน</label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 transition-all text-sm mt-2"
                  >
                    เข้าสู่ระบบ
                  </button>
                </form>

                <div className="text-center mt-6 text-sm text-gray-500">
                  ยังไม่มีบัญชีใช่ไหม?{' '}
                  <button
                    type="button"
                    onClick={() => setModalMode('register')}
                    className="text-indigo-600 font-semibold hover:underline"
                  >
                    สมัครสมาชิก
                  </button>
                </div>
              </div>
            ) : (
              /* ถ้า modalMode เป็น 'register' */
              <div>
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">สร้างบัญชีใหม่ 🚀</h2>
                  <p className="text-sm text-gray-500 mt-1">สมัครสมาชิกเพื่อเริ่มต้นใช้งานกับเรา</p>
                </div>

                <form onSubmit={handleRegisterSubmit} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">ชื่อจริง</label>
                      <input
                        type="text"
                        required
                        value={regFirstName}
                        onChange={(e) => setRegFirstName(e.target.value)}
                        placeholder="ชื่อของคุณ"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">นามสกุล</label>
                      <input
                        type="text"
                        required
                        value={regLastName}
                        onChange={(e) => setRegLastName(e.target.value)}
                        placeholder="นามสกุล"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">อีเมล</label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">รหัสผ่าน</label>
                    <input
                      type="password"
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl shadow-md transition-all text-sm mt-2"
                  >
                    ยืนยันสมัครสมาชิก
                  </button>
                </form>

                <div className="text-center mt-5 text-sm text-gray-500">
                  มีบัญชีอยู่แล้ว?{' '}
                  <button
                    type="button"
                    onClick={() => setModalMode('login')}
                    className="text-indigo-600 font-semibold hover:underline"
                  >
                    เข้าสู่ระบบ
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  )
}