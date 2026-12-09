import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      type: 'mathematics' as ServiceType,
      icon: '🔢',
      name: 'رياضيات',
      description: 'جبر، هندسة، تفاضل وتكامل',
      price: 'من 200 ر.س/شهر',
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      type: 'physics' as ServiceType,
      icon: '⚛️',
      name: 'فيزياء',
      description: 'ميكانيكا، كهرباء، بصريات',
      price: 'من 220 ر.س/شهر',
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      type: 'chemistry' as ServiceType,
      icon: '🧪',
      name: 'كيمياء',
      description: 'عضوية، غير عضوية، فيزيائية',
      price: 'من 220 ر.س/شهر',
      gradient: 'from-orange-500 to-red-600'
    },
    {
      type: 'english' as ServiceType,
      icon: '🗣️',
      name: 'لغة إنجليزية',
      description: 'محادثة، قواعد، كتابة',
      price: 'من 200 ر.س/شهر',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      type: 'programming' as ServiceType,
      icon: '💻',
      name: 'برمجة',
      description: 'Python، JavaScript، C++',
      price: 'من 300 ر.س/شهر',
      gradient: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-gray-800 mb-2">اختر المادة الدراسية</h2>
        <p className="text-gray-600 text-sm">اختر المادة التي تحتاج مدرس خصوصي لها</p>
      </div>

      {/* Services Grid */}
      <div className="space-y-4">
        {services.map((service) => (
          <button
            key={service.type}
            onClick={() => onSelectService(service.type)}
            className="w-full bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all border border-gray-100 active:scale-98 group"
          >
            <div className="flex items-center gap-4">
              <div className={`bg-gradient-to-br ${service.gradient} rounded-2xl w-20 h-20 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                <span className="text-4xl">{service.icon}</span>
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-gray-800 mb-1">{service.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-indigo-600 font-medium">{service.price}</span>
                  <span className="text-gray-400 group-hover:text-indigo-600 transition-colors">←</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Info Banner */}
      <div className="mt-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-200">
        <div className="flex items-start gap-3">
          <div className="bg-indigo-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">ℹ️</span>
          </div>
          <div>
            <h4 className="text-gray-800 mb-2">معلومات هامة</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">•</span>
                <span>جميع المعلمين معتمدون وذوو خبرة عالية</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">•</span>
                <span>يمكنك اختيار الوقت المناسب لك</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">•</span>
                <span>الدفع نقداً بعد كل حصة</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">•</span>
                <span>إمكانية الإلغاء قبل 24 ساعة مجاناً</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
