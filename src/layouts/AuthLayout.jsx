export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#e2f1ff] via-[#5ea7ea] to-[#1e439c] flex items-center justify-center p-4 overflow-hidden">
      
      {/* 1. إضاءة الزاوية العلوية اليسرى */}
      <div className="pointer-events-none absolute -top-36 -left-36 w-[650px] h-[650px] rounded-full bg-gradient-to-br from-white/75 to-[#bae0ff]/20 blur-md"></div>
      
      {/* 2. الدائرة السفلية اليسرى (قوس واضح وحافة ناعمة جداً) */}
      <div className="pointer-events-none absolute -bottom-44 -left-24 w-[620px] h-[620px] rounded-full bg-gradient-to-tr from-[#7cc4fa] via-[#68b5f6] to-[#8fd0ff]/60 blur-[2px]"></div>

      {/* 3. الدائرة العلوية اليمنى (عمق أزرق داكن مدمج) */}
      <div className="pointer-events-none absolute -top-28 -right-28 w-[680px] h-[680px] rounded-full bg-gradient-to-bl from-[#162d6b]/65 via-[#1d3b8b]/45 to-[#2b52b5]/10 blur-[3px]"></div>

      {/* 4. ظل خفيف في الزاوية السفلية اليمنى */}
      <div className="pointer-events-none absolute -bottom-36 -right-24 w-[550px] h-[550px] rounded-full bg-gradient-to-tl from-[#142557]/55 to-transparent blur-lg"></div>

      {/* محتوى البطاقة */}
      <div className="relative z-10 w-full max-w-md">
        {children}
      </div>

    </div>
  );
}