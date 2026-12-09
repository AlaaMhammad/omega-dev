import { useState } from 'react';

interface LandingPageProps {
  onLogin: () => void;
  onNavigate: (page: 'blog' | 'contact') => void;
}

export function LandingPage({ onLogin, onNavigate }: LandingPageProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'محمد العتيبي',
      role: 'طالب ثانوي',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تحسنت درجاتي في الرياضيات بشكل ملحوظ بفضل Omega Dev. المعلمون محترفون والمنصة سهلة الاستخدام!'
    },
    {
      name: 'سارة القحطاني',
      role: 'طالبة جامعية',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تعلمت البرمجة من الصفر مع Omega Dev. الشرح واضح والأمثلة العملية ساعدتني كثيراً!'
    },
    {
      name: 'عبدالله السالم',
      role: 'طالب متوسط',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أفضل منصة تعليمية! الأسعار ممتازة والمواعيد مرنة تناسب جدولي الدراسي.'
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl w-12 h-12 flex items-center justify-center">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <h1 className="text-gray-800 text-xl">Omega Dev</h1>
                <p className="text-xs text-gray-600">منصتك التعليمية</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-indigo-600 transition-colors">المميزات</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-indigo-600 transition-colors">آراء العملاء</button>
              <button onClick={() => scrollToSection('download')} className="text-gray-700 hover:text-indigo-600 transition-colors">التحميل</button>
              <button onClick={() => onNavigate('blog')} className="text-gray-700 hover:text-indigo-600 transition-colors">المدونة</button>
              <button onClick={() => onNavigate('contact')} className="text-gray-700 hover:text-indigo-600 transition-colors">تواصل معنا</button>
              <button
                onClick={onLogin}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md"
              >
                تسجيل الدخول
              </button>
            </div>
            <button 
              onClick={onLogin}
              className="md:hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              دخول
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-indigo-50 -z-10"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-right">
              <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm mb-6">
                🚀 منصة التعليم الذكية
              </div>
              <h1 className="text-5xl md:text-6xl mb-6 text-gray-900">
                استثمر في
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> مستقبلك </span>
                التعليمي
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احجز معلمك الخصوصي الآن في الرياضيات، البرمجة، الفيزياء، الكيمياء واللغة الإنجليزية. تعلم مع أفضل المعلمين في المملكة!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button
                  onClick={onLogin}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl text-lg"
                >
                  ابدأ التعلم الآن 📚
                </button>
                <button
                  onClick={() => scrollToSection('download')}
                  className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-xl hover:bg-indigo-50 transition-all text-lg"
                >
                  حمّل التطبيق
                </button>
              </div>
              <div className="flex items-center gap-8 mt-8 justify-center md:justify-start">
                <div>
                  <p className="text-3xl text-gray-900">1000+</p>
                  <p className="text-sm text-gray-600">طالب نشط</p>
                </div>
                <div>
                  <p className="text-3xl text-gray-900">150+</p>
                  <p className="text-sm text-gray-600">معلم محترف</p>
                </div>
                <div>
                  <p className="text-3xl text-gray-900">4.9</p>
                  <p className="text-sm text-gray-600">تقييم العملاء</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-200">
                <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 mb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center text-3xl shadow-md">
                      💻
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium">درس برمجة Python</p>
                      <p className="text-sm text-gray-600">مع أ. خالد التقني</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="text-gray-600">📅 الأحد 15 ديسمبر</span>
                      <span className="text-gray-600">⏰ 6:00 مساءً</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full" style={{width: '65%'}}></div>
                    </div>
                    <p className="text-xs text-gray-500">باقي 3 أيام</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { icon: '🔢', subject: 'رياضيات', level: 'ثالث ثانوي', color: 'blue' },
                    { icon: '⚛️', subject: 'فيزياء', level: 'ثاني ثانوي', color: 'green' },
                    { icon: '🗣️', subject: 'إنجليزي', level: 'متوسط', color: 'cyan' }
                  ].map((item, i) => (
                    <div key={i} className={`bg-${item.color}-50 border border-${item.color}-200 rounded-xl p-4 flex items-center gap-3`}>
                      <span className="text-3xl">{item.icon}</span>
                      <div className="flex-1">
                        <p className="text-gray-800 text-sm font-medium">{item.subject}</p>
                        <p className="text-xs text-gray-600">{item.level}</p>
                      </div>
                      <span className="bg-white px-3 py-1 rounded-lg text-xs text-gray-700 shadow-sm">4 حصص</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">لماذا Omega Dev؟</h2>
            <p className="text-xl text-gray-600">منصة متكاملة لتحقيق أهدافك التعليمية</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '👨‍🏫',
                title: 'معلمون محترفون',
                description: 'أفضل المعلمين المعتمدين بخبرات أكاديمية عالية ومؤهلات متميزة',
                gradient: 'from-blue-500 to-indigo-600'
              },
              {
                icon: '📱',
                title: 'منصة سهلة الاستخدام',
                description: 'واجهة بسيطة وسلسة تجعل حجز الدروس أمراً في غاية السهولة',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                icon: '⏰',
                title: 'مرونة كاملة',
                description: 'اختر الوقت والمكان المناسب لك مع إمكانية الدروس الحضورية أو الأونلاين',
                gradient: 'from-green-500 to-emerald-600'
              },
              {
                icon: '💰',
                title: 'أسعار تنافسية',
                description: 'أسعار مناسبة وشفافة دون رسوم خفية مع خصومات على الباقات الشهرية',
                gradient: 'from-orange-500 to-red-600'
              },
              {
                icon: '📊',
                title: 'متابعة مستمرة',
                description: 'تقارير دورية عن تقدمك الدراسي ومتابعة شاملة لأدائك',
                gradient: 'from-cyan-500 to-blue-600'
              },
              {
                icon: '🎓',
                title: 'نتائج مضمونة',
                description: 'أساليب تدريس حديثة ومثبتة الفعالية لتحقيق أفضل النتائج',
                gradient: 'from-violet-500 to-purple-600'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all group">
                <div className={`bg-gradient-to-br ${feature.gradient} rounded-2xl w-16 h-16 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-br from-indigo-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">ماذا يقول عملاؤنا</h2>
            <p className="text-xl text-gray-600">قصص نجاح حقيقية من طلابنا</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-200">
              <div className="flex flex-col md:flex-row items-center gap-8 mb-6">
                <img
                  src={testimonials[activeTestimonial].image}
                  alt={testimonials[activeTestimonial].name}
                  className="w-24 h-24 rounded-full border-4 border-indigo-200 shadow-lg"
                />
                <div className="text-center md:text-right flex-1">
                  <h4 className="text-2xl text-gray-900 mb-2">{testimonials[activeTestimonial].name}</h4>
                  <p className="text-gray-600 mb-3">{testimonials[activeTestimonial].role}</p>
                  <div className="flex gap-1 justify-center md:justify-start">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed mb-8 text-center md:text-right">
                "{testimonials[activeTestimonial].text}"
              </p>
              <div className="flex justify-center gap-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === activeTestimonial ? 'w-12 bg-indigo-600' : 'w-2 bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 rounded-3xl p-12 md:p-16 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mb-48"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl text-white mb-6">حمّل التطبيق الآن</h2>
              <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
                ابدأ رحلتك التعليمية اليوم واحصل على أفضل تجربة تعليمية على هاتفك الذكي
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <button className="bg-white text-gray-900 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all shadow-lg flex items-center justify-center gap-3 text-lg">
                  <span className="text-3xl">📱</span>
                  <div className="text-right">
                    <p className="text-xs text-gray-600">متاح على</p>
                    <p className="font-medium">App Store</p>
                  </div>
                </button>
                <button className="bg-white text-gray-900 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all shadow-lg flex items-center justify-center gap-3 text-lg">
                  <span className="text-3xl">🤖</span>
                  <div className="text-right">
                    <p className="text-xs text-gray-600">متاح على</p>
                    <p className="font-medium">Google Play</p>
                  </div>
                </button>
              </div>
              <p className="text-white/80 text-sm">
                أو <button onClick={onLogin} className="underline hover:text-white">استخدم النسخة الإلكترونية</button> مباشرة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl w-12 h-12 flex items-center justify-center">
                  <span className="text-2xl">🎓</span>
                </div>
                <h3 className="text-xl">Omega Dev</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                منصتك التعليمية لمستقبل مشرق. نربط الطلاب بأفضل المعلمين في المملكة.
              </p>
            </div>
            <div>
              <h4 className="text-lg mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">المميزات</button></li>
                <li><button onClick={() => scrollToSection('testimonials')} className="hover:text-white transition-colors">آراء العملاء</button></li>
                <li><button onClick={() => onNavigate('blog')} className="hover:text-white transition-colors">المدونة</button></li>
                <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">تواصل معنا</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg mb-4">المواد الدراسية</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>🔢 رياضيات</li>
                <li>💻 برمجة</li>
                <li>⚛️ فيزياء</li>
                <li>🧪 كيمياء</li>
                <li>🗣️ لغة إنجليزية</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg mb-4">تواصل معنا</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <span>📧</span>
                  <a href="mailto:info@omegadev.shop" className="hover:text-white transition-colors">info@omegadev.shop</a>
                </li>
                <li className="flex items-center gap-2">
                  <span>🌐</span>
                  <a href="https://omegadev.shop" className="hover:text-white transition-colors">omegadev.shop</a>
                </li>
              </ul>
              <div className="mt-4">
                <p className="text-xs text-gray-500 mb-2">بدعم تقني من</p>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  Hoska Dev 🚀
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 Omega Dev. جميع الحقوق محفوظة.</p>
            <p className="mt-2">
              تطوير وتصميم بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 transition-colors">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
