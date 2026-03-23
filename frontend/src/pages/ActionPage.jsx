import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { reportService } from '../api';
import { Download, Mail, ArrowLeft, Share2 } from 'lucide-react';

export default function ActionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportService.getReport(id).then(data => {
      if (!data.is_approved) {
        alert("This report is not approved yet. Please approve it first.");
        navigate(`/update/${id}`);
      } else {
        setReport(data);
      }
    }).catch(err => {
      console.error(err);
      navigate('/');
    }).finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      const response = await reportService.downloadPdf(id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Medical_Report_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download PDF.");
    } finally {
      setDownloading(false);
    }
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      setSending(true);
      await reportService.sendEmail(id, email);
      alert("Email sent successfully!");
      setEmail('');
    } catch (error) {
      console.error("Email sending failed:", error);
      alert("Failed to send email. Check settings.");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!report) return null;

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-fade-in px-4 md:px-0">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-slate-200 text-slate-500 rounded-full transition"><ArrowLeft size={20} /></button>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Report Distribution</h1>
      </div>

      <div className="card shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 p-8 md:p-10 relative">
        <div className="text-center mb-10 pb-10 border-b border-slate-100">
           <div className="w-16 h-16 bg-primary-50 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary-100 shadow-sm">
             <Share2 size={24} />
           </div>
           <h2 className="text-2xl font-bold text-slate-800">{report.patient_name}'s Report</h2>
           <p className="text-slate-500 font-medium text-sm mt-2">Ref ID: {report.report_id} is approved and ready.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* PDF Download Section */}
          <div className="section-box flex flex-col justify-between items-center text-center p-8">
            <div>
              <div className="w-12 h-12 bg-white text-slate-700 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Download size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Download PDF</h3>
              <p className="text-slate-500 mb-8 text-sm font-medium leading-relaxed">
                Download a formalized PDF formatted for print or personal records.
              </p>
            </div>
            <button 
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="btn-primary w-full flex justify-center items-center gap-2"
            >
              {downloading ? 'Preparing File...' : 'Download File'}
            </button>
          </div>

          {/* Send Email Section */}
          <div className="section-box flex flex-col justify-between items-center text-center p-8">
            <div className="w-full">
              <div className="w-12 h-12 bg-white text-slate-700 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Mail size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Email Document</h3>
              <p className="text-slate-500 mb-6 text-sm font-medium leading-relaxed">
                Send a secure attachment directly to the patient's inbox.
              </p>
              
              <form onSubmit={handleSendEmail} className="w-full space-y-4">
                <input 
                  type="email" 
                  placeholder="Patient's Email Address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field w-full text-center"
                  required 
                />
                <button 
                  type="submit"
                  disabled={sending || !email}
                  className="btn-primary w-full flex justify-center items-center gap-2"
                >
                  {sending ? 'Sending...' : 'Send with Attachment'}
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
