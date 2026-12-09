import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز مدرس خصوصي؟',
      answer: 'يمكنك اختيار المادة الدراسية من قائمة المواد المتاحة، ثم ملء نموذج الحجز بتفاصيل الحصص المطلوبة والمواعيد المناسبة.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نوفر الدفع نقداً للمعلم بعد كل حصة دراسية. نعمل على إضافة طرق دفع إلكترونية قريباً.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل موعد الحصة؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل موعد الحصة قبل 24 ساعة من الموعد المحدد دون أي رسوم.'
    },
    {
      question: 'كيف أضمن جودة المعلم؟',
      answer: 'جميع معلمينا معتمدون وذوو خبرة أكاديمية عالية. نقوم بفحص شامل لكل معلم قبل انضمامه للمنصة.'
    },
    {
      question: 'هل الدروس حضورية أم أونلاين؟',
      answer: 'نوفر كلا الخيارين. يمكنك اختيار الدروس الحضورية في منزلك أو الدروس الأونلاين حسب تفضيلاتك.'
    },
    {
      question: 'كم عدد الحصص الموصى بها شهرياً؟',
      answer: 'يعتمد ذلك على مستوى الطالب والأهداف المرجوة. عموماً ننصح بـ 8-12 حصة شهرياً للحصول على أفضل النتائج.'
    },
    {
      question: 'هل يمكنني تغيير المعلم؟',
      answer: 'نعم، إذا لم تكن راضياً عن المعلم، يمكنك طلب تغييره في أي وقت من خلال قسم الإعدادات.'
    },
    {
      question: 'كيف يتم احتساب الأسعار؟',
      answer: 'تحتسب الأسعار بناءً على المادة الدراسية، عدد الحصص، ومدة كل حصة. يضاف 15% ضريبة قيمة مضافة للسعر النهائي.'
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      {/* Support Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-white shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl w-14 h-14 flex items-center justify-center flex-shrink-0">
            <span className="text-3xl">💬</span>
          </div>
          <div>
            <h3 className="text-white mb-2">تحتاج مساعدة؟</h3>
            <p className="text-sm text-white/90 mb-3">فريق الدعم متاح لمساعدتك في أي وقت</p>
            <a 
              href="mailto:support@omegadev.shop"
              className="inline-block bg-white text-indigo-700 px-4 py-2 rounded-lg text-sm hover:bg-indigo-50 transition-colors font-medium"
            >
              تواصل معنا
            </a>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4">الأسئلة الشائعة</h3>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                className="w-full p-4 flex items-center justify-between text-right hover:bg-gray-50 transition-colors"
              >
                <span className="text-gray-800 flex-1 ml-4">{faq.question}</span>
                <span className={`text-indigo-600 transition-transform ${expandedFaq === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {expandedFaq === index && (
                <div className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
        <h4 className="text-gray-800 mb-4">معلومات التواصل</h4>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-lg">📧</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">البريد الإلكتروني</p>
              <a href="mailto:support@omegadev.shop" className="text-indigo-600">support@omegadev.shop</a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-lg">🌐</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">الموقع الإلكتروني</p>
              <a href="https://omegadev.shop" className="text-indigo-600">omegadev.shop</a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-lg">⏰</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">ساعات العمل</p>
              <p className="text-gray-800">السبت - الخميس: 8 ص - 10 م</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
