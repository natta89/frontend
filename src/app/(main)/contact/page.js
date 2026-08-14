'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'พัฒนาเว็บแอปพลิเคชัน / Next.js',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // จำลองการส่งข้อมูลไปยังระบบ (ใช้เวลา 1.2 วินาที)
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
      // รีเซ็ตฟอร์ม
      setFormData({
        name: '',
        email: '',
        service: 'พัฒนาเว็บแอปพลิเคชัน / Next.js',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="bg-[#0f1117] text-white min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Neon Glowing Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-purple-600/25 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/25 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="mb-16 text-center lg:text-left flex flex-col lg:flex-row lg:items-end justify-between border-b border-white/10 pb-10">
          <div>
            <div className="inline-block bg-cyan-500 text-black font-extrabold uppercase text-xs px-3 py-1 rounded-none tracking-widest mb-4">
              [ DIRECT LINE ]
            </div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-yellow-400">Connect.</span>
            </h1>
          </div>
          <p className="text-gray-400 max-w-md mt-4 lg:mt-0 text-sm">
            พื้นที่สำหรับสร้างสรรค์โปรเจกต์ใหม่ ส่งเสียงทักทาย หรือนัดหมายพูดคุยกันอย่างไร้ขีดจำกัด
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Cyberpunk Info Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-2xl relative group hover:border-cyan-400/50 transition-all">
              <div className="text-cyan-400 text-2xl mb-3 font-mono">01 // HQ LOCATION</div>
              <p className="text-xl font-bold text-white">Cyber Space, 88/9 ชั้น 12 Bangkok, TH</p>
              <p className="text-xs text-gray-400 mt-2">พิกัดศูนย์กลางการพัฒนาและดีไซน์ระดับสากล</p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-2xl relative group hover:border-fuchsia-400/50 transition-all">
              <div className="text-fuchsia-400 text-2xl mb-3 font-mono">02 // DIRECT CHANNELS</div>
              <p className="text-xl font-bold text-white">+66 (0) 99-888-9999</p>
              <p className="text-xl font-bold text-white mt-1">hello@nextuniverse.io</p>
              <p className="text-xs text-gray-400 mt-2">สแตนด์บายรับสัญญาณตลอด 24 ชั่วโมง</p>
            </div>

            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-8 rounded-2xl text-black font-bold flex items-center justify-between shadow-lg">
              <div>
                <span className="text-xs uppercase tracking-widest block opacity-75">สถานะระบบ</span>
                <span className="text-2xl font-black tracking-tight">ONLINE & READY</span>
              </div>
              <div className="w-4 h-4 bg-green-300 rounded-full animate-ping"></div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-[#161922] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative">
            
            <h2 className="text-2xl font-black uppercase tracking-wider mb-8 text-cyan-400">
              // ส่งพิกัดข้อความของคุณ
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase mb-2">ชื่อของคุณ / นามแฝง</label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase mb-2">ช่องทางติดต่อกลับ (Email)</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@matrix.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-2">เลือกความต้องการ / โปรเจกต์</label>
                <select 
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-400 transition-colors text-sm cursor-pointer"
                >
                  <option className="bg-[#161922]" value="พัฒนาเว็บแอปพลิเคชัน / Next.js">พัฒนาเว็บแอปพลิเคชัน / Next.js</option>
                  <option className="bg-[#161922]" value="ที่ปรึกษาธุรกิจและกลยุทธ์">ที่ปรึกษาธุรกิจและกลยุทธ์</option>
                  <option className="bg-[#161922]" value="การตลาดดิจิทัล / Ads">การตลาดดิจิทัล / Ads</option>
                  <option className="bg-[#161922]" value="อื่นๆ ทั่วไป">อื่นๆ ทั่วไป</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-2">รายละเอียดข้อความ</label>
                <textarea 
                  rows="4" 
                  required
                  placeholder="ระบุรายละเอียดไอเดียหรือสิ่งที่ต้องการให้เราช่วย..." 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-cyan-400 hover:bg-cyan-300 text-black font-black uppercase tracking-wider rounded-xl transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] disabled:opacity-50"
              >
                {isSubmitting ? 'กำลังส่งข้อมูลเข้าระบบ...' : 'ส่งข้อมูลเข้าระบบ ⚡'}
              </button>
            </form>

          </div>

        </div>

        {/* Back Link */}
        <div className="mt-16 text-center">
          <Link 
            href="/" 
            className="inline-block text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-cyan-400 transition-colors border-b border-dashed border-gray-600 pb-1"
          >
            ← [ RETURN TO MAIN HUB ]
          </Link>
        </div>

      </div>

      {/* ==================== Success Modal ==================== */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#161922] border border-cyan-400/40 rounded-3xl max-w-md w-full p-8 text-center shadow-[0_0_50px_rgba(34,211,238,0.15)] relative">
            <div className="w-16 h-16 bg-cyan-400/10 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
              🚀
            </div>
            <h3 className="text-2xl font-black uppercase tracking-wider text-white mb-2">ส่งข้อมูลสำเร็จ!</h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-6">
              ระบบได้ส่งข้อความของคุณไปยัง <span className="text-cyan-400 font-semibold">เจ้าหน้าที่ฝ่ายดูแลลูกค้า</span> เรียบร้อยแล้ว ทีมงานจะติดต่อกลับผ่านอีเมลของคุณภายใน 24 ชั่วโมงครับ
            </p>
            <button 
              onClick={() => setShowSuccessModal(false)}
              className="w-full py-3.5 bg-cyan-400 hover:bg-cyan-300 text-black font-bold uppercase rounded-xl transition-all tracking-wider text-sm shadow-[0_0_15px_rgba(34,211,238,0.3)]"
            >
              รับทราบ / ปิดหน้าต่างนี้
            </button>
          </div>
        </div>
      )}

    </div>
  );
}