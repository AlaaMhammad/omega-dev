import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'mathematics': return 'رياضيات';
      case 'physics': return 'فيزياء';
      case 'chemistry': return 'كيمياء';
      case 'english': return 'لغة إنجليزية';
      case 'programming': return 'برمجة';
      default: return 'مادة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'mathematics': return '🔢';
      case 'physics': return '⚛️';
      case 'chemistry': return '🧪';
      case 'english': return '🗣️';
      case 'programming': return '💻';
      default: return '📚';
    }
  };

  return (
    <div className="pb-24" dir="rtl">
      {/* Hero Section with Gradient */}
      <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 pt-8 pb-32 px-4 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full"></div>
        
        <div className="relative z-10">
          {/* Welcome Text */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2 border border-white/30">
                <h1 className="text-white text-2xl">Omega Dev 🎓</h1>
              </div>
            </div>
            <p className="text-white/95 text-lg mb-1">مرحباً بك في منصة التعليم</p>
            <p className="text-white/80 text-sm">احجز معلمك الخصوصي الآن واحصل على أفضل النتائج</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/30">
              <div className="text-3xl text-white mb-1">{orders.length}</div>
              <div className="text-xs text-white/90">إجمالي الطلبات</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/30">
              <div className="text-3xl text-white mb-1">{pendingOrders.length}</div>
              <div className="text-xs text-white/90">قيد التنفيذ</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/30">
              <div className="text-3xl text-white mb-1">{completedOrders.length}</div>
              <div className="text-xs text-white/90">مكتملة</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - Floating Cards */}
      <div className="px-4 -mt-20 relative z-20 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mb-3 mx-auto">
              <span className="text-4xl">📚</span>
            </div>
            <p className="text-gray-800 text-center mb-1">احجز مدرس</p>
            <p className="text-xs text-gray-600 text-center">ابدأ رحلتك التعليمية</p>
          </button>
          
          <button
            onClick={onViewHistory}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-full w-16 h-16 flex items-center justify-center mb-3 mx-auto">
              <span className="text-4xl">📋</span>
            </div>
            <p className="text-gray-800 text-center mb-1">طلباتي</p>
            <p className="text-xs text-gray-600 text-center">تتبع تقدمك الدراسي</p>
          </button>
        </div>
      </div>

      {/* Active Sessions Section */}
      {pendingOrders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">الدروس النشطة</h3>
            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs">
              {pendingOrders.length} درس
            </span>
          </div>
          <div className="space-y-3">
            {pendingOrders.slice(0, 3).map(order => (
              <div key={order.id} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl w-14 h-14 flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">{getServiceIcon(order.serviceType)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-gray-800 mb-1">{getServiceName(order.serviceType)}</p>
                        <p className="text-xs text-gray-600">{order.details}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status === 'pending' ? 'قيد المراجعة' : 'جاري التدريس'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <span>📅</span>
                        <span>{order.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>⏰</span>
                        <span>{order.sessionDuration}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                      <span className="text-xs text-gray-600">📍 {order.address}</span>
                      <span className="text-indigo-700 font-medium">{order.price} ر.س</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {pendingOrders.length > 3 && (
            <button
              onClick={onViewHistory}
              className="w-full mt-3 bg-white border border-gray-200 hover:border-indigo-300 text-gray-700 rounded-xl py-3 transition-colors text-sm"
            >
              عرض جميع الطلبات ({pendingOrders.length})
            </button>
          )}
        </div>
      )}

      {/* Popular Subjects */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">المواد الأكثر طلباً</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-5 text-white shadow-lg">
            <span className="text-4xl mb-3 block">🔢</span>
            <p className="mb-1">رياضيات</p>
            <p className="text-xs opacity-90">من 200 ر.س للشهر</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-5 text-white shadow-lg">
            <span className="text-4xl mb-3 block">💻</span>
            <p className="mb-1">برمجة</p>
            <p className="text-xs opacity-90">من 300 ر.س للشهر</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-5 text-white shadow-lg">
            <span className="text-4xl mb-3 block">🗣️</span>
            <p className="mb-1">لغة إنجليزية</p>
            <p className="text-xs opacity-90">من 200 ر.س للشهر</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-5 text-white shadow-lg">
            <span className="text-4xl mb-3 block">⚛️</span>
            <p className="mb-1">فيزياء</p>
            <p className="text-xs opacity-90">من 220 ر.س للشهر</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-indigo-50 rounded-2xl p-5 border border-indigo-200 shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full w-14 h-14 flex items-center justify-center flex-shrink-0 shadow-md">
              <span className="text-3xl">⭐</span>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">لماذا Omega Dev؟</h4>
              <p className="text-sm text-gray-600">منصة تعليمية متميزة بخبرات أكاديمية عالية</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-indigo-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>معلمون مؤهلون وذوو خبرة عالية</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-indigo-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>جداول مرنة تناسب وقتك</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-indigo-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>أسعار تنافسية وشفافة</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-indigo-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>متابعة مستمرة وتقارير دورية</span>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">آراء الطلاب</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">الأستاذ ممتاز! ساعدني كثيراً في فهم الرياضيات وتحسنت درجاتي بشكل ملحوظ.</p>
            <p className="text-xs text-gray-500">محمد العتيبي - رياضيات</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">تعلمت البرمجة من الصفر بطريقة ممتعة وسهلة. شكراً Omega Dev!</p>
            <p className="text-xs text-gray-500">سارة القحطاني - برمجة</p>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="px-4">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">🎁</span>
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-1">عرض خاص!</h4>
              <p className="text-sm text-white/90 mb-3">احجز الآن واحصل على خصم 15% على أول شهر</p>
              <button
                onClick={onSelectService}
                className="bg-white text-indigo-700 px-6 py-2 rounded-lg text-sm hover:bg-indigo-50 transition-colors font-medium"
              >
                احجز الآن
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
