
import React, { useState } from 'react';
import { Calendar, RefreshCw, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Subscriber, SubscriptionStatus } from '../types';

interface ExpiryTrackingProps {
  subscribers: Subscriber[];
  onUpdate: (sub: Subscriber) => void;
}

const ExpiryTracking: React.FC<ExpiryTrackingProps> = ({ subscribers, onUpdate }) => {
  const [renewingId, setRenewingId] = useState<string | null>(null);

  const getDaysRemaining = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const expiringSubscribers = subscribers
    .map(s => ({ ...s, daysRemaining: getDaysRemaining(s.expiryDate) }))
    .filter(s => s.daysRemaining <= 10 || s.status === SubscriptionStatus.EXPIRED)
    .sort((a, b) => a.daysRemaining - b.daysRemaining);

  const handleRenew = (sub: Subscriber) => {
    setRenewingId(sub.id);
    setTimeout(() => {
      const newExpiry = new Date(sub.expiryDate);
      if (sub.status === SubscriptionStatus.EXPIRED) {
        const now = new Date();
        newExpiry.setTime(now.getTime());
      }
      newExpiry.setMonth(newExpiry.getMonth() + 1);

      onUpdate({
        ...sub,
        status: SubscriptionStatus.ACTIVE,
        expiryDate: newExpiry.toISOString().split('T')[0]
      });
      setRenewingId(null);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">متابعة انتهاء الخدمة</h2>
          <p className="text-slate-500">قائمة المشتركين المنتهية اشتراكاتهم أو التي شارفت على الانتهاء.</p>
        </div>
        <div className="flex space-x-3 space-x-reverse text-sm">
          <div className="flex items-center space-x-2 space-x-reverse bg-rose-50 text-rose-700 px-3 py-1 rounded-lg border border-rose-100 font-medium">
            <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
            <span>منتهي</span>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse bg-amber-50 text-amber-700 px-3 py-1 rounded-lg border border-amber-100 font-medium">
            <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
            <span>شارف على الانتهاء</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">المشترك</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">تاريخ الانتهاء</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">الحالة الزمنية</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">رقم التواصل</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expiringSubscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${sub.daysRemaining < 0 ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                        {sub.name[0]}
                      </div>
                      <span className="text-sm font-medium">{sub.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-mono">{sub.expiryDate}</td>
                  <td className="px-6 py-4">
                    {sub.daysRemaining < 0 ? (
                      <span className="flex items-center space-x-1 space-x-reverse text-rose-600 text-xs font-bold">
                        <AlertTriangle size={14} />
                        <span>منتهي منذ {Math.abs(sub.daysRemaining)} أيام</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 space-x-reverse text-amber-600 text-xs font-bold">
                        <Clock size={14} />
                        <span>متبقي {sub.daysRemaining} أيام</span>
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">{sub.phone}</td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleRenew(sub)}
                      disabled={renewingId === sub.id}
                      className={`flex items-center space-x-2 space-x-reverse bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition-all ${renewingId === sub.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {renewingId === sub.id ? <RefreshCw className="animate-spin" size={14} /> : <RefreshCw size={14} />}
                      <span>تجديد الاشتراك</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {expiringSubscribers.length === 0 && (
            <div className="py-20 text-center">
              <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-500">
                <CheckCircle size={32} />
              </div>
              <p className="text-slate-500 font-bold">كل الاشتراكات منتظمة حالياً!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpiryTracking;
