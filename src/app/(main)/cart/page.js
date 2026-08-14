"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  // โหลดข้อมูลสินค้าจาก localStorage เมื่อ component โหลดครั้งแรก
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(savedCart);
  }, []);

  // ฟังก์ชันอัปเดตข้อมูลทั้งใน State และ localStorage
  const updateCartStorage = (newItems) => {
    setCartItems(newItems);
    localStorage.setItem('cart', JSON.stringify(newItems));
  };

  // ฟังก์ชันเพิ่มจำนวนสินค้า
  const increaseQuantity = (id) => {
    const updatedItems = cartItems.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCartStorage(updatedItems);
  };

  // ฟังก์ชันลดจำนวนสินค้า
  const decreaseQuantity = (id) => {
    const updatedItems = cartItems.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    updateCartStorage(updatedItems);
  };

  // ฟังก์ชันลบสินค้าออกจากตะกร้า
  const removeItem = (id) => {
    const updatedItems = cartItems.filter(item => item.id !== id);
    updateCartStorage(updatedItems);
  };

  // คำนวณราคารวมอัตโนมัติ
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = cartItems.length > 0 ? 50 : 0;
  const total = subtotal > 0 ? subtotal + shipping : 0;

  return (
    <div className="bg-gray-50 min-h-screen py-12 text-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* หัวข้อหน้า Cart */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">ตะกร้าสินค้าของคุณ</h1>
          <p className="text-sm text-gray-500 mt-1">คุณมีสินค้า {cartItems.length} รายการในตะกร้า</p>
        </div>

        {cartItems.length === 0 ? (
          // กรณีตะกร้าว่างเปล่า
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <div className="text-5xl mb-4">🛒</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">ตะกร้าสินค้าของคุณว่างเปล่า</h2>
            <p className="text-sm text-gray-500 mb-6">ยังไม่มีสินค้าในตะกร้า ลองเลือกชมสินค้าแนะนำของเราก่อนได้เลยครับ</p>
            <Link 
              href="/" 
              className="inline-block px-6 py-3 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors"
            >
              เลือกซื้อสินค้า
            </Link>
          </div>
        ) : (
          // กรณีมีสินค้าในตะกร้า
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* ฝั่งซ้าย: รายการสินค้าในตะกร้า */}
            <div className="lg:col-span-8 space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id}
                  className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <div className="relative w-20 h-20 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm font-bold text-blue-600 mt-1">฿{item.price.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto space-x-6 border-t sm:border-t-0 pt-4 sm:pt-0">
                    {/* ปุ่มเพิ่ม-ลดจำนวน */}
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                      <button 
                        onClick={() => decreaseQuantity(item.id)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-200 transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => increaseQuantity(item.id)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-200 transition-colors"
                      >
                        +
                      </button>
                    </div>

                    {/* ราคารวมต่อชิ้น */}
                    <span className="text-base font-bold text-gray-900 w-24 text-right">
                      ฿{(item.price * item.quantity).toLocaleString()}
                    </span>

                    {/* ปุ่มลบสินค้าจริง */}
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors text-lg p-1"
                      title="ลบสินค้า"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* ฝั่งขวา: สรุปคำสั่งซื้อ (Order Summary) */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 sticky top-28">
              <h2 className="text-xl font-bold text-gray-900 mb-6">สรุปคำสั่งซื้อ</h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>ยอดรวมสินค้า</span>
                  <span>฿{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>ค่าจัดส่ง</span>
                  <span>฿{shipping}</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between text-base font-bold text-gray-900">
                  <span>ยอดชำระสุทธิ</span>
                  <span className="text-blue-600 text-xl">฿{total.toLocaleString()}</span>
                </div>
              </div>

              <button className="w-full mt-8 py-4 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-all shadow-md">
                ดำเนินการชำระเงิน
              </button>

              <div className="mt-6 text-center">
                <Link 
                  href="/" 
                  className="text-xs font-medium text-gray-500 hover:text-blue-600 transition-colors"
                >
                  ← เลือกซื้อสินค้าเพิ่มเติม
                </Link>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}