"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, ArrowRight, Heart, Sparkles, ShieldCheck } from "lucide-react";
import swal from "sweetalert2";

const API_URL = "https://6a7e6fb43183f5fd884a14c2.mockapi.io/NextShop";

export default function FormRegister() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    last_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ตรวจสอบความปลอดภัยของรหัสผ่านแบบ Real-time
  const isPasswordValid = form.password.length >= 6;
  const isPasswordMatch = form.password === form.confirmPassword && form.confirmPassword !== "";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!navigator.onLine) {
      await swal.fire({
        icon: "error",
        title: "ไม่มีการเชื่อมต่ออินเทอร์เน็ต",
        text: "กรุณาตรวจสอบสัญญาณเน็ตของคุณแล้วลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#ef4444",
      });
      return;
    }

    if (!isPasswordValid) {
      swal.fire({ icon: "warning", title: "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร", confirmButtonColor: "#3b82f6" });
      return;
    }

    if (!isPasswordMatch) {
      swal.fire({ icon: "error", title: "รหัสผ่านไม่ตรงกัน", confirmButtonColor: "#ef4444" });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          last_name: form.last_name,
          email: form.email,
          password: form.password,
        }),
      });

      let result = {};
      try {
        result = await response.json();
      } catch (err) {
        result = { message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" };
      }

      if (response.ok || response.status === 201) {
        await swal.fire({
          icon: "success",
          title: "สมัครสมาชิกสำเร็จ!",
          text: "ยินดีต้อนรับเข้าสู่ครอบครัว NextShop เรียบร้อยแล้ว",
          confirmButtonText: "เข้าสู่ระบบ",
          confirmButtonColor: "#3b82f6",
        });
        router.push("/login");
      } else {
        await swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาด",
          text: result.message || "กรุณาลองใหม่อีกครั้งในภายหลัง",
          confirmButtonText: "ปิด",
          confirmButtonColor: "#ef4444",
        });
      }
    } catch (error) {
      await swal.fire({
        icon: "error",
        title: "เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ",
        text: "ไม่สามารถส่งข้อมูลไปยังระบบได้ในขณะนี้",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-blue-50 via-indigo-50/50 to-white flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl shadow-blue-500/5 border border-blue-100 overflow-hidden grid lg:grid-cols-12 my-auto">
        
        {/* ฝั่งซ้าย: ข้อมูลแบรนด์ (โทนสีฟ้า-น้ำเงิน) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 to-indigo-600 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-black/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold mb-6">
              <Sparkles size={14} /> NextShop Member
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-snug mb-4">
              เริ่มต้นประสบการณ์<br />ช้อปปิ้งออนไลน์กับเรา
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              สมัครสมาชิกวันนี้เพื่อรับสิทธิพิเศษ จัดการคำสั่งซื้อ และเลือกซื้อสินค้าดีไซน์ยอดเยี่ยมได้ตลอด 24 ชั่วโมง
            </p>
          </div>

          <div className="space-y-4 pt-8">
            <div className="flex items-center gap-3 text-sm text-blue-100">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <Heart size={16} className="fill-white" />
              </div>
              <span>คัดสรรสินค้าคุณภาพเพื่อคุณโดยเฉพาะ</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-blue-100">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={16} />
              </div>
              <span>ระบบรักษาความปลอดภัยข้อมูลส่วนตัวสูงสุด</span>
            </div>
          </div>
        </div>

        {/* ฝั่งขวา: ฟอร์มสมัครสมาชิก */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              สร้างบัญชีผู้ใช้ใหม่
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              กรอกข้อมูลด้านล่างเพื่อลงทะเบียนเข้าสู่ระบบ NextShop
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="ชื่อ"
                name="name"
                value={form.name}
                onChange={handleChange}
                icon={<User size={18} />}
                placeholder="ชื่อจริง"
              />
              <InputField
                label="นามสกุล"
                name="last_name"
                value={form.last_name}
                onChange={handleChange}
                icon={<User size={18} />}
                placeholder="นามสกุล"
              />
            </div>

            <InputField
              label="อีเมล"
              name="email"
              value={form.email}
              onChange={handleChange}
              icon={<Mail size={18} />}
              type="email"
              placeholder="example@email.com"
            />

            <InputField
              label="รหัสผ่าน"
              name="password"
              value={form.password}
              onChange={handleChange}
              icon={<Lock size={18} />}
              type="password"
              placeholder="••••••••"
            />

            <InputField
              label="ยืนยันรหัสผ่าน"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              icon={<Lock size={18} />}
              type="password"
              placeholder="••••••••"
            />

            {/* แสดงสถานะความปลอดภัยของรหัสผ่าน */}
            <div className="text-xs space-y-1 px-1">
              <p className={isPasswordValid ? "text-green-600 font-medium" : "text-red-500"}>
                {isPasswordValid ? "✓ รหัสผ่านมีความยาวอย่างน้อย 6 ตัวอักษร" : "✕ รหัสผ่านต้องอย่างน้อย 6 ตัวอักษร"}
              </p>
              <p className={isPasswordMatch ? "text-green-600 font-medium" : "text-red-500"}>
                {isPasswordMatch ? "✓ รหัสผ่านตรงกัน" : "✕ รหัสผ่านยังไม่ตรงกัน"}
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading || !isPasswordValid || !isPasswordMatch}
              className="w-full mt-4 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  สมัครสมาชิก <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            มีบัญชีอยู่แล้ว? <a href="/login" className="text-blue-600 font-bold hover:underline">เข้าสู่ระบบที่นี่</a>
          </p>
        </div>

      </div>
    </div>
  );
}

const InputField = ({ label, name, value, onChange, icon, type = "text", placeholder }) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
      {label}
    </label>
    <div className="relative flex items-center">
      <div className="absolute left-4 text-gray-400">{icon}</div>
      <input
        required
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:bg-white transition-all duration-200"
      />
    </div>
  </div>
);