import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 font-sans" dir="rtl">
      {/*(Navbar)*/}
      <nav className="bg-white shadow-sm p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
            <span className="text-2xl font-bold text-blue-900">UniFlow</span>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="bg-blue-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-800 transition-colors"
          >
            تسجيل الدخول
          </button>
        </div>
      </nav>

      {/* القسم الرئيسي (Hero Section) */}
      <main className="container mx-auto px-4 py-20 flex flex-col items-center text-center">
        <h1 className="text-5xl font-extrabold text-blue-900 mb-6 leading-tight">
          بوابتك الرقمية لإنجاز <br />
          <span className="text-blue-600">معاملاتك الجامعية</span>
        </h1>
        <p className="text-xl text-gray-700 mb-10 max-w-2xl">
          منصة UniFlow توفر عليك الوقت والجهد. تقدم بطلباتك، تتبع معاملاتك، واستلم وثائقك بكل سهولة من أي مكان.
        </p>
        <button 
          onClick={() => navigate('/login')}
          className="bg-blue-600 text-white px-10 py-4 rounded-xl text-xl font-bold hover:bg-blue-700 transition-transform transform hover:scale-105 shadow-lg"
        >
          ابدأ الآن
        </button>
      </main>

      {/* قسم الميزات (Features) */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* ميزة 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">⏱️</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">توفير الوقت</h3>
            <p className="text-gray-600">لا داعي للانتظار في الطوابير، أنجز معاملاتك إلكترونياً.</p>
          </div>
          
          {/* ميزة 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔍</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">تتبع الطلبات</h3>
            <p className="text-gray-600">تابع حالة طلبك خطوة بخطوة حتى استلامه.</p>
          </div>

          {/* ميزة 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔔</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">إشعارات فورية</h3>
            <p className="text-gray-600">سنخبرك فوراً عندما يكون طلبك جاهزاً للاستلام.</p>
          </div>
        </div>
      </section>

      {/* تذييل الصفحة (Footer) */}
      <footer className="bg-blue-900 text-white text-center py-6 mt-12">
        <p>© {new Date().getFullYear()} UniFlow - كلية الهندسة المعلوماتية. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
}