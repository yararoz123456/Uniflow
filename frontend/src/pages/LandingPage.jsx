import { useNavigate } from 'react-router-dom';
import NavbarLanding from '../components/Navbar/NavbarLanding';
import Footer from '../components/Footer/Footer';

export default function LandingPage() {
  const navigate = useNavigate();
  const features = [
    {
      id: 1,
      icon: '⏱️',
      title: "توفير الوقت",
      body: "لا داعي للانتظار في الطوابير، أنجز معاملاتك إلكترونياً"
    },
    {
      id: 2,
      icon: '🔍',
      title: "تتبع الطلبات",
      body: "تابع حالة طلبك خطوة بخطوة حتى استلامه."
    },
    {
      id: 3,
      icon: '🔔',
      title: "إشعارات فورية",
      body: "سنخبرك فوراً عندما يكون طلبك جاهزاً للاستلام"
    }

  ]
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 font-sans" dir="rtl">
      {/*(Navbar)*/}
      <NavbarLanding />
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
        <h1></h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {
            features.map((feature) => {
             return <div key={feature.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.body}</p>
              </div>
            })
          }
        </div>
      </section>

      {/* تذييل الصفحة (Footer) */}
      <Footer />
    </div>
  );
}