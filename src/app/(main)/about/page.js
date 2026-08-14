import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'คุณสมชาย ใจดี',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80',
      bio: 'ผู้มีประสบการณ์ในวงการกว่า 10 ปี มุ่งมั่นพัฒนาสินค้าและบริการที่ดีที่สุดเพื่อลูกค้า',
    },
    {
      name: 'คุณสมหญิง รักบริการ',
      role: 'Head of Customer Success',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80',
      bio: 'พร้อมดูแลและให้คำปรึกษาทุกปัญหา เพื่อความพึงพอใจสูงสุดของคุณ',
    },
    {
      name: 'คุณณเดชน์ พัฒนเก่ง',
      role: 'Lead Developer',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80',
      bio: 'เบื้องหลังระบบที่รวดเร็ว ปลอดภัย และใช้งานง่ายในทุกแพลตฟอร์ม',
    },
  ];

  return (
    <div className="bg-white text-gray-800">
      
      {/* ==================== Hero Section ==================== */}
      <section className="relative bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            เกี่ยวกับเรา
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            เราคือกลุ่มคนรุ่นใหม่ที่หลงใหลในการส่งมอบสินค้าและบริการคุณภาพสูง 
            เพื่อยกระดับประสบการณ์การช้อปปิ้งออนไลน์ของคุณให้สะดวก รวดเร็ว และประทับใจที่สุด
          </p>
        </div>
      </section>

      {/* ==================== Mission & Vision Section ==================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              วิสัยทัศน์และพันธกิจของเรา
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              เราเริ่มต้นจากความตั้งใจเล็กๆ ที่อยากเห็นผู้บริโภคเข้าถึงสินค้าที่ดี มีมาตรฐาน ในราคาที่สมเหตุสมผล 
              เราคัดสรรสินค้าทุกชิ้นด้วยความใส่ใจ เสมือนเลือกให้คนในครอบครัวใช้งาน
            </p>
            <p className="text-gray-600 leading-relaxed">
              ไม่เพียงแต่นำเสนอสินค้าที่ดีเยี่ยม เรายังให้ความสำคัญกับการบริการหลังการขาย 
              การจัดส่งที่รวดเร็ว และความโปร่งใสในการดำเนินธุรกิจ
            </p>
          </div>
          <div className="relative h-80 rounded-xl overflow-hidden shadow-lg bg-gray-100">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
              alt="ทีมงานกำลังทำงานร่วมกัน"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ==================== Team Section ==================== */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">พบกับทีมงานของเรา</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            ทีมงานมืออาชีพที่พร้อมทุ่มเทแรงกายและแรงใจเพื่อขับเคลื่อนสิ่งดีๆ ให้กับลูกค้าทุกท่าน
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col items-center text-center"
              >
                <div className="relative w-28 h-28 rounded-full overflow-hidden mb-4 bg-gray-200">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm font-medium text-blue-600 mb-2">{member.role}</p>
                <p className="text-sm text-gray-500">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== Call to Action (CTA) ==================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">สนใจร่วมงานหรือต้องการสอบถามข้อมูล?</h2>
        <p className="text-gray-600 mb-8">
          เรายินดีรับฟังทุกความคิดเห็นและพร้อมให้บริการคุณเสมอ ติดต่อเราได้ทันที
        </p>
        <Link
          href="/"
          className="inline-block bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          กลับสู่หน้าแรก
        </Link>
      </section>

    </div>
  );
}