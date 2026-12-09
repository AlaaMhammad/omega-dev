interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      {/* Terms Icon */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-center shadow-lg">
        <div className="bg-white/20 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
          <span className="text-5xl">📜</span>
        </div>
        <h3 className="text-white mb-2">شروط استخدام Omega Dev</h3>
        <p className="text-sm text-white/90">يرجى قراءة الشروط بعناية قبل استخدام المنصة</p>
      </div>

      {/* Content */}
      <div className="space-y-6">
        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">📌</span>
            <span>1. قبول الشروط</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            باستخدامك لمنصة Omega Dev، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام المنصة.
          </p>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">🎓</span>
            <span>2. الخدمات التعليمية</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            تقدم Omega Dev خدمات التدريس الخصوصي في مختلف المواد الدراسية:
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>جميع المعلمين معتمدون وخاضعون لعملية فحص دقيقة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>نحن نربط الطلاب بالمعلمين ولا نضمن نتائج محددة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>جودة التعليم مسؤولية مشتركة بين المعلم والطالب</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">📅</span>
            <span>3. الحجز والإلغاء</span>
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>يجب حجز الحصص مسبقاً عبر المنصة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>يمكن إلغاء الحصة قبل 24 ساعة دون رسوم</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>الإلغاء في نفس اليوم يخضع لرسوم 50% من قيمة الحصة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>عدم الحضور دون إشعار يستوجب دفع القيمة الكاملة</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">💳</span>
            <span>4. الدفع والأسعار</span>
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>الدفع نقداً للمعلم بعد كل حصة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>الأسعار تشمل ضريبة القيمة المضافة 15%</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>نحتفظ بالحق في تعديل الأسعار مع إشعار مسبق</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>لا يتم رد المبالغ بعد تقديم الخدمة</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">👨‍🎓</span>
            <span>5. مسؤوليات المستخدم</span>
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>تقديم معلومات صحيحة ودقيقة عند التسجيل</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>الحفاظ على سرية بيانات الحساب</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>الالتزام بالمواعيد المحددة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>التعامل بأحترام مع المعلمين</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>عدم استخدام المنصة لأغراض غير قانونية</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">👨‍🏫</span>
            <span>6. مسؤوليات المعلم</span>
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>الحضور في الوقت المحدد والالتزام بالمواعيد</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>تقديم محتوى تعليمي عالي الجودة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>الحفاظ على سرية معلومات الطلاب</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>التعامل بمهنية واحترام مع الطلاب</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">⚠️</span>
            <span>7. إخلاء المسؤولية</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            Omega Dev تعمل كمنصة وسيطة فقط:
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>لا نتحمل مسؤولية النتائج التعليمية</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>لا نضمن توفر معلمين في جميع الأوقات</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-1">•</span>
              <span>العلاقة التعاقدية بين المعلم والطالب مباشرة</span>
            </li>
          </ul>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">🔒</span>
            <span>8. الخصوصية وحماية البيانات</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            استخدامك للمنصة يخضع أيضاً لسياسة الخصوصية الخاصة بنا. نحن ملتزمون بحماية بياناتك الشخصية ونستخدمها فقط للأغراض المحددة في سياسة الخصوصية.
          </p>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">📝</span>
            <span>9. التعديلات على الشروط</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار على المنصة. استمرارك في استخدام المنصة بعد التعديلات يعني موافقتك على الشروط الجديدة.
          </p>
        </section>

        <section className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">⚖️</span>
            <span>10. القانون الحاكم</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام المنصة سيتم حله عبر المحاكم المختصة في المملكة.
          </p>
        </section>

        <section className="bg-indigo-50 rounded-xl p-5 border border-indigo-200">
          <h3 className="text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">📧</span>
            <span>تواصل معنا</span>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            لأي استفسارات حول الشروط والأحكام:
          </p>
          <div className="space-y-2 text-sm">
            <p className="text-gray-700">
              البريد الإلكتروني: <a href="mailto:legal@omegadev.shop" className="text-indigo-600">legal@omegadev.shop</a>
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
