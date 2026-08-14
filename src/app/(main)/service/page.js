'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ServicePage() {
  // State สำหรับควบคุม Modal รายละเอียดบริการ
  const [selectedService, setSelectedService] = useState(null);
  
  // State สำหรับควบคุม Modal ติดต่อ / สั่งซื้อแพ็กเกจ
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    {
      id: 'consulting',
      title: 'ให้คำปรึกษาทางธุรกิจระดับองค์กร',
      description: 'วิเคราะห์โครงสร้างธุรกิจ วางแผนกลยุทธ์การตลาด และเพิ่มประสิทธิภาพการดำเนินงานเพื่อการเติบโตอย่างก้าวกระโดด',
      fullDetails: 'บริการที่ปรึกษาเชิงลึกโดยทีมผู้เชี่ยวชาญประสบการณ์สูง ช่วยตรวจสุขภาพธุรกิจ วางแผนโครงสร้างองค์กร แก้ไขจุดบอดทางการเงิน และสร้างกลยุทธ์การตลาดที่ขับเคลื่อนด้วยข้อมูลจริง (Data-driven) เพื่อให้ธุรกิจของคุณแข่งขันได้อย่างยั่งยืน',
      icon: '📈',
      badge: 'Strategic',
      features: ['วิเคราะห์ SWOT & Competitor เชิงลึก', 'วางแผนกลยุทธ์การตลาดแบบ Omni-channel', 'ที่ปรึกษาส่วนตัว 24/7'],
    },
    {
      id: 'development',
      title: 'พัฒนาเว็บและแอปพลิเคชันยุคใหม่',
      description: 'สร้างเว็บไซต์และเว็บแอปพลิเคชันด้วยเทคโนโลยีล้ำสมัย Next.js ดีไซน์หรูหรา โหลดไว รองรับทุกอุปกรณ์',
      fullDetails: 'รับพัฒนาเว็บไซต์ E-Commerce, Corporate Website และ Web Application ตามความต้องการของธุรกิจ ด้วยเทคโนโลยีมาตรฐานสากล Next.js และ React มุ่งเน้นความเร็ว ความปลอดภัยสูง และดีไซน์ระดับพรีเมียมที่สะท้อนภาพลักษณ์แบรนด์',
      icon: '⚡',
      badge: 'Development',
      features: ['Responsive UI/UX ดีไซน์พรีเมียม', 'SEO Optimization ติดหน้าแรก', 'ระบบความปลอดภัยมาตรฐานสากล'],
    },
    {
      id: 'marketing',
      title: 'การตลาดดิจิทัลและสร้างแบรนด์',
      description: 'ยกระดับยอดขายผ่านสื่อโซเชียลมีเดีย ยิงแอดโฆษณาแม่นยำ และสร้างคอนเทนต์ทรงพลังที่ครองใจกลุ่มเป้าหมาย',
      fullDetails: 'บริการดูแลการตลาดออนไลน์ครบวงจร วางแผนการยิงโฆษณา (Meta Ads, Google Ads) ที่ตรงกลุ่มเป้าหมายเพื่อลดต้นทุนและเพิ่มยอดขาย พร้อมผลิตคอนเทนต์ครีเอทีฟและรายงานผลวิเคราะห์ข้อมูลเชิงลึกรายสัปดาห์',
      icon: '🚀',
      badge: 'Marketing',
      features: ['ยิง Ads แม่นยำตรงกลุ่มเป้าหมาย', 'ผลิตสื่อโฆษณาและคอนเทนต์ครบวงจร', 'รายงานผลวิเคราะห์ Data เชิงลึก'],
    },
  ];

  const pricingPlans = [
    {
      id: 'starter',
      name: 'Starter Plan',
      price: '฿4,900',
      period: '/เดือน',
      description: 'เหมาะสำหรับธุรกิจขนาดเล็กที่ต้องการเริ่มต้นสร้างตัวตนออนไลน์อย่างมืออาชีพ',
      features: ['เว็บไซต์ Landing Page ดีไซน์พิเศษ', 'เชื่อมต่อระบบ Social Media ครบครัน', 'ดูแลและอัปเดตระบบพื้นฐาน'],
      highlight: false,
      buttonText: 'เริ่มต้นใช้งาน',
    },
    {
      id: 'business',
      name: 'Business Pro',
      price: '฿12,900',
      period: '/เดือน',
      description: 'แพ็กเกจยอดนิยมสำหรับธุรกิจที่ต้องการเพิ่มยอดขายและขยายฐานลูกค้า',
      features: ['เว็บไซต์ Multi-page ระบบสมบูรณ์แบบ', 'บริการยิงแอดการตลาดดิจิทัลเต็มรูปแบบ', 'วิเคราะห์และสรุปผลรายงานรายสัปดาห์', 'ทีมซัพพอร์ตดูแลเป็นพิเศษตลอดเวลา'],
      highlight: true,
      buttonText: 'เลือกแพ็กเกจยอดฮิต',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '฿29,900',
      period: '/เดือน',
      description: 'โซลูชันขั้นสูงสุดสำหรับองค์กรใหญ่ที่ต้องการความเหนือระดับและเฉพาะตัว',
      features: ['Custom Web & App Application', 'ที่ปรึกษาธุรกิจส่วนตัวระดับผู้บริหาร', 'การันตีประสิทธิภาพและผลลัพธ์', 'Priority Support ดูแลฉุกเฉิน 24 ชั่วโมง'],
      highlight: false,
      buttonText: 'ติดต่อฝ่ายขาย',
    },
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSelectedPlan(null);
      setSelectedService(null);
      setContactForm({ name: '', email: '', phone: '', message: '' });
      alert('ส่งข้อมูลสำเร็จ! เจ้าหน้าที่ฝ่ายขายจะติดต่อกลับภายใน 24 ชั่วโมง');
    }, 1500);
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 via-white to-gray-50 text-gray-900 min-h-screen py-16">
      
      {/* Header Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-600 font-medium text-sm mb-4 shadow-sm">
          <span>✨</span>
          <span>Professional Services & Solutions</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
          บริการที่เราสรรค์สร้างเพื่อ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">ความสำเร็จของคุณ</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          ยกระดับธุรกิจของคุณไปอีกขั้นด้วยบริการที่ออกแบบมาอย่างพิถีพิถัน ผสมผสานความคิดสร้างสรรค์และเทคโนโลยีล้ำสมัย
        </p>
      </div>

      {/* Service Cards Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors pointer-events-none -mr-10 -mt-10"></div>
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="text-3xl bg-gray-50 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 w-16 h-16 flex items-center justify-center rounded-2xl shadow-inner">
                    {service.icon}
                  </div>
                  <span className="text-xs font-semibold tracking-wider uppercase text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-8 border-t border-gray-100 pt-6">
                  {service.features.map((feat, fIndex) => (
                    <li key={fIndex} className="text-sm text-gray-600 flex items-start">
                      <span className="text-blue-600 mr-2 font-bold mt-0.5">✓</span> 
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => setSelectedService(service)}
                className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-medium hover:bg-blue-600 transition-all shadow-md group-hover:shadow-lg"
              >
                ดูรายละเอียด / สอบถามข้อมูล
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing & Packages */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">แพ็กเกจราคาและบริการที่ยืดหยุ่น</h2>
          <p className="text-gray-600 max-w-lg mx-auto">เลือกแผนที่ตอบโจทย์เป้าหมายทางธุรกิจของคุณ พร้อมเริ่มต้นเติบโตไปด้วยกัน</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index} 
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                plan.highlight 
                  ? 'bg-gray-900 text-white shadow-2xl md:-translate-y-3 border-2 border-blue-500' 
                  : 'bg-white text-gray-900 border border-gray-200/80 shadow-sm hover:shadow-lg'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-md">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm mb-6 leading-relaxed ${plan.highlight ? 'text-gray-300' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <div className="mb-8 flex items-baseline">
                  <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                  <span className={`text-sm ml-1 ${plan.highlight ? 'text-gray-400' : 'text-gray-500'}`}>{plan.period}</span>
                </div>

                <ul className={`space-y-4 mb-8 border-t pt-6 ${plan.highlight ? 'border-gray-800' : 'border-gray-100'}`}>
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="text-sm flex items-start">
                      <span className={`mr-2 font-bold ${plan.highlight ? 'text-blue-400' : 'text-blue-600'}`}>✓</span> 
                      <span className={plan.highlight ? 'text-gray-200' : 'text-gray-600'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => setSelectedPlan(plan)}
                className={`w-full py-4 rounded-xl font-medium transition-all shadow-md ${
                  plan.highlight 
                    ? 'bg-blue-600 text-white hover:bg-blue-500 hover:shadow-blue-500/25' 
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Navigation Link */}
      <div className="text-center mt-16">
        <Link 
          href="/" 
          className="inline-flex items-center space-x-2 text-gray-600 font-semibold hover:text-blue-600 transition-colors bg-white px-6 py-3 rounded-full border border-gray-200 shadow-sm"
        >
          <span>← กลับสู่หน้าแรก</span>
        </Link>
      </div>

      {/* ==================== Modal: รายละเอียดบริการ / สอบถาม ==================== */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100">
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            <div className="text-4xl mb-4 bg-blue-50 w-16 h-16 flex items-center justify-center rounded-2xl">{selectedService.icon}</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedService.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">{selectedService.fullDetails}</p>

            <h4 className="font-semibold text-gray-900 mb-3 text-sm">สิ่งที่คุณจะได้รับ:</h4>
            <ul className="space-y-2 mb-6">
              {selectedService.features.map((f, idx) => (
                <li key={idx} className="text-sm text-gray-600 flex items-center">
                  <span className="text-blue-600 mr-2 font-bold">✓</span> {f}
                </li>
              ))}
            </ul>

            <form onSubmit={handleFormSubmit} className="space-y-4 border-t pt-4">
              <h4 className="font-semibold text-gray-900 text-sm">ติดต่อเจ้าหน้าที่เพื่อสอบถามบริการนี้:</h4>
              <input 
                type="text" 
                placeholder="ชื่อ-นามสกุล" 
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <input 
                type="email" 
                placeholder="อีเมลติดต่อ" 
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <input 
                type="tel" 
                placeholder="เบอร์โทรศัพท์" 
                required
                value={contactForm.phone}
                onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <button 
                type="submit" 
                disabled={isSubmitted}
                className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 transition-all shadow-md"
              >
                {isSubmitted ? 'กำลังส่งข้อมูล...' : 'ส่งคำขอรับคำปรึกษา'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== Modal: สั่งซื้อแพ็กเกจ / ติดต่อฝ่ายขาย ==================== */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100">
            <button 
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            <div className="mb-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">Selected Plan</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2">{selectedPlan.name} ({selectedPlan.price} {selectedPlan.period})</h3>
              <p className="text-sm text-gray-500 mt-1">{selectedPlan.description}</p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 border-t pt-4">
              <h4 className="font-semibold text-gray-900 text-sm">กรอกข้อมูลเพื่อยืนยันคำสั่งซื้อแพ็กเกจ:</h4>
              <input 
                type="text" 
                placeholder="ชื่อ-นามสกุล / ชื่อบริษัท" 
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <input 
                type="email" 
                placeholder="อีเมลสำหรับติดต่อกลับ" 
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <input 
                type="tel" 
                placeholder="เบอร์โทรศัพท์มือถือ" 
                required
                value={contactForm.phone}
                onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <textarea 
                placeholder="รายละเอียดเพิ่มเติมหรือความต้องการพิเศษ (ถ้ามี)" 
                rows="3"
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-600 resize-none"
              ></textarea>
              <button 
                type="submit" 
                disabled={isSubmitted}
                className="w-full py-4 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-all shadow-md"
              >
                {isSubmitted ? 'กำลังดำเนินการ...' : 'ยืนยันการสมัครแพ็กเกจ'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}