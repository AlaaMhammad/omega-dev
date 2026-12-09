import { useState } from 'react';

interface ContactProps {
  onBack: () => void;
}

export function Contact({ onBack }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // في التطبيق الحقيقي، سنرسل البيانات إلى الخادم
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 pt-20 pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>العودة للموقع</span>
          </button>
          <h1 className="text-5xl text-white mb-6">تواصل معنا</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            نحن هنا للإجابة على استفساراتك ومساعدتك في بدء رحلتك التعليمية
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-20 pb-20">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Contact Cards */}
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📧</span>
            </div>
            <h3 className="text-xl text-gray-900 mb-3">البريد الإلكتروني</h3>
            <a href="mailto:info@omegadev.shop" className="text-indigo-600 hover:text-indigo-700 transition-colors">
              info@omegadev.shop
            </a>
            <p className="text-sm text-gray-600 mt-2">نرد خلال 24 ساعة</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📱</span>
            </div>
            <h3 className="text-xl text-gray-900 mb-3">الهاتف</h3>
            <a href="tel:+966500000000" className="text-indigo-600 hover:text-indigo-700 transition-colors">
              +966 50 000 0000
            </a>
            <p className="text-sm text-gray-600 mt-2">السبت - الخميس: 8ص - 10م</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🌐</span>
            </div>
            <h3 className="text-xl text-gray-900 mb-3">الموقع الإلكتروني</h3>
            <a href="https://omegadev.shop" className="text-indigo-600 hover:text-indigo-700 transition-colors">
              omegadev.shop
            </a>
            <p className="text-sm text-gray-600 mt-2">متاح 24/7</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl text-gray-900 mb-6">أرسل لنا رسالة</h2>
            
            {submitted && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3">
                <span className="text-3xl">✅</span>
                <p className="text-green-700">تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">الاسم الكامل *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="أدخل اسمك"
                  className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+966 5X XXX XXXX"
                  className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">الموضوع *</label>
                <select
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none transition-colors"
                >
                  <option value="">اختر الموضوع</option>
                  <option value="booking">استفسار عن الحجز</option>
                  <option value="pricing">الأسعار والباقات</option>
                  <option value="technical">مشكلة تقنية</option>
                  <option value="partnership">فرص الشراكة</option>
                  <option value="other">أخرى</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">الرسالة *</label>
                <textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="اكتب رسالتك هنا..."
                  className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none resize-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl py-4 transition-all shadow-md hover:shadow-lg"
              >
                إرسال الرسالة
              </button>
            </form>
          </div>

          {/* Additional Info */}
          <div className="space-y-8">
            {/* FAQ */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl text-gray-900 mb-6">الأسئلة الشائعة</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-gray-800 font-medium mb-2">كم تستغرق مدة الحصة؟</h4>
                  <p className="text-gray-600 text-sm">يمكنك اختيار مدة الحصة بين ساعة، ساعة ونصف، أو ساعتين حسب احتياجاتك.</p>
                </div>
                <div>
                  <h4 className="text-gray-800 font-medium mb-2">هل يمكنني إلغاء الحجز؟</h4>
                  <p className="text-gray-600 text-sm">نعم، يمكنك الإلغاء قبل 24 ساعة من موعد الحصة دون أي رسوم.</p>
                </div>
                <div>
                  <h4 className="text-gray-800 font-medium mb-2">كيف يتم الدفع؟</h4>
                  <p className="text-gray-600 text-sm">حالياً الدفع نقداً للمعلم بعد كل حصة. قريباً سنوفر الدفع الإلكتروني.</p>
                </div>
              </div>
            </div>

            {/* Hoska Dev Card */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white shadow-lg">
              <div className="mb-6">
                <span className="text-4xl mb-4 block">🚀</span>
                <h3 className="text-xl mb-3">بدعم تقني من Hoska Dev</h3>
                <p className="text-gray-300 text-sm mb-6">
                  تم تطوير منصة Omega Dev بواسطة فريق Hoska Dev المتخصص في بناء الحلول البرمجية المبتكرة والتطبيقات الذكية.
                </p>
              </div>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-gray-900 px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors font-medium"
              >
                زيارة Hoska Dev
              </a>
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-sm text-gray-400 mb-3">تابعنا على وسائل التواصل:</p>
                <div className="flex gap-3">
                  <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center transition-colors">
                    🐦
                  </a>
                  <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center transition-colors">
                    💼
                  </a>
                  <a href="https://github.com/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center transition-colors">
                    👨‍💻
                  </a>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
                <span>📍</span>
                <span>موقعنا</span>
              </h3>
              <p className="text-gray-700 mb-2">المملكة العربية السعودية</p>
              <p className="text-gray-600 text-sm">الرياض - حي العليا</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
