import { Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
});

export const metadata = {
  title: "ระบบจัดการสมาชิก",
  description: "ระบบจัดการสมาชิกด้วย Next.js และ Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className={`${prompt.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}