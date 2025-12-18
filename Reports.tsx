
import React from 'react';
import { Subscriber, SubscriptionType, SubscriptionStatus } from '../types';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend 
} from 'recharts';

interface ReportsProps {
  subscribers: Subscriber[];
}

const Reports: React.FC<ReportsProps> = ({ subscribers }) => {
  const typeData = [
    { name: 'منزلي', value: subscribers.filter(s => s.type === SubscriptionType.HOME).length },
    { name: 'تجاري', value: subscribers.filter(s => s.type === SubscriptionType.BUSINESS).length },
    { name: 'مميز', value: subscribers.filter(s => s.type === SubscriptionType.PREMIUM).length },
  ];

  const statusData = [
    { name: 'نشط', value: subscribers.filter(s => s.status === SubscriptionStatus.ACTIVE).length },
    { name: 'منتهي', value: subscribers.filter(s => s.status === SubscriptionStatus.EXPIRED).length },
    { name: 'موقوف', value: subscribers.filter(s => s.status === SubscriptionStatus.SUSPENDED).length },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-6">توزيع المشتركين حسب النوع</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-6">إحصائيات حالات الاشتراك</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'نشط' ? '#10b981' : entry.name === 'منتهي' ? '#ef4444' : '#64748b'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="font-bold text-lg mb-4 text-center">ملخص الأداء المالي والتقني</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <p className="text-slate-500 text-sm mb-1">متوسط العائد لكل مستخدم</p>
            <p className="text-3xl font-bold text-slate-800">145 <span className="text-sm font-normal">ريال</span></p>
          </div>
          <div className="text-center border-x border-slate-100 px-8">
            <p className="text-slate-500 text-sm mb-1">إجمالي سعة الاستهلاك</p>
            <p className="text-3xl font-bold text-blue-600">12.5 <span className="text-sm font-normal">TB</span></p>
          </div>
          <div className="text-center">
            <p className="text-slate-500 text-sm mb-1">نسبة التجديد الشهري</p>
            <p className="text-3xl font-bold text-emerald-600">89%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
