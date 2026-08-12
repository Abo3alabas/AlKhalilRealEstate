import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Job } from '../types';
import {
  Briefcase,
  MapPin,
  Calendar,
  CheckCircle2,
  DollarSign,
  Send,
  X,
  UserCheck,
} from 'lucide-react';

export const JobsView: React.FC = () => {
  const { t, jobs } = useApp();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Application dialog state
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantExperience, setApplicantExperience] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedJob(null);
      setApplicantName('');
      setApplicantPhone('');
      setApplicantExperience('');
    }, 2200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12 animate-fade-in">
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 p-8 sm:p-12 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 via-slate-900/90 to-slate-950 pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold">
            <Briefcase className="w-4 h-4" />
            <span>{t('jobsTitle')}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            انضم إلى فريق مؤسسة البرهان العقارية المتميز بدير الزور
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            {t('jobsSubtitle')} - نبحث دائماً عن الكفاءات الهندسية، التسويقية والميدانية لشغل الوظائف المتاحة وتطوير القطاع العقاري.
          </p>
        </div>
      </div>

      {/* Jobs List Grid */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[11px] font-bold">
                    {job.type || 'دوام كامل'}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {job.postedDate}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">{job.title}</h3>
                <p className="text-xs text-amber-400 font-semibold">{job.company}</p>

                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{job.location}</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {job.description}
                </p>

                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-xs space-y-1">
                  <span className="font-bold text-amber-400 block">{t('requirements')}</span>
                  <p className="text-slate-400 leading-normal">{job.requirements}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <button
                  onClick={() => setSelectedJob(job)}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/10"
                >
                  <Send className="w-4 h-4" />
                  <span>{t('applyJob')}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">التقديم على وظيفية</h3>
                <p className="text-xs text-amber-400">{selectedJob.title}</p>
              </div>

              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-white text-base">تم تقديم الطلب بنجاح!</h4>
                <p className="text-xs text-slate-300">سيتواصل معك قسم الموارد البشرية لمؤسسة البرهان بدير الزور قريباً.</p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">الاسم الكامل *</label>
                  <input
                    type="text"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    required
                    placeholder="اسمك الثلاثي..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">رقم الهاتف / الواتساب *</label>
                  <input
                    type="text"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    required
                    placeholder="+9639..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">نبذة عن خبراتك وسنة التخرج</label>
                  <textarea
                    rows={3}
                    value={applicantExperience}
                    onChange={(e) => setApplicantExperience(e.target.value)}
                    placeholder="اذكر خبراتك السابقة وأهم المشاريع التي عملت عليها..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3.5 rounded-2xl text-sm shadow-xl transition-all"
                >
                  تأكيد وإرسال طلب التوظيف
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
