"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

const API_URL = "https://6a7e6fb43183f5fd884a14c2.mockapi.io/NextShop";

export default function UsersPage() {
  const router = useRouter();
  
  // 1. กำหนด state เช็ค login
  const [isAuth, setIsAuth] = useState(false);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  // 2. ตรวจสอบสิทธิ์ตอนโหลดหน้าเว็บ
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login"); // ถ้าไม่มี token ดีดกลับไปหน้า Login
      return;
    }
    setIsAuth(true); // ถ้ามีผ่าน อนุญาตให้โหลดข้อมูล
    fetchUsers();
  }, [router]);

  const fetchUsers = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data = await response.json();
      
      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setIsError(true);
      Swal.fire({ 
        icon: "error", 
        title: "ไม่สามารถโหลดข้อมูลได้", 
        text: "กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตหรือ API" 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "คุณแน่ใจหรือไม่?",
      text: "ต้องการลบข้อมูลนี้ใช่ไหม",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "ใช่, ลบเลย",
      cancelButtonText: "ยกเลิก"
    });

    if (result.isConfirmed) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) throw new Error("ไม่สามารถลบข้อมูลได้");

        setUsers(users.filter((user) => user.id !== id));
        Swal.fire("สำเร็จ!", "ลบข้อมูลเรียบร้อยแล้ว", "success");
      } catch (error) {
        console.error("Delete error:", error);
        Swal.fire("เกิดข้อผิดพลาด", "ไม่สามารถลบข้อมูลได้ในขณะนี้", "error");
      }
    }
  };

  // 3. เช็คค่า login ถ้ายังไม่ผ่าน ให้หน้าจอว่างไว้ก่อน
  if (!isAuth) return null;

  if (isLoading) {
    return <p className="p-6 text-center text-gray-500">กำลังโหลดข้อมูล...</p>;
  }

  if (isError) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-500 mb-4">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>
        <button 
          onClick={fetchUsers} 
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          ลองใหม่อีกครั้ง
        </button>
      </div>
    );
  }

  if (users.length === 0) {
    return <p className="p-6 text-center text-gray-500">ยังไม่มีข้อมูลสมาชิกในระบบ</p>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">รายชื่อสมาชิก</h1>

      {/* ตารางสำหรับจอกว้าง (Desktop) */}
      <div className="hidden md:block overflow-x-auto shadow-md rounded-lg">
        <table className="w-full border-collapse bg-white">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-700">
              <th className="p-3 border-b text-center">ลำดับ</th>
              <th className="p-3 border-b">ชื่อ</th>
              <th className="p-3 border-b">นามสกุล</th>
              <th className="p-3 border-b">Email</th>
              <th className="p-3 border-b text-center">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-3 text-center">{index + 1}</td>
                <td className="p-3">{user.firstName || user.name || "-"}</td>
                <td className="p-3">{user.lastName || user.last_name || "-"}</td>
                <td className="p-3">{user.email || "-"}</td>
                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() => router.push(`/users/edit/${user.id}`)}
                    className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 rounded text-sm font-medium transition"
                  >
                    แก้ไข
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm font-medium transition"
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* การ์ดสำหรับจอมือถือ (Mobile) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {users.map((user, index) => (
          <div key={user.id} className="bg-white p-4 rounded-lg shadow border space-y-2">
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>ลำดับที่ {index + 1}</span>
              <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">{user.email || "no-email"}</span>
            </div>
            <div className="text-lg font-semibold text-gray-800">
              {user.firstName || user.name || "ไม่มีชื่อ"} {user.lastName || user.last_name || ""}
            </div>
            <div className="flex justify-end space-x-2 pt-2 border-t">
              <button
                onClick={() => router.push(`/users/edit/${user.id}`)}
                className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 rounded text-sm font-medium transition"
              >
                แก้ไข
              </button>
              <button
                onClick={() => handleDelete(user.id)}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm font-medium transition"
              >
                ลบ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}