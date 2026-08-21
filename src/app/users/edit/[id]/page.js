"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";

const API_URL = "https://6a7e6fb43183f5fd884a14c2.mockapi.io/NextShop";

export default function FormEdit() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [form, setForm] = useState({
    name: "",
    last_name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (id) {
      fetchUser();
    }
  }, [id]);

  const fetchUser = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(`${API_URL}/${id}`);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data = await response.json();

      // ดึงข้อมูลโดยเลือกจาก firstName / lastName เป็นหลัก (ถ้าไม่มีค่อยเอา name / last_name)
      setForm({
        name: data.firstName || data.name || "",
        last_name: data.lastName || data.last_name || "",
        email: data.email || "",
        password: "", 
      });
    } catch (error) {
      console.error("Fetch user error:", error);
      setIsError(true);
      await Swal.fire({ icon: "warning", title: "ไม่สามารถโหลดข้อมูลได้" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!form.name.trim()) {
      Swal.fire({ icon: "warning", title: "กรุณาระบุชื่อ" });
      return false;
    }
    if (!form.last_name.trim()) {
      Swal.fire({ icon: "warning", title: "กรุณาระบุนามสกุล" });
      return false;
    }
    if (!form.email.trim()) {
      Swal.fire({ icon: "warning", title: "กรุณาระบุ Email" });
      return false;
    }
    return true;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setIsSaving(true);
      // ส่งข้อมูลไปอัปเดตทั้งฟิลด์ใหม่และฟิลด์เก่า เพื่อให้ข้อมูลใน MockAPI ตรงกันทุกรูปแบบ
      const payload = {
        firstName: form.name,
        lastName: form.last_name,
        name: form.name,
        last_name: form.last_name,
        email: form.email,
      };
      if (form.password) {
        payload.password = form.password;
      }

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        await Swal.fire({
          icon: "success",
          title: "บันทึกสำเร็จ!",
          text: "ปรับปรุงข้อมูลผู้ใช้เรียบร้อยแล้ว",
        });
        router.push("/users"); 
        return;
      } else {
        Swal.fire({ icon: "error", title: "บันทึกไม่สำเร็จ", text: result.message || "เกิดข้อผิดพลาด" });
      }
    } catch (error) {
      Swal.fire({ icon: "error", title: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้" });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <p className="p-6 text-center">กำลังโหลดข้อมูล...</p>;
  if (isError) return <p className="p-6 text-center text-red-500">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md border">
        <div className="border-b px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-800">แก้ไขข้อมูลสมาชิก #{id}</h1>
        </div>

        <form onSubmit={handleUpdate} className="p-6 space-y-5">
          <div>
            <label className="text-black block mb-1">กรุณาระบุชื่อ</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border text-black border-black rounded-md px-4 py-2"
            />
          </div>

          <div>
            <label className="text-black block mb-1">กรุณาระบุนามสกุล</label>
            <input
              type="text"
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              className="w-full border text-black border-black rounded-md px-4 py-2"
            />
          </div>

          <div>
            <label className="text-black block mb-1">Email</label>
            <input
              type="text"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border text-black border-black rounded-md px-4 py-2"
            />
          </div>

          <div>
            <label className="text-black block mb-1">
              Password <span className="text-sm text-gray-500">(เว้นว่างไว้ถ้าไม่ต้องการเปลี่ยน)</span>
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border text-black border-black rounded-md px-4 py-2"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {isSaving ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/users")}
              className="px-5 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
            >
              ยกเลิก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}