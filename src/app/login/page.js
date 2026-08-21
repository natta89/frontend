"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import Swal from "sweetalert2";

const API_URL = "https://6a7e6fb43183f5fd884a14c2.mockapi.io/NextShop";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    txt_username: "",
    txt_password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.txt_username.trim() || !form.txt_password.trim()) {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอก Username และ Password",
        confirmButtonColor: "#3b82f6",
      });
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้");
      
      const users = await response.json();

      const matchedUser = users.find(
        (u) =>
          (u.email === form.txt_username || u.username === form.txt_username) &&
          u.password === form.txt_password
      );

      if (matchedUser) {
        const userData = {
          id: matchedUser.id,
          firstName: matchedUser.firstName || matchedUser.name || "User",
          lastName: matchedUser.lastName || matchedUser.last_name || "",
          email: matchedUser.email || matchedUser.username,
        };

        // 1. สร้าง Token จำลองขึ้นมาสำหรับไอดีนี้โดยเฉพาะ
        const fakeToken = `nextshop-token-${matchedUser.id}-${Date.now()}`;

        // 2. บันทึก token และ user ลงใน localStorage
        localStorage.setItem("token", fakeToken);
        localStorage.setItem("user", JSON.stringify(userData));

        await Swal.fire({
          icon: "success",
          title: "เข้าสู่ระบบสำเร็จ",
          text: "ยินดีต้อนรับกลับสู่ NextShop",
          timer: 1200,
          showConfirmButton: false,
        });

        // 3. เด้งกลับไปที่หน้าแรกและรีเฟรชสถานะ
        router.push("/");
        router.refresh();
        return;
      } else {
        await Swal.fire({
          icon: "error",
          title: "เข้าสู่ระบบไม่สำเร็จ",
          text: "Username หรือรหัสผ่านไม่ถูกต้อง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#3b82f6",
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      await Swal.fire({
        icon: "warning",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#3b82f6",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-blue-50 via-indigo-50/50 to-white flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl shadow-blue-500/5 border border-blue-100 overflow-hidden grid lg:grid-cols-12 my-auto">
        
        {/* ฝั่งซ้าย: ข้อมูลต้อนรับแบรนด์ (โทนสีฟ้า-น้ำเงิน) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 to-indigo-600 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-black/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold mb-6">
              <Sparkles size={14} /> Welcome Back
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-snug mb-4">
              ยินดีต้อนรับ<br />กลับสู่ NextShop
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              เข้าสู่ระบบเพื่อจัดการคำสั่งซื้อ ตรวจสอบสถานะสินค้า และรับสิทธิพิเศษมากมายที่คุณพลาดไม่ได้
            </p>
          </div>

          <div className="space-y-4 pt-8">
            <div className="flex items-center gap-3 text-sm text-blue-100">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={16} />
              </div>
              <span>ระบบเข้าสู่ระบบที่ปลอดภัยและรวดเร็ว</span>
            </div>
          </div>
        </div>

        {/* ฝั่งขวา: ฟอร์ม Login */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              เข้าสู่ระบบ
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              กรอกข้อมูลบัญชีผู้ใช้ของคุณเพื่อดำเนินการต่อ
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Username / Email
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-4 text-gray-400">
                  <Mail size={18} />
                </div>
                <input
                  type="text"
                  name="txt_username"
                  value={form.txt_username}
                  onChange={handleChange}
                  autoComplete="username"
                  placeholder="username หรือ email"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:bg-white transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Password
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-4 text-gray-400">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  name="txt_password"
                  value={form.txt_password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 focus:bg-white transition-all duration-200"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-4 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  เข้าสู่ระบบ <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            ยังไม่มีบัญชีใช่ไหม?{" "}
            <button
              type="button"
              onClick={() => router.push("/register/register")}
              className="text-blue-600 font-bold hover:underline"
            >
              สมัครสมาชิกที่นี่
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}