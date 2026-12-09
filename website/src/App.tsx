import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';

export type ServiceType = 'mathematics' | 'physics' | 'chemistry' | 'english' | 'programming';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfSessions?: number;
  sessionDuration?: string;
  studentLevel?: string;
  specialRequests?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'mathematics',
    date: '2024-12-16',
    time: '16:00',
    address: 'حي النخيل، الرياض',
    status: 'pending',
    price: 300,
    details: 'دروس رياضيات متقدمة - الصف الثالث ثانوي',
    numberOfSessions: 8,
    sessionDuration: 'ساعتين',
    studentLevel: 'الثالث ثانوي',
    specialRequests: 'التركيز على التفاضل والتكامل'
  },
  {
    id: '2',
    serviceType: 'english',
    date: '2024-12-12',
    time: '18:00',
    address: 'حي العليا، الرياض',
    status: 'completed',
    price: 250,
    details: 'تحسين مهارات المحادثة الإنجليزية',
    numberOfSessions: 12,
    sessionDuration: 'ساعة ونصف',
    studentLevel: 'متوسط'
  },
  {
    id: '3',
    serviceType: 'programming',
    date: '2024-12-18',
    time: '19:00',
    address: 'حي الملقا، الرياض',
    status: 'in-progress',
    price: 400,
    details: 'برمجة بايثون للمبتدئين',
    numberOfSessions: 10,
    sessionDuration: 'ساعتين',
    studentLevel: 'مبتدئ',
    specialRequests: 'استخدام أمثلة عملية'
  },
  {
    id: '4',
    serviceType: 'physics',
    date: '2024-12-08',
    time: '17:00',
    address: 'حي الورود، الرياض',
    status: 'completed',
    price: 280,
    details: 'فيزياء - الميكانيكا والحركة',
    numberOfSessions: 6,
    sessionDuration: 'ساعتين',
    studentLevel: 'الثاني ثانوي'
  },
  {
    id: '5',
    serviceType: 'chemistry',
    date: '2024-12-20',
    time: '15:00',
    address: 'حي الملز، الرياض',
    status: 'pending',
    price: 320,
    details: 'كيمياء عضوية متقدمة',
    numberOfSessions: 8,
    sessionDuration: 'ساعتين',
    studentLevel: 'الثالث ثانوي',
    specialRequests: 'تجارب عملية'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@omegadev.shop';

export default function App() {
  const [viewMode, setViewMode] = useState<'landing' | 'app'>('landing');
  const [pageMode, setPageMode] = useState<'landing' | 'blog' | 'contact'>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setViewMode('app');
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setViewMode('app');
    localStorage.setItem('user', JSON.stringify(userData));
    
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setViewMode('app');
    localStorage.setItem('user', JSON.stringify(userData));
    setOrders([]);
    localStorage.removeItem('orders');
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setViewMode('landing');
    setCurrentScreen('home');
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    setIsLoggedIn(false);
    setViewMode('landing');
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  // Landing Page and Public Pages
  if (viewMode === 'landing') {
    if (pageMode === 'blog') {
      return <Blog onBack={() => setPageMode('landing')} />;
    }
    
    if (pageMode === 'contact') {
      return <Contact onBack={() => setPageMode('landing')} />;
    }
    
    return (
      <LandingPage 
        onLogin={() => setViewMode('app')}
        onNavigate={(page) => setPageMode(page)}
      />
    );
  }

  // Auth Screens
  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return (
        <div>
          <button
            onClick={() => setViewMode('landing')}
            className="fixed top-4 left-4 z-50 flex items-center gap-2 text-white bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>العودة للموقع</span>
          </button>
          <ForgotPassword onBack={() => setCurrentScreen('home')} />
        </div>
      );
    }
    
    if (currentScreen === 'signup') {
      return (
        <div>
          <button
            onClick={() => setViewMode('landing')}
            className="fixed top-4 left-4 z-50 flex items-center gap-2 text-white bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>العودة للموقع</span>
          </button>
          <SignUp 
            onSignUp={handleSignUp} 
            onBack={() => setCurrentScreen('home')}
            onPrivacy={() => {
              setPreviousScreen('signup');
              setCurrentScreen('privacy');
            }}
            onTerms={() => {
              setPreviousScreen('signup');
              setCurrentScreen('terms');
            }}
          />
        </div>
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <div>
        <button
          onClick={() => setViewMode('landing')}
          className="fixed top-4 left-4 z-50 flex items-center gap-2 text-white bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>العودة للموقع</span>
        </button>
        <LoginScreen 
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onPrivacy={() => {
            setPreviousScreen('home');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('home');
            setCurrentScreen('terms');
          }}
        />
      </div>
    );
  }

  // App Screens
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-indigo-700"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto shadow-lg">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'home' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'home' ? '🏠' : '🏘️'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-indigo-600 font-medium'
                  : 'text-gray-600'
              }`}>
                الرئيسية
              </span>
              {currentScreen === 'home' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-indigo-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'service' || currentScreen === 'order' ? '📚' : '📖'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-600'
              }`}>
                طلب مدرس
              </span>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'history' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'history' ? '📋' : '📄'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-emerald-600 font-medium'
                  : 'text-gray-600'
              }`}>
                طلباتي
              </span>
              {currentScreen === 'history' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-emerald-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile'
                  ? 'bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'profile' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'profile' ? '👤' : '👥'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile'
                  ? 'text-violet-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حسابي
              </span>
              {currentScreen === 'profile' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-violet-600 rounded-full"></div>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
