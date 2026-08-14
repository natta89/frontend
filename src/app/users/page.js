"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";

const API_URL = "https://6a7e6fb43183f5fd884a14c2.mockapi.io/pet";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setIsError(true);
      await Swal.fire({ icon: "warning", title: "ไม่สามารถโหลดข้อมูลได้" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (id) => {
    console.log("Edit user id:", id);
  };

  const handleDelete = (id) => {
    console.log("Delete user id:", id);
  };

  if (isLoading) return <p className="p-6 text-center">กำลังโหลดข้อมูล...</p>;
  if (isError) return <p className="p-6 text-center text-red-500">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>;
  if (users.length === 0) return <p className="p-6 text-center">ยังไม่มีข้อมูลสมาชิกในระบบ</p>;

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
              <th className="p-3 border-b">Username</th>
              <th className="p-3 border-b text-center">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-3 text-center">{index + 1}</td>
                <td className="p-3">{user.firstname}</td>
                <td className="p-3">{user.lastname}</td>
                <td className="p-3">{user.username}</td>
                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() => handleEdit(user.id)}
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
              <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">@{user.username}</span>
            </div>
            <div className="text-lg font-semibold text-gray-800">
              {user.firstname} {user.lastname}
            </div>
            <div className="flex justify-end space-x-2 pt-2 border-t">
              <button
                onClick={() => handleEdit(user.id)}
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