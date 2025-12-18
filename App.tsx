
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  Clock, 
  Settings as SettingsIcon, 
  BarChart3, 
  MessageSquare,
  Search,
  Bell,
  Menu,
  X
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import SubscriberList from './pages/SubscriberList';
import RegisterSubscriber from './pages/RegisterSubscriber';
import ExpiryTracking from './pages/ExpiryTracking';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import ChatAssistant from './components/ChatAssistant';
import { Subscriber } from './types';

const INITIAL_SUBSCRIBERS: Subscriber[] = [
  {
    id: '1',
    name: 'أحمد محمد علي',
    phone: '0912345678',
    address: 'الرياض، المربع',
    type: 'منزلي' as any,
    speed: '50 Mbps',
    startDate: '2023-10-01',
    durationMonths: 3,
    status: 'نشط' as any,
    notes: 'لا توجد ملاحظات',
    expiryDate: '2024-01-01'
  },
  {
    id: '2',
    name: 'سارة خالد',
    phone: '0987654321',
    address: 'جدة، حي الروضة',
    type: 'تجاري' as any,
    speed: '100 Mbps',
    startDate: '2023-09-15',
    durationMonths: 6,
    status: 'منتهي' as any,
    notes: 'تحتاج تجديد سريع',
    expiryDate: '2023-11-15'
  }
];

const App: React.FC = () => {
  const [subscribers, setSubscribers] = useState<Subscriber[]>(() => {
    const saved = localStorage.getItem('isp_subscribers');
    return saved ? JSON.parse(saved) : INITIAL_SUBSCRIBERS;
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    localStorage.setItem('isp_subscribers', JSON.stringify(subscribers));
  }, [subscribers]);

  const addSubscriber = (newSub: Subscriber) => {
    setSubscribers(prev => [newSub, ...prev]);
  };

  const updateSubscriber = (updatedSub: Subscriber) => {
    setSubscribers(prev => prev.map(s => s.id === updatedSub.id ? updatedSub : s));
  };

  const deleteSubscriber = (id: string) => {
    setSubscribers(prev => prev.filter(s => s.id !== id));
  };

  return (
    <HashRouter>
      <div className="flex min-h-screen bg-slate-50 text-slate-900 font-['Cairo']">
        {/* Sidebar */}
        <aside className={`fixed inset-y-0 right-0 z-50 w-64 bg-slate-900 text-white transition-transform duration-300 lg:static lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between h-20 px-6 bg-slate-950">
              <span className="text-2xl font-bold bg-gradient-to-l from-blue-400 to-emerald-400 bg-clip-text text-transparent">نت برو</span>
              <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden">
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
              <SidebarLink to="/" icon={<LayoutDashboard size={20} />} label="لوحة التحكم" />
              <SidebarLink to="/subscribers" icon={<Users size={20} />} label="إدارة المشتركين" />
              <SidebarLink to="/register" icon={<UserPlus size={20} />} label="تسجيل جديد" />
              <SidebarLink to="/expiry" icon={<Clock size={20} />} label="متابعة الانتهاء" />
              <SidebarLink to="/reports" icon={<BarChart3 size={20} />} label="التقارير" />
              <SidebarLink to="/settings" icon={<SettingsIcon size={20} />} label="الإعدادات" />
            </nav>
            <div className="p-4 border-t border-slate-800">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">إ</div>
                <div>
                  <p className="text-sm font-medium">إدريس المشرف</p>
                  <p className="text-xs text-slate-400">مدير النظام</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Header */}
          <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40">
            <div className="flex items-center">
              <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                <Menu size={24} />
              </button>
              <h1 className="text-xl font-bold mr-4">
                <CurrentPageTitle />
              </h1>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="relative hidden md:block">
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                  <Search size={18} />
                </span>
                <input 
                  type="text" 
                  placeholder="بحث عن مشترك..." 
                  className="bg-slate-100 border-none rounded-full py-2 pr-10 pl-4 w-64 focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                />
              </div>
              <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full relative">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<Dashboard subscribers={subscribers} />} />
              <Route path="/subscribers" element={<SubscriberList subscribers={subscribers} onDelete={deleteSubscriber} onUpdate={updateSubscriber} />} />
              <Route path="/register" element={<RegisterSubscriber onAdd={addSubscriber} />} />
              <Route path="/expiry" element={<ExpiryTracking subscribers={subscribers} onUpdate={updateSubscriber} />} />
              <Route path="/reports" element={<Reports subscribers={subscribers} />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>

        {/* Floating Chat Assistant */}
        <ChatAssistant />
      </div>
    </HashRouter>
  );
};

const SidebarLink: React.FC<{ to: string, icon: React.ReactNode, label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
};

const CurrentPageTitle: React.FC = () => {
  const location = useLocation();
  switch(location.pathname) {
    case '/': return <span>لوحة التحكم</span>;
    case '/subscribers': return <span>إدارة المشتركين</span>;
    case '/register': return <span>تسجيل مشترك جديد</span>;
    case '/expiry': return <span>متابعة انتهاء الخدمة</span>;
    case '/reports': return <span>التقارير والإحصائيات</span>;
    case '/settings': return <span>إعدادات النظام</span>;
    default: return <span>النظام</span>;
  }
};

export default App;
