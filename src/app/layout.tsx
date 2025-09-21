import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio TCAS69 — ระบบจัดการ Portfolio",
  description: "ระบบจัดการ Portfolio สำหรับสมัครเข้าศึกษาต่อ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="bg-gradient-to-br from-green-50 to-white font-sans">
        <style>{`
          body { outline: none; }
          .nav-link {
            color: #1a4d2e;
            font-weight: 500;
            transition: all 0.3s;
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
          }
          .nav-link:hover {
            background-color: #e8f5e9;
            color: #2e8b57;
          }
          .btn-primary {
            background: #1a4d2e;
            color: #ffffff;
            font-weight: 600;
            border-radius: 999px;
            padding: 0.75rem 2rem;
            transition: all 0.3s;
            border: 2px solid transparent;
          }
          .btn-primary:hover {
            background: #ffffff;
            color: #1a4d2e;
            border: 2px solid #1a4d2e;
          }
        `}</style>

        <div className="min-h-screen flex flex-col">
          <header className="bg-white/80 backdrop-blur-md border-b border-green-100 sticky top-0 z-10">
            <nav className="max-w-8xl mx-auto px-6">
              <div className="flex items-center justify-between h-20">
                <Link href="/" className="flex items-center space-x-3">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-green-700 to-green-500 flex items-center justify-center shadow-lg">
                    <img
                      src="/image/images.png"
                      alt="TCAS69"
                      className="h-12 w-12 object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-[#1a4d2e]">
                      Portfolio TCAS69
                    </span>
                    <span className="text-sm text-green-600">
                      ระบบจัดการ Portfolio สำหรับสมัครเข้าศึกษาต่อ
                    </span>
                  </div>
                </Link>

                <div className="flex items-center space-x-8">
                  <Link href="/" className="nav-link text-base">
                    หน้าหลัก
                  </Link>
                  <Link href="/students" className="nav-link text-base">
                    รายชื่อนักศึกษา
                  </Link>
                  <Link href="/login" className="btn-primary text-base">
                    เข้าสู่ระบบ
                  </Link>
                </div>
              </div>
            </nav>
          </header>

          <main className="flex-1 py-8 px-6">
            <div className="max-w-8xl mx-auto bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl p-8 border border-green-100">
              {children}
            </div>
          </main>

          <footer className="bg-gradient-to-r from-[#1a4d2e] to-[#2e8b57] text-white py-10 mt-auto">
            <div className="max-w-8xl mx-auto px-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                    <img
                      src="/image/images.png"
                      alt="TCAS69"
                      className="h-8 w-8 object-contain opacity-90"
                    />
                  </div>
                  <span className="font-medium">Portfolio TCAS69</span>
                </div>
                <p className="text-sm opacity-90">
                  © {new Date().getFullYear()} พัฒนาเพื่อการศึกษา
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
