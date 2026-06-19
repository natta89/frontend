import { Prompt, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300"],
  variable: "--font-prompt",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Register App",
  description: "Next.js Register Form",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${prompt.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* เพิ่ม prompt.className เข้าไปใน body เพื่อให้ใช้ฟอนต์ Prompt เป็นหลัก */}
      <body className={`${prompt.className} min-h-full flex flex-col bg-gray-100`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}