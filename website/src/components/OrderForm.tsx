import { useState } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [numberOfSessions, setNumberOfSessions] = useState(4);
  const [sessionDuration, setSessionDuration] = useState('ساعتين');
  const [studentLevel, setStudentLevel] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const getServiceName = () => {
    switch(serviceType) {
      case 'mathematics': return 'رياضيات';
      case 'physics': return 'فيزياء';
      case 'chemistry': return 'كيمياء';
      case 'english': return 'لغة إنجليزية';
      case 'programming': return 'برمجة';
    }
  };

  const getServiceIcon = () => {
    switch(serviceType) {
      case 'mathematics': return '🔢';
      case 'physics': return '⚛️';
      case 'chemistry': return '🧪';
      case 'english': return '🗣️';
      case 'programming': return '💻';
    }
  };

  const calculatePrice = () => {
    let basePrice = 0;
    
    switch(serviceType) {
      case 'mathematics': basePrice = 50; break;
      case 'physics': basePrice = 55; break;
      case 'chemistry': basePrice = 55; break;
      case 'english': basePrice = 50; break;
      case 'programming': basePrice = 75; break;
    }

    const durationMultiplier = sessionDuration === 'ساعة' ? 0.6 : 
                               sessionDuration === 'ساعة ونصف' ? 0.8 : 1;

    const sessionPrice = basePrice * durationMultiplier;
    const totalPrice = Math.round(sessionPrice * numberOfSessions);
    const vat = Math.round(totalPrice * 0.15);
    const finalPrice = totalPrice + vat;

    return { totalPrice, vat, finalPrice };
  };

  const { totalPrice, vat, finalPrice } = calculatePrice();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const order: Omit<Order, 'id' | 'status'> = {
      serviceType,
      date,
      time,
      address,
      numberOfSessions,
      sessionDuration,
      studentLevel,
      specialRequests,
      price: finalPrice,
      details: `${getServiceName()} - ${studentLevel || 'غير محدد'}`
    };

    onSubmit(order);
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-white shadow-lg">
        <div className="flex items-center gap-4 mb-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl w-16 h-16 flex items-center justify-center text-4xl">
            {getServiceIcon()}
          </div>
          <div>
            <h2 className="text-white mb-1">طلب مدرس {getServiceName()}</h2>
            <p className="text-sm text-white/90">املأ التفاصيل لحجز الدروس</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Student Level */}
        <div>
          <label className="block text-sm text-gray-700 mb-3">المستوى الدراسي *</label>
          <div className="grid grid-cols-2 gap-3">
            {['ابتدائي', 'متوسط', 'الأول ثانوي', 'الثاني ثانوي', 'الثالث ثانوي', 'جامعي'].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setStudentLevel(level)}
                className={`py-3 px-4 rounded-xl border-2 transition-all ${
                  studentLevel === level
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-medium'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-300'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Sessions */}
        <div>
          <label className="block text-sm text-gray-700 mb-3">
            عدد الحصص الشهرية ({numberOfSessions} حصص)
          </label>
          <input
            type="range"
            min="4"
            max="20"
            value={numberOfSessions}
            onChange={(e) => setNumberOfSessions(parseInt(e.target.value))}
            className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-2">
            <span>4 حصص</span>
            <span>12 حصة</span>
            <span>20 حصة</span>
          </div>
        </div>

        {/* Session Duration */}
        <div>
          <label className="block text-sm text-gray-700 mb-3">مدة الحصة الواحدة</label>
          <div className="grid grid-cols-3 gap-3">
            {['ساعة', 'ساعة ونصف', 'ساعتين'].map((duration) => (
              <button
                key={duration}
                type="button"
                onClick={() => setSessionDuration(duration)}
                className={`py-3 px-4 rounded-xl border-2 transition-all ${
                  sessionDuration === duration
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-medium'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-300'
                }`}
              >
                {duration}
              </button>
            ))}
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">تاريخ بدء الدروس *</label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {/* Time */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">الوقت المفضل *</label>
          <select
            required
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">اختر الوقت</option>
            <option value="08:00">8:00 صباحاً</option>
            <option value="10:00">10:00 صباحاً</option>
            <option value="12:00">12:00 ظهراً</option>
            <option value="14:00">2:00 عصراً</option>
            <option value="16:00">4:00 مساءً</option>
            <option value="18:00">6:00 مساءً</option>
            <option value="20:00">8:00 مساءً</option>
          </select>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">العنوان *</label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="مثال: حي النخيل، الرياض"
            className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {/* Special Requests */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">ملاحظات خاصة (اختياري)</label>
          <textarea
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            rows={3}
            placeholder="مثال: التركيز على حل المسائل، استخدام أمثلة عملية..."
            className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-indigo-500 focus:outline-none resize-none"
          />
        </div>

        {/* Price Summary */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-200">
          <h3 className="text-gray-800 mb-4 flex items-center gap-2">
            <span>💰</span>
            <span>ملخص التكاليف</span>
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">السعر الأساسي ({numberOfSessions} حصة × {sessionDuration})</span>
              <span className="text-gray-800">{totalPrice} ر.س</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">ضريبة القيمة المضافة (15%)</span>
              <span className="text-gray-800">{vat} ر.س</span>
            </div>
            <div className="border-t-2 border-indigo-200 pt-3 flex justify-between">
              <span className="text-gray-800 font-medium">المجموع الكلي</span>
              <span className="text-indigo-700 font-medium text-lg">{finalPrice} ر.س</span>
            </div>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💵</span>
            <div>
              <p className="text-sm text-blue-800 font-medium mb-1">طريقة الدفع</p>
              <p className="text-xs text-blue-700">الدفع نقداً للمعلم بعد كل حصة دراسية</p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl py-4 transition-all shadow-md hover:shadow-lg"
          >
            تأكيد الطلب
          </button>
        </div>
      </form>
    </div>
  );
}
