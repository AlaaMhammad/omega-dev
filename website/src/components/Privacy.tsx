interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-gray-800">سياسة الخصوصية</h2>
      </div>

      {/* Privacy Icon */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-center shadow-lg">
        <div className="bg-white/20 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
          <span className="text-5xl">🔒</span>
        </div>
        <h3 className="text-white mb-2">حماية خصوصيتك أولويتنا</h3>
        <p className="text-sm text-white/90">نحن ملتزمون بحماية بياناتك الشخصية</p>
      </div>

      {/* Content */}
      <div className="space-y-6">
        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">📋</span>
            <span>جمع المعلومات</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            نقوم بجمع المعلومات التالية عند استخدامك لمنصة Omega Dev:
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>معلومات الحجز: المادة الدراسية، المستوى التعليمي، العنوان</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>معلومات الاستخدام: سجل التصفح، التفاعلات مع المنصة</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">🔐</span>
            <span>استخدام المعلومات</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            نستخدم معلوماتك الشخصية للأغراض التالية:
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>تقديم خدمات التدريس الخصوصي وتنسيق الحصص الدراسية</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>التواصل معك بخصوص الحجوزات والمواعيد</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>تحسين جودة الخدمة وتطوير المنصة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>إرسال تحديثات حول الخدمات والعروض (يمكنك إلغاء الاشتراك)</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">🛡️</span>
            <span>حماية البيانات</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            نتخذ إجراءات أمنية صارمة لحماية معلوماتك:
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>تشفير البيانات عند النقل والتخزين</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>محدودية الوصول للبيانات (موظفون مصرح لهم فقط)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>مراقبة وتدقيق منتظم للأنظمة الأمنية</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>عدم بيع أو تأ��ير بياناتك لأطراف ثالثة</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">👤</span>
            <span>حقوقك</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            لديك الحق في:
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>الوصول إلى بياناتك الشخصية ومراجعتها</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>تصحيح أو تحديث المعلومات غير الدقيقة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>طلب حذف بياناتك في أي وقت</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>سحب موافقتك على معالجة البيانات</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">🍪</span>
            <span>ملفات تعريف الارتباط (Cookies)</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            نستخدم ملفات تعريف الارتباط لتحسين تجربتك على المنصة. يمكنك التحكم في إعدادات ملفات الارتباط من خلال متصفحك.
          </p>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">📝</span>
            <span>التحديثات على السياسة</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار على المنصة.
          </p>
        </section>

        <section className="bg-indigo-50 rounded-xl p-5 border border-indigo-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">📧</span>
            <span>تواصل معنا</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            إذا كان لديك أي أسئلة حول سياسة الخصوصية:
          </p>
          <div className="space-y-2 text-sm">
            <p className="text-gray-700">
              البريد الإلكتروني: <a href="mailto:privacy@omegadev.shop" className="text-indigo-600">privacy@omegadev.shop</a>
            </p>
            <p className="text-gray-700">
              الموقع: <a href="https://omegadev.shop" className="text-indigo-600">omegadev.shop</a>
            </p>
          </div>
        </section>

        <div className="text-center text-sm text-gray-500 pt-4">
          آخر تحديث: ديسمبر 2024
        </div>
      </div>
    </div>
  );
}
