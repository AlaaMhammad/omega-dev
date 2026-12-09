import { User } from '../App';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-4">
          <img
            src={user.photoURL}
            alt={user.name}
            className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
          />
          <div className="flex-1">
            <h2 className="text-white mb-1">{user.name}</h2>
            <p className="text-sm text-white/90">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-3 mb-6">
        <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:shadow-md transition-shadow" onClick={onAccountInfo}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">👤</span>
            <span className="text-gray-800">معلومات الحساب</span>
          </div>
          <span className="text-gray-400">←</span>
        </button>

        <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:shadow-md transition-shadow" onClick={onHelp}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">❓</span>
            <span className="text-gray-800">المساعدة والدعم</span>
          </div>
          <span className="text-gray-400">←</span>
        </button>
      </div>

      {/* App Info */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-2 text-sm">
          <span className="text-gray-600">الإصدار</span>
          <span className="text-gray-800">1.0.0</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">اللغة</span>
          <span className="text-gray-800">العربية</span>
        </div>
      </div>

      {/* Legal Links */}
      <div className="space-y-2 mb-6">
        <button className="w-full text-right text-sm text-gray-600 hover:text-gray-800 p-2" onClick={onPrivacy}>
          سياسة الخصوصية
        </button>
        <button className="w-full text-right text-sm text-gray-600 hover:text-gray-800 p-2" onClick={onTerms}>
          شروط الاستخدام
        </button>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full bg-red-50 hover:bg-red-100 text-red-600 rounded-xl py-4 transition-all mb-3"
      >
        تسجيل الخروج
      </button>

      {/* Delete Account Button */}
      <button
        onClick={onDeleteAccount}
        className="w-full text-sm text-gray-500 hover:text-red-600 py-2 transition-colors"
      >
        حذف الحساب نهائياً
      </button>

      {/* Footer */}
      <div className="text-center mt-8">
        <p className="text-xs text-gray-500">Omega Dev © 2024</p>
        <p className="text-xs text-gray-400 mt-1">منصتك التعليمية لمستقبل مشرق 📚</p>
      </div>
    </div>
  );
}