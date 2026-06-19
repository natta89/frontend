'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function LoginModal({ isOpen, onClose }) {
  const [isLoginMode, setIsLoginMode] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // รีเซ็ตโหมดเมื่อเปิด Modal ใหม่
  useEffect(() => {
    if (isOpen) {
      setIsLoginMode(true)
      setEmail('')
      setPassword('')
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    // ใส่ Logic การ Login/Register ตรงนี้
    console.log(isLoginMode ? 'Login' : 'Register', { email, password })
  }

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/20 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose} // 1. กดข้างนอกเพื่อปิด
    >
      {/* Container หลัก: Glassmorphism และ Shadow ที่นุ่มนวล */}
      <div 
        className="relative w-full max-w-md bg-white/80 backdrop-blur-3xl border border-white/50 shadow-[0_20px_60px_rgba(0,0,0,0.15)] rounded-[2.5rem] p-10 overflow-hidden transform animate-in fade-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()} // 2. ป้องกันคลิกข้างในแล้วปิด
      >
        
        {/* === เพิ่มสีสันด้านหลัง (Background Glow) === */}
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />

        {/* === ปุ่มกากบาทที่ขยายพื้นที่กดให้เสถียร === */}
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 z-[110] rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center cursor-pointer"
          aria-label="Close"
        >
          <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header: ใช้ Gradient สีน้ำเงิน-ม่วงที่หัวข้อ */}
        <div className="text-center mb-10 relative">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 text-white font-extrabold text-2xl shadow-xl shadow-indigo-500/30 mb-5">
            M
          </div>
          <h2 className="text-3xl font-extrabold text-gray-950 tracking-tighter">
            {isLoginMode ? 'ยินดีต้อนรับกลับมา' : 'สร้างบัญชีใหม่'}
          </h2>
          <p className="text-gray-600 mt-2.5 text-sm font-medium">
            {isLoginMode ? 'เข้าสู่ระบบบัญชีของคุณ' : 'เข้าร่วมเป็นส่วนหนึ่งกับเรา'}
          </p>
        </div>

        {/* Form: ปรับ Input ให้ดู Minimal และ Focus Ring ที่นุ่มตา */}
        <form onSubmit={handleSubmit} className="space-y-4.5 relative">
          <input 
            type="email" 
            placeholder="อีเมลของคุณ" 
            required
            className="w-full px-5 py-3.5 rounded-2xl border-none bg-white focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-300 transition-all outline-none text-gray-900"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="รหัสผ่าน" 
            required
            className="w-full px-5 py-3.5 rounded-2xl border-none bg-white focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-300 transition-all outline-none text-gray-900"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
          
          {/* === ปุ่ม Submit: ใช้ Gradient สีสดใสและมี Glow === */}
          <button 
            type="submit" 
            className="w-full py-4 mt-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            {isLoginMode ? 'เข้าสู่ระบบ' : 'เริ่มใช้งานทันที'}
          </button>
        </form>

        {/* Footer: ตัวคั่น (Divider) และปุ่มสลับโหมด */}
        <div className="mt-8 mb-6 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100" />
          </div>
          <div className="relative flex justify-center text-xs font-medium">
            <span className="px-3 bg-white/60 backdrop-blur text-gray-500">หรือ</span>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm font-medium text-gray-600">
            {isLoginMode ? 'ยังไม่มีบัญชี? ' : 'มีบัญชีอยู่แล้ว? '}
            <button 
              type="button"
              onClick={() => setIsLoginMode(!isLoginMode)}
              className="font-bold text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              {isLoginMode ? 'สมัครสมาชิกฟรี' : 'เข้าสู่ระบบ'}
            </button>
          </p>
        </div>
        
      </div>
    </div>
  )
}