import React from 'react';
import { Download, Smartphone, CheckCircle, ExternalLink, X, Code2 } from 'lucide-react';

interface AndroidInstallModalProps {
  onClose: () => void;
}

export const AndroidInstallModal: React.FC<AndroidInstallModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 animate-fade-in select-none">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-t-[32px] sm:rounded-3xl shadow-2xl p-5 space-y-4 animate-slide-up">
        {/* Top Handle */}
        <div className="w-12 h-1.5 rounded-full bg-slate-700/80 mx-auto" />

        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">تثبيت تطبيق أندرويد (Android App)</h3>
              <p className="text-[10px] text-slate-400">تطبيق مؤسسة البرهان العقارية (دير الزور)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Option 1: PWA Direct Install */}
        <div className="bg-slate-800/80 border border-amber-500/30 rounded-2xl p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-amber-400">
            <span className="flex items-center gap-1.5">
              <Download className="w-4 h-4" /> 1. تثبيت مباشر على أندرويد (PWA)
            </span>
            <span className="bg-amber-500/20 px-2 py-0.5 rounded-full text-[10px]">فوري</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            يمكنك إضافة التطبيق مباشرة لمتصفح كروم على جوالك عبر الضغط على قائمة المتصفح (⋮) ثم اختيار <strong className="text-amber-300">"الإضافة إلى الشاشة الرئيسية" (Add to Home Screen)</strong> ليعمل كتطبيق أندرويد مستقل بدون شريط متصفح.
          </p>
        </div>

        {/* Option 2: Build Native APK */}
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
            <span className="flex items-center gap-1.5">
              <Code2 className="w-4 h-4" /> 2. تصدير كـ ملف APK عبر Capacitor
            </span>
            <span className="bg-emerald-500/20 px-2 py-0.5 rounded-full text-[10px]">Android Studio</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            تم تضمين إعدادات <code className="bg-slate-950 px-1 py-0.5 rounded text-amber-300">capacitor.config.json</code> و <code className="bg-slate-950 px-1 py-0.5 rounded text-amber-300">manifest.json</code> بالكامل في المشروع. قم بتنزيل الكود المصدري وتشغيل:
          </p>
          <div className="bg-slate-950 p-2.5 rounded-xl font-mono text-[10px] text-amber-400 border border-slate-800 space-y-1 dir-ltr text-left overflow-x-auto">
            <div>npm install</div>
            <div>npm run build</div>
            <div>npx cap add android</div>
            <div>npx cap copy</div>
            <div>npx cap open android</div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-2xl text-xs transition-colors"
        >
          فهمت، مواصلة استخدام التطبيق
        </button>
      </div>
    </div>
  );
};
