import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { reportService } from '../api';
import { ArrowLeft, Clock, Calendar, Activity, PenTool, Hash } from 'lucide-react';
import { format } from 'date-fns';

export default function PreviewReport() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportService.getReport(id).then(data => {
      setReport(data);
    }).catch(err => {
      console.error(err);
      alert("Failed to load report");
      navigate('/');
    }).finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!report) return <div className="p-10 text-center">Report not found.</div>;

  const initials = report.patient_name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-fade-in px-4 md:px-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-200 text-slate-500 rounded-full transition"><ArrowLeft size={20} /></button>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Report Details</h1>
        </div>
      </div>

      <div className="card shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 p-8 md:p-10 relative overflow-visible">
        
        {/* Header Block matching Wedakam Style */}
        <div className="flex items-center justify-between mb-10 pb-8 border-b border-slate-100">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full border border-primary-100 flex items-center justify-center font-bold text-2xl text-primary-600 relative">
              <UserAvatar initials={initials} />
              
              {/* Active dot attached to avatar */}
              {report.is_approved ? (
                <div className="absolute bottom-0 right-1 w-4 h-4 bg-primary-400 border-[3px] border-white rounded-full"></div>
              ) : (
                <div className="absolute bottom-0 right-1 w-4 h-4 bg-amber-400 border-[3px] border-white rounded-full"></div>
              )}
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{report.patient_name}</h2>
              <p className="text-slate-500 text-sm mt-1 mb-2 font-medium">Patient Profile • ID: PT-{report.report_id}</p>
            </div>
          </div>

          <div className="hidden md:block">
            {report.is_approved ? (
              <span className="bg-primary-50 text-primary-600 font-bold uppercase text-xs tracking-wider px-3 py-1.5 rounded-full inline-block">APPROVED</span>
            ) : (
              <span className="bg-amber-50 text-amber-600 font-bold uppercase text-xs tracking-wider px-3 py-1.5 rounded-full inline-block">DRAFTING</span>
            )}
          </div>
        </div>

        {/* Light Box Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="section-box flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white flex flex-col items-center justify-center text-slate-400">
              <Calendar size={18} />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">DATE CREATED</span>
              <span className="font-semibold text-slate-800 text-sm">{format(new Date(report.created_at), 'MM/dd/yyyy')}</span>
            </div>
          </div>
          
          <div className="section-box flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white flex flex-col items-center justify-center text-slate-400">
              <Hash size={18} />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">DOCTOR</span>
              <span className="font-semibold text-slate-800 text-sm">Dr. {report.doctor_name}</span>
            </div>
          </div>

          <div className="section-box flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white flex flex-col items-center justify-center text-slate-400">
              <Activity size={18} />
            </div>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">GENDER</span>
              <span className="font-semibold text-slate-800 text-sm">{report.patient_gender}</span>
            </div>
          </div>
        </div>

        <h3 className="font-bold text-slate-800 mb-4 mt-8 tracking-tight">MEDICAL NOTES</h3>
        
        <div className="section-box mb-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-white flex shrink-0 items-center justify-center text-red-400 shadow-sm mt-0.5">
                  <Activity size={14} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">DIAGNOSIS</span>
                  <p className="text-slate-800 font-medium text-sm leading-relaxed">{report.final_diagnosis}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-white flex shrink-0 items-center justify-center text-primary-500 shadow-sm mt-0.5">
                  <Calendar size={14} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">TREATMENT PLAN</span>
                  <p className="text-slate-800 font-medium text-sm leading-relaxed">{report.treatment_plan}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-white flex shrink-0 items-center justify-center text-green-500 shadow-sm mt-0.5">
                  <Activity size={14} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">OBSERVATIONS</span>
                  <p className="text-slate-800 font-medium text-sm leading-relaxed">{report.clinical_observations}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-white flex shrink-0 items-center justify-center text-slate-400 shadow-sm mt-0.5">
                  <PenTool size={14} />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">COMMENTS</span>
                  <p className="text-slate-800 font-medium text-sm leading-relaxed">{report.doctor_comments || 'N/A'}</p>
                </div>
              </div>

           </div>
        </div>

        <div className="flex justify-end pt-4 gap-4 border-t border-slate-100">
          {!report.is_approved ? (
            <button className="btn-outline flex items-center gap-2" onClick={() => navigate(`/update/${id}`)}>
              <PenTool size={16} /> Edit Draft
            </button>
          ) : (
             <button className="btn-primary flex items-center gap-2 px-8" onClick={() => navigate(`/action/${id}`)}>
               Proceed to Actions
             </button>
          )}
        </div>

      </div>
    </div>
  );
}

// Avatar helper
function UserAvatar({ initials }) {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
       {/* Circle drawn using exact shape matching Wedakam logo circle trace if preferred, otherwise standard HTML */}
       <circle cx="50" cy="50" r="48" fill="white" stroke="currentColor" strokeWidth="1.5" />
       <text x="50" y="50" textAnchor="middle" dominantBaseline="central" fontSize="28" fontWeight="bold" fill="currentColor">{initials}</text>
    </svg>
  );
}
