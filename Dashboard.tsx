
import React from 'react';
import { Users, UserCheck, UserX, UserPlus, TrendingUp, AlertCircle } from 'lucide-react';
import { Subscriber, SubscriptionStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface DashboardProps {
  subscribers: Subscriber[];
}

const Dashboard: React.FC<DashboardProps> = ({ subscribers }) => {
  const stats = {
    total: subscribers.length,
    active: subscribers.filter(s => s.status === SubscriptionStatus.ACTIVE).length,
    expired: subscribers.filter(s => s.status === SubscriptionStatus.EXPIRED).length,
    suspended: subscribers.filter(s => s.status === SubscriptionStatus.SUSPENDED).length,
  };

  const chartData = [
    { name: 'السبت', count: 4 },
    { name: 'الأحد', count: 7 },
    { name: 'الأثنين', count: 5 },
    { name: 'الثلاثاء', count: 12 },
    { name: 'الأربعاء', count: 8 },
    { name: 'الخميس', count: 15 },
    { name: 'الجمعة', count: 3 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="إجمالي المشتركين" value={stats.total} icon={<Users className="text-blue-500" />} trend="+12% من الشهر الماضي" />
        <StatCard title="مشتركين نشطين" value={stats.active} icon={<UserCheck className="text-emerald-500" />} trend="مستقر" />
        <StatCard title="اشتراكات منتهية" value={stats.expired} icon={<UserX className="text-rose-500" />} trend="-5% تحسن" />
        <StatCard title="مشتركين جدد (اليوم)" value="8" icon={<UserPlus className="text-amber-500" />} trend="+2 من أمس" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">تحليلات النمو الأسبوعي</h3>
            <span className="text-sm text-slate-500">آخر 7 أيام</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip />
                <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-4">تنبيهات عاجلة</h3>
          <div className="space-y-4">
            <AlertItem 
              title="5 اشتراكات تنتهي غداً" 
              desc="يجب التواصل مع المشتركين لتذكيرهم بالتجديد." 
              type="warning" 
            />
            <AlertItem 
              title="مشكلة في السيرفر الرئيسي" 
              desc="تم رصد بطء في الخدمة في منطقة حي الروضة." 
              type="error" 
            />
            <AlertItem 
              title="اكتمال التقرير الشهري" 
              desc="تقرير أداء شهر أكتوبر جاهز للمراجعة." 
              type="success" 
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-lg">آخر المشتركين المضافين</h3>
          <button className="text-blue-600 text-sm font-semibold hover:underline">عرض الكل</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">الاسم</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">الهاتف</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">نوع الاشتراك</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">الحالة</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">تاريخ البدء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subscribers.slice(0, 5).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{s.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{s.phone}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{s.type}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      s.status === SubscriptionStatus.ACTIVE ? 'bg-emerald-100 text-emerald-700' : 
                      s.status === SubscriptionStatus.EXPIRED ? 'bg-rose-100 text-rose-700' : 
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{s.startDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: string | number, icon: React.ReactNode, trend: string }> = ({ title, value, icon, trend }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className="p-3 bg-slate-50 rounded-xl">{icon}</div>
      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">{trend}</span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold mt-1">{value}</p>
  </div>
);

const AlertItem: React.FC<{ title: string, desc: string, type: 'warning' | 'error' | 'success' }> = ({ title, desc, type }) => {
  const styles = {
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    error: 'bg-rose-50 border-rose-200 text-rose-800',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800'
  };
  return (
    <div className={`p-4 rounded-xl border ${styles[type]} flex items-start space-x-3 space-x-reverse`}>
      <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
      <div>
        <h4 className="font-bold text-sm">{title}</h4>
        <p className="text-xs mt-1 opacity-90">{desc}</p>
      </div>
    </div>
  );
};

export default Dashboard;
