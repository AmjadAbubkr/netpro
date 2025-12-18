
import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Trash2, Edit2, Phone, MapPin } from 'lucide-react';
import { Subscriber, SubscriptionStatus } from '../types';

interface SubscriberListProps {
  subscribers: Subscriber[];
  onDelete: (id: string) => void;
  onUpdate: (sub: Subscriber) => void;
}

const SubscriberList: React.FC<SubscriberListProps> = ({ subscribers, onDelete, onUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredSubscribers = subscribers.filter(s => {
    const matchesSearch = s.name.includes(searchTerm) || s.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center space-x-4 space-x-reverse flex-1 min-w-[300px]">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="ابحث بالاسم أو رقم الهاتف..." 
              className="w-full pr-10 pl-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">كل الحالات</option>
            <option value={SubscriptionStatus.ACTIVE}>نشط</option>
            <option value={SubscriptionStatus.EXPIRED}>منتهي</option>
            <option value={SubscriptionStatus.SUSPENDED}>موقوف</option>
          </select>
        </div>
        <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl flex items-center space-x-2 space-x-reverse hover:bg-slate-200 transition-colors">
          <Filter size={18} />
          <span>تصفية متقدمة</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredSubscribers.map(sub => (
          <div key={sub.id} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all relative group">
            <div className="absolute top-4 left-4 flex space-x-2">
              <button 
                onClick={() => onDelete(sub.id)}
                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
            
            <div className="flex items-center space-x-4 space-x-reverse mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl">
                {sub.name[0]}
              </div>
              <div>
                <h3 className="font-bold text-lg">{sub.name}</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  sub.status === SubscriptionStatus.ACTIVE ? 'bg-emerald-100 text-emerald-700' : 
                  sub.status === SubscriptionStatus.EXPIRED ? 'bg-rose-100 text-rose-700' : 
                  'bg-slate-100 text-slate-700'
                }`}>
                  {sub.status}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Phone size={14} className="text-slate-400" />
                <span>{sub.phone}</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <MapPin size={14} className="text-slate-400" />
                <span>{sub.address}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold">نوع الاشتراك</p>
                <p className="text-sm font-semibold">{sub.type} - {sub.speed}</p>
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 uppercase font-bold">تاريخ الانتهاء</p>
                <p className={`text-sm font-semibold ${sub.status === SubscriptionStatus.EXPIRED ? 'text-rose-600' : 'text-slate-700'}`}>
                  {sub.expiryDate}
                </p>
              </div>
            </div>

            <button className="w-full mt-6 py-2 bg-slate-50 text-slate-700 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-all">
              عرض التفاصيل الكاملة
            </button>
          </div>
        ))}
      </div>

      {filteredSubscribers.length === 0 && (
        <div className="text-center py-20">
          <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-slate-400" />
          </div>
          <h3 className="text-xl font-bold text-slate-700">لم يتم العثور على نتائج</h3>
          <p className="text-slate-500 mt-2">حاول البحث بكلمات أخرى أو تغيير الفلتر.</p>
        </div>
      )}
    </div>
  );
};

export default SubscriberList;
