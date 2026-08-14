'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function LoginModal({ isOpen, onClose }) {
  const [isLoginMode, setIsLoginMode] = useState(true)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    if (isOpen) {
      setIsLoginMode(true)
      setFirstName('')
      setLastName('')
      setEmail('')
      setPassword('')
      setMessage(null)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    const API_URL = 'https://6a7e6fb43183f5fd884a14c2.mockapi.io/NextShop'

    try {
      if (isLoginMode) {
        const res = await fetch(API_URL)
        const users = await res.json()
        const validUser = users.find(u => u.email === email && u.password === password)

        if (validUser) {
          // บันทึกข้อมูลผู้ใช้ลง localStorage เพื่อให้ Navbar นำไปแสดงชื่อต่อได้
          localStorage.setItem('user', JSON.stringify({
            firstName: validUser.firstName,
            lastName: validUser.lastName,
            email: validUser.email
          }))

          setMessage({ type: 'success', text: `ยินดีต้อนรับคุณ ${validUser.firstName} เข้าสู่ระบบ!` })
          setTimeout(() => {
            onClose()
            window.location.reload() // รีเฟรชหน้าจอเพื่อให้ Navbar โหลดข้อมูลชื่อขึ้นมาแสดงทันที
          }, 1200)
        } else {
          setMessage({ type: 'error', text: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' })
        }
      } else {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ firstName, lastName, email, password })
        })

        if (res.ok) {
          setMessage({ type: 'success', text: 'สมัครสมาชิกสำเร็จ!' })
          setTimeout(() => {
            setIsLoginMode(true) // สลับกลับมาหน้า Login อัตโนมัติหลังสมัครเสร็จ
            setMessage(null)
          }, 1200)
        } else {
          setMessage({ type: 'error', text: 'เกิดข้อผิดพลาด กรุณาลองใหม่' })
        }
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-8">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
        >
          ✕
        </button>

        <div className="text-center mb-6 mt-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white font-bold text-xl mb-4">
            M
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            {isLoginMode ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}
          </h2>
        </div>

        {message && (
          <div className={`mb-4 p-3 rounded-xl text-xs font-medium text-center ${
            message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginMode && (
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="ชื่อจริง"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                required
                placeholder="นามสกุล"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          <input
            type="email"
            required
            placeholder="อีเมล (name@example.com)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="password"
            required
            placeholder="รหัสผ่าน"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 mt-2 rounded-xl text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-all disabled:opacity-50"
          >
            {isLoading ? 'กำลังโหลด...' : (isLoginMode ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก')}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          {isLoginMode ? 'ยังไม่มีบัญชีใช่ไหม? ' : 'มีบัญชีอยู่แล้วใช่ไหม? '}
          <button
            type="button"
            onClick={() => {
              setIsLoginMode(!isLoginMode)
              setMessage(null)
            }}
            className="font-medium text-indigo-600 hover:underline"
          >
            {isLoginMode ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}
          </button>
        </div>

      </div>
    </div>
  )
}