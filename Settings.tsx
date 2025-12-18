
import React from 'react';
import { Bell, Shield, Smartphone, Globe, Info } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold">إعدادات النظام</h2>
        </div>
        <div className="divide-y divide-slate-100">
          <SettingsSection 
            icon={<Bell className="text-blue-500" />} 
            title="التنبيهات" 
            desc="إدارة تنبيهات النظام والبريد الإلكتروني." 
          />
          <SettingsSection 
            icon={<Shield className="text-emerald-500" />} 
            title="الأمان والخصوصية" 
            desc="تغيير كلمة المرور وإعدادات الدخول الثنائي." 
          />
          <SettingsSection 
            icon={<Smartphone className="text-indigo-500" />} 
            title="تكامل الرسائل" 
            desc="إعداد خدمة SMS لتذكير المشتركين تلقائياً." 
          />
          <SettingsSection 
            icon={<Globe className="text-amber-500" />} 
            title="باقة الأسعار" 
            desc="تعديل أنواع الاشتراكات والسرعات والأسعار المتاحة." 
          />
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-2xl p-8 flex items-center justify-between">
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center">
            <Info size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold">نت برو برو v2.4.0</h3>
            <p className="text-slate-400 text-sm mt-1">نسخة مرخصة لشركة "أفق الإنترنت" المحدودة.</p>
          </div>
        </div>
        <button className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-700 transition-all border border-slate-700">
          التحقق من التحديثات
        </button>
      </div>
    </div>
  );
};

const SettingsSection: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors">
    <div className="flex items-center space-x-4 space-x-reverse">
      <div className="p-3 bg-slate-50 rounded-xl">{icon}</div>
      <div className="text-right">
        <h4 className="font-bold text-slate-800">{title}</h4>
        <p className="text-slate-500 text-sm mt-1">{desc}</p>
      </div>
    </div>
    <div className="text-slate-400">
      <Globe size={20} className="rotate-180" />
    </div>
  </button>
);

export default Settings;
