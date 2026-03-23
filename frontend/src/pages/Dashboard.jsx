import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, reportService } from '../api';
import { format } from 'date-fns';
import { Plus, User, FileText, Settings, Settings2, Activity, Calendar, Hash, Trash2 } from 'lucide-react';

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const data = await reportService.getReports();
      setReports(data);
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this report? This action cannot be undone.")) {
      try {
        await reportService.deleteReport(id);
        fetchReports();
      } catch (error) {
        alert("Failed to delete report.");
      }
    }
  };

  const draftReports = reports.filter(r => !r.is_approved);
  const approvedReports = reports.filter(r => r.is_approved);

  const ReportCardItem = ({ report }) => {
    return (
      <div className="card p-6 flex flex-col h-full transform transition-all duration-300">
        
        {/* Card Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center border border-primary-100 shrink-0 shadow-inner">
               <FileText size={20} />
             </div>
             <div>
               <h3 className="font-bold text-slate-800 text-lg leading-tight tracking-tight">Report #{report.report_id}</h3>
               <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full mt-1 inline-block">
                 {format(new Date(report.created_at), 'MMM dd, yyyy')}
               </span>
             </div>
          </div>
          {report.is_approved ? (
            <div className="w-3 h-3 bg-primary-400 border-2 border-white rounded-full shadow-sm" title="Approved"></div>
          ) : (
            <div className="w-3 h-3 bg-amber-400 border-2 border-white rounded-full shadow-sm" title="Drafting"></div>
          )}
        </div>

        {/* Report Content summary */}
        <div className="bg-slate-50/80 rounded-2xl p-4 mb-5 flex-1 border border-slate-100 space-y-3 relative overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none">
             <Activity size={100} />
          </div>

          <div>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">PATIENT</span>
             <p className="text-slate-800 font-semibold text-sm truncate flex items-center gap-2">
                <User size={14} className="text-slate-400" /> {report.patient_name}
             </p>
          </div>
          
          <div>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">DIAGNOSIS</span>
             <p className="text-slate-700 font-medium text-sm line-clamp-2 leading-snug">
               {report.final_diagnosis}
             </p>
          </div>
        </div>

        {/* Action Links */}
        <div className="space-y-1 text-sm text-slate-600 mt-auto">
          <Link to={`/preview/${report.report_id}`} className="flex items-center justify-between py-2 group cursor-pointer hover:text-primary-600 transition-colors rounded-xl px-2 hover:bg-primary-50/50">
            <div className="flex items-center gap-3">
              <FileText size={16} className="text-slate-400 group-hover:text-primary-500 transition-colors" />
              <span className="font-semibold">Review Report</span>
            </div>
            <span className="text-slate-300 group-hover:text-primary-400 transition-colors">&gt;</span>
          </Link>
          
          <div className="w-full h-px bg-slate-100 my-1"></div>

          {!report.is_approved ? (
            <Link to={`/update/${report.report_id}`} className="flex items-center justify-between py-2 group cursor-pointer hover:text-primary-600 transition-colors rounded-xl px-2 hover:bg-primary-50/50">
              <div className="flex items-center gap-3">
                <Settings2 size={16} className="text-slate-400 group-hover:text-primary-500 transition-colors" />
                <span className="font-semibold">Edit Draft Details</span>
              </div>
              <span className="text-slate-300 group-hover:text-primary-400 transition-colors">&gt;</span>
            </Link>
          ) : (
            <Link to={`/action/${report.report_id}`} className="flex items-center justify-between py-2 group cursor-pointer hover:text-primary-600 transition-colors rounded-xl px-2 hover:bg-primary-50/50">
              <div className="flex items-center gap-3">
                <Settings size={16} className="text-slate-400 group-hover:text-primary-500 transition-colors" />
                <span className="font-semibold">Actions & Distribution</span>
              </div>
              <span className="text-slate-300 group-hover:text-primary-400 transition-colors">&gt;</span>
            </Link>
          )}

          <div className="w-full h-px bg-slate-100 my-1"></div>

          {/* Delete Action Wrapper */}
          <button onClick={() => handleDelete(report.report_id)} className="w-full flex items-center justify-between py-2 group cursor-pointer text-red-500 hover:text-red-700 transition-colors rounded-xl px-2 hover:bg-red-50/50">
            <div className="flex items-center gap-3">
              <Trash2 size={16} className="text-red-400 group-hover:text-red-600 transition-colors" />
              <span className="font-semibold">Delete Report</span>
            </div>
            <span className="text-red-300 group-hover:text-red-500 transition-colors">&gt;</span>
          </button>

        </div>
      </div>
    );
  };

  if (loading) return <div className="text-center py-20 text-slate-500 flex items-center justify-center gap-2"><div className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>Loading reports...</div>;

  return (
    <div className="animate-fade-in max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12 bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-white/50 shadow-sm">
        <div>
           <h2 className="text-3xl font-bold text-slate-800 tracking-tight leading-tight">Medical Reports</h2>
           <p className="text-slate-500 font-medium text-sm mt-1">Manage, draft, and issue official patient reports.</p>
        </div>
        <button 
          onClick={() => navigate('/create')}
          className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
        >
          <Plus size={18} strokeWidth={2.5} /> Create Report
        </button>
      </div>

      <div className="space-y-12">
        <section>
          <div className="flex items-center gap-3 mb-6 px-1">
            <h3 className="text-xl font-bold text-slate-800 tracking-tight">Active Drafts</h3>
            <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold shadow-sm">{draftReports.length}</span>
          </div>
          {draftReports.length === 0 ? (
            <div className="text-sm font-medium text-slate-400 px-1 py-8 text-center bg-white/50 backdrop-blur-sm rounded-[2rem] border border-dashed border-slate-200">
               No drafts right now. Click "Create Report" to start a new medical document.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {draftReports.map(r => <ReportCardItem key={r.report_id} report={r} />)}
            </div>
          )}
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6 px-1">
            <h3 className="text-xl font-bold text-slate-800 tracking-tight">Finalized Reports</h3>
            <span className="text-xs bg-primary-100 text-primary-700 px-3 py-1 rounded-full font-bold shadow-sm">{approvedReports.length}</span>
          </div>
          {approvedReports.length === 0 ? (
            <div className="text-sm font-medium text-slate-400 px-1 py-8 text-center bg-white/50 backdrop-blur-sm rounded-[2rem] border border-dashed border-slate-200">
               No approved reports found.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {approvedReports.map(r => <ReportCardItem key={r.report_id} report={r} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
