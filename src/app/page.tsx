import React, { useState } from "react";
import dynamic from "next/dynamic";

const PANEL_TITLES = ["المحرر", "المعاينة", "الطرفية", "الشات/الذكاء الاصطناعي"];
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

export default function IDEDashboardMobile() {
  const [activePanel, setActivePanel] = useState("المحرر");
  const [showExplorer, setShowExplorer] = useState(false);
  const [code, setCode] = useState("// مرحبًا!\nconsole.log('Hello Same.new');");

  return (
    <main
      className="min-h-screen w-full bg-[#fafafa] flex flex-col items-stretch"
      style={{
        fontFamily: "Inter, Arial, sans-serif",
        maxWidth: 430,
        margin: "0 auto",
        paddingBottom: "60px", // space for bottom nav
      }}
    >
      {/* الشريط العلوي */}
      <header className="w-full pt-3 pb-2 px-4 flex items-center justify-between bg-white border-b border-[#d0d0d0]">
        <img
          src="https://ext.same-assets.com/628600378/3825259004.svg"
          alt="logo"
          className="h-8"
        />
        <button
          className="block sm:hidden px-2 py-1 rounded bg-[#F1F1F1] text-[#202020]"
          onClick={() => setShowExplorer((v) => !v)}
        >
          ☰
        </button>
      </header>
      {/* استكشاف الملفات كدرارو جانبي */}
      {showExplorer && (
        <aside
          className="fixed top-0 left-0 z-30 h-full w-4/5 max-w-xs bg-white shadow-lg border-r flex flex-col p-4 animate-slide-in"
          style={{
            animation: "slide-in .3s",
            minWidth: 220,
          }}
        >
          <div className="font-semibold mb-2 flex justify-between items-center">
            <span>الملفات</span>
            <button
              onClick={() => setShowExplorer(false)}
              className="text-2xl"
              aria-label="إغلاق"
            >
              ×
            </button>
          </div>
          <div className="text-xs text-[#7c7c7c] py-2">
            ملفات المشروع تظهر هنا
          </div>
        </aside>
      )}
      {/* محتوى الشاشة حسب التبويب */}
      <section className="flex-1 flex flex-col items-center justify-center">
        {activePanel === "المحرر" && (
          <div className="w-full flex flex-col items-stretch px-2" style={{ height: 240 }}>
            <MonacoEditor
              height="220px"
              language="javascript"
              value={code}
              theme="vs-light"
              options={{ fontSize: 14 }}
              onChange={value => setCode(value ?? code)}
            />
          </div>
        )}
        {activePanel === "المعاينة" && (
          <div className="w-full px-2 flex flex-col items-center min-h-[220px]">
            <div className="bg-white border rounded shadow p-5 flex items-center justify-center min-h-[200px] text-[#202020]">
              نافذة المعاينة (Preview) هنا
            </div>
          </div>
        )}
        {activePanel === "الطرفية" && (
          <div className="w-full px-2 flex flex-col items-center min-h-[220px]">
            <div className="bg-[#252525] rounded shadow p-3 border text-[#fafafa] font-mono w-full">
              نافذة الطرفية هنا
            </div>
          </div>
        )}
        {activePanel === "الشات/الذكاء الاصطناعي" && (
          <div className="w-full px-2 flex flex-col items-center min-h-[220px]">
            <div className="bg-[#fbfbfb] border border-[#d0d0d0] rounded shadow p-4 w-full text-[#202020]">
              شات الذكاء الاصطناعي هنا
            </div>
          </div>
        )}
      </section>
      {/* شريط تبويب سفلي للجوال فقط */}
      <nav
        className="flex w-full bg-white border-t border-[#d0d0d0] fixed bottom-0 left-0 z-20"
        style={{ maxWidth: 430, margin: "0 auto" }}
      >
        {PANEL_TITLES.map((title) => (
          <button
            key={title}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold ${
              activePanel === title
                ? "text-[#202020] border-t-2 border-[#202020] bg-[#f5f5f5]"
                : "text-[#989999]"
            }`}
            onClick={() => setActivePanel(title)}
          >
            {title}
          </button>
        ))}
      </nav>
      {/* تحريك الدوار الجانبي */}
      <style>{`
        @keyframes slide-in {
          from { transform: translateX(-100%); opacity: 0.5; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </main>
  );
}
