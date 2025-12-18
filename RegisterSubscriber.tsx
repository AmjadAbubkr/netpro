
import React, { useState } from 'react';
import { UserPlus, Upload, Camera, FileText, CheckCircle, Sparkles, Loader2 } from 'lucide-react';
import { Subscriber, SubscriptionType, SubscriptionStatus } from '../types';
import { analyzeDocument } from '../geminiService';

interface RegisterSubscriberProps {
  onAdd: (sub: Subscriber) => void;
}

const RegisterSubscriber: React.FC<RegisterSubscriberProps> = ({ onAdd }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    type: SubscriptionType.HOME,
    speed: '50 Mbps',
    startDate: new Date().toISOString().split('T')[0],
    durationMonths: 1,
    notes: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = reader.result as string;
        const result = await analyzeDocument(base64);
        if (result) {
          setFormData(prev => ({
            ...prev,
            name: result.name || prev.name,
            phone: result.phone || prev.phone,
            address: result.address || prev.address,
            notes: `تم استخراج البيانات آلياً: ${result.details || ''}`
          }));
        }
      } catch (err) {
        console.error("Scanning error:", err);
      } finally {
        setIsScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const expiry = new Date(formData.startDate);
    expiry.setMonth(expiry.getMonth() + Number(formData.durationMonths));
    
    const newSub: Subscriber = {
      id: Date.now().toString(),
      ...formData,
      status: SubscriptionStatus.ACTIVE,
      expiryDate: expiry.toISOString().split('T')[0]
    };

    onAdd(newSub);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        name: '',
        phone: '',
        address: '',
        type: SubscriptionType.HOME,
        speed: '50 Mbps',
        startDate: new Date().toISOString().split('T')[0],
        durationMonths: 1,
        notes: ''
      });
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* AI Assistance Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white flex items-center justify-between shadow-xl shadow-blue-200">
        <div>
          <h2 className="text-2xl font-bold flex items-center space-x-2 space-x-reverse">
            <Sparkles className="text-amber-300" />
            <span>تسجيل ذكي للمشتركين</span>
          </h2>
          <p className="mt-2 text-blue-100 max-w-md">استخدم الذكاء الاصطناعي لاستخراج بيانات المشترك من الهوية أو عقد الاشتراك تلقائياً لتوفير الوقت.</p>
        </div>
        <div className="relative">
          <input 
            type="file" 
            id="scanner" 
            className="hidden" 
            accept="image/*"
            onChange={handleFileUpload}
          />
          <label 
            htmlFor="scanner" 
            className={`flex items-center space-x-2 space-x-reverse bg-white text-blue-700 px-6 py-3 rounded-xl font-bold cursor-pointer hover:bg-blue-50 transition-all ${isScanning ? 'opacity-50 pointer-events-none' : ''}`}
          >
            {isScanning ? <Loader2 className="animate-spin" /> : <Camera size={20} />}
            <span>{isScanning ? 'جاري المسح الضوئي...' : 'مسح مستند'}</span>
          </label>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8">
          {showSuccess ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">تم تسجيل المشترك بنجاح!</h2>
              <p className="text-slate-500 mt-2">جاري إعادة تعيين النموذج...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">اسم المشترك الكامل</label>
                <input 
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                  placeholder="مثال: محمد أحمد علي"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">رقم الهاتف</label>
                <input 
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  type="tel" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                  placeholder="09XXXXXXXX"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700">العنوان بالتفصيل</label>
                <input 
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                  placeholder="المدينة، الحي، الشارع، رقم المبنى"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">نوع الاشتراك</label>
                <select 
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  <option value={SubscriptionType.HOME}>منزلي</option>
                  <option value={SubscriptionType.BUSINESS}>تجاري</option>
                  <option value={SubscriptionType.PREMIUM}>مميز (Premium)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">السرعة</label>
                <select 
                  name="speed"
                  value={formData.speed}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  <option value="20 Mbps">20 Mbps</option>
                  <option value="50 Mbps">50 Mbps</option>
                  <option value="100 Mbps">100 Mbps</option>
                  <option value="200 Mbps">200 Mbps</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">تاريخ بدء الخدمة</label>
                <input 
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  type="date" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">مدة الاشتراك (بالأشهر)</label>
                <input 
                  name="durationMonths"
                  value={formData.durationMonths}
                  onChange={handleInputChange}
                  type="number" 
                  min="1"
                  max="24"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700">ملاحظات إضافية</label>
                <textarea 
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3} 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  placeholder="أي معلومات إضافية عن موقع المشترك أو تركيب الأسلاك..."
                />
              </div>
              <div className="md:col-span-2 pt-4">
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center justify-center space-x-3 space-x-reverse"
                >
                  <UserPlus size={22} />
                  <span>تأكيد تسجيل المشترك</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegisterSubscriber;
