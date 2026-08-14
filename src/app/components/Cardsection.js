"use client";

import Image from 'next/image';
import { useState } from 'react';

export default function Cardsection() {
  const [notification, setNotification] = useState("");

  const products = [
    {
      id: 1,
      title: 'หูฟังไร้สาย Noise Cancelling',
      description: 'ตัดเสียงรบกวนได้ดีเยี่ยม แบตเตอรี่ใช้งานได้ยาวนาน 30 ชั่วโมง',
      price: 4990, // เปลี่ยนเป็นตัวเลขเพื่อให้คำนวณง่าย
      priceText: '฿4,990',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    },
    {
      id: 2,
      title: 'กล้อง Mirrorless 4K',
      description: 'กล้องดิจิตอลความละเอียดสูง พร้อมเลนส์คิท 15-45mm',
      price: 25900,
      priceText: '฿25,900',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80',
    },
    {
      id: 3,
      title: 'นาฬิกาสมาร์ทวอทช์',
      description: 'ติดตามการออกกำลังกาย วัดอัตราการเต้นของหัวใจ กันน้ำได้',
      price: 3200,
      priceText: '฿3,200',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    },
    {
      id: 4,
      title: 'รองเท้าผ้าใบแฟชั่น',
      description: 'ดีไซน์ทันสมัย ใส่สบาย รองรับแรงกระแทกได้ดีเยี่ยมทุกย่างก้าว',
      price: 2590,
      priceText: '฿2,590',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    },
    {
      id: 5,
      title: 'กระเป๋าเป้สะพายหลังกันน้ำ',
      description: 'จุของได้เยอะ ช่องใส่แล็ปท็อปหนานุ่ม เหมาะสำหรับเดินทางและทำงาน',
      price: 1890,
      priceText: '฿1,890',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
    },
    {
      id: 6,
      title: 'แว่นกันแดดทรง Classic',
      description: 'ป้องกันรังสี UV400 กรอบแข็งแรง น้ำหนักเบา ใส่ได้ทุกวัน',
      price: 1290,
      priceText: '฿1,290',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80',
    },
  ];

  // ฟังก์ชันกดเพิ่มลงตะกร้า (บันทึกลง localStorage เพื่อส่งต่อไปหน้า Cart)
  const handleAddToCart = (product) => {
    try {
      const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
      const itemIndex = existingCart.findIndex(item => item.id === product.id);

      if (itemIndex > -1) {
        // ถ้ามีสินค้าอยู่แล้ว ให้บวกจำนวนเพิ่ม
        existingCart[itemIndex].quantity += 1;
      } else {
        // ถ้ายังไม่มี ให้เพิ่มสินค้าใหม่เข้าไปพร้อมจำนวนเริ่มต้นเป็น 1
        existingCart.push({ ...product, quantity: 1 });
      }

      localStorage.setItem('cart', JSON.stringify(existingCart));

      // แสดงข้อความแจ้งเตือนชั่วคราว
      setNotification(`เพิ่ม "${product.title}" ลงตะกร้าแล้ว!`);
      setTimeout(() => {
        setNotification("");
      }, 3000);
    } catch (error) {
      console.error("Failed to add to cart", error);
    }
  };

  return (
    <section className="py-12 bg-gray-50 relative">
      
      {/* Toast Notification แจ้งเตือนเมื่อกดเพิ่มสินค้า */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-black text-white px-6 py-3 rounded-xl shadow-2xl text-sm font-medium animate-bounce">
          {notification}
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* หัวข้อ Section */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">สินค้าแนะนำ</h2>
          <p className="mt-2 text-gray-600">เลือกชมสินค้าที่น่าสนใจของเราในเดือนนี้</p>
        </div>

        {/* ตะแกรง Grid แบบ 3 คอลัมน์ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {products.map((item) => (
            <div 
              key={item.id}
              className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-48 bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">{item.priceText}</span>
                <button 
                  onClick={() => handleAddToCart(item)}
                  className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors active:scale-95"
                >
                  เพิ่มลงตะกร้า
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}