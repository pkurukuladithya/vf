import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { reportService } from '../api';
import { PenTool, CheckCircle, ArrowLeft, Calendar, FileText, UserCircle } from 'lucide-react';

export default function ReportForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const [formData, setFormData] = useState({
    patient_name: '',
    patient_gender: 'Male',
    doctor_name: '',
    doctor_registration_number: '',
    final_diagnosis: '',
    clinical_observations: '',
    doctor_comments: '',
    treatment_plan: ''
  });
  
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      reportService.getReport(id).then(data => {
        if (data.is_approved) {
          alert("This report is approved and cannot be edited.");
          navigate('/');
        } else {
          setFormData(data);
        }
      }).catch(err => {
        console.error(err);
        navigate('/');
      }).finally(() => setLoading(false));
    }
  }, [id, navigate, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (approve = false) => {
    try {
      setSaving(true);
      let reportId = id;
      
      if (isEdit) {
        await reportService.updateReport(id, formData);
      } else {
        const newReport = await reportService.createReport(formData);
        reportId = newReport.report_id;
      }
      
      if (approve) {
        await reportService.approveReport(reportId);
        navigate(`/action/${reportId}`);
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred while saving.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading form...</div>;

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-fade-in px-4 md:px-0">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-200 text-slate-500 rounded-full transition"><ArrowLeft size={20} /></button>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">{isEdit ? 'Edit Report Draft' : 'Create New Report'}</h1>
      </div>

      <div className="card p-8 md:p-10 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
        
        {/* Patient Block */}
        <div className="flex items-center gap-3 mb-6 mt-2">
          <UserCircle className="text-primary-500" size={24} />
          <h3 className="font-bold text-slate-800 text-lg">Patient & Doctor Information</h3>
        </div>
        
        <div className="section-box grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div>
            <label className="label-text mb-2">Patient Full Name</label>
            <input type="text" name="patient_name" value={formData.patient_name} onChange={handleChange} className="input-field" required placeholder="e.g. Amelia Samarasinghe" />
          </div>
          <div>
            <label className="label-text mb-2">Gender</label>
            <select name="patient_gender" value={formData.patient_gender} onChange={handleChange} className="input-field">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="label-text mb-2">Doctor Name</label>
            <input type="text" name="doctor_name" value={formData.doctor_name} onChange={handleChange} className="input-field" required placeholder="e.g. Smith" />
          </div>
          <div>
            <label className="label-text mb-2">Registration No</label>
            <input type="text" name="doctor_registration_number" value={formData.doctor_registration_number} onChange={handleChange} className="input-field" required placeholder="e.g. RM-10255" />
          </div>
        </div>

        {/* Clinical Notes Block */}
        <div className="flex items-center gap-3 mb-6 mt-4">
          <FileText className="text-primary-500" size={24} />
          <h3 className="font-bold text-slate-800 text-lg">Clinical Notes</h3>
        </div>

        <div className="section-box grid grid-cols-1 gap-6">
          <div>
            <label className="label-text mb-2">Final Diagnosis</label>
            <textarea name="final_diagnosis" rows="2" value={formData.final_diagnosis} onChange={handleChange} className="input-field" required placeholder="Enter diagnosis here..."></textarea>
          </div>
          
          <div>
            <label className="label-text mb-2">Clinical Observations</label>
            <textarea name="clinical_observations" rows="3" value={formData.clinical_observations} onChange={handleChange} className="input-field" required placeholder="Enter clinical observations..."></textarea>
          </div>
          
          <div>
            <label className="label-text mb-2">Treatment Plan</label>
            <textarea name="treatment_plan" rows="3" value={formData.treatment_plan} onChange={handleChange} className="input-field" required placeholder="Enter treatment plan..."></textarea>
          </div>
          
          <div>
            <label className="label-text mb-2">Additional Comments</label>
            <textarea name="doctor_comments" rows="2" value={formData.doctor_comments || ''} onChange={handleChange} className="input-field" placeholder="Any other notes..."></textarea>
          </div>
        </div>
        
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-end pt-6 border-t border-slate-100">
          <button 
            type="button" 
            onClick={() => handleSave(false)} 
            disabled={saving}
            className="btn-outline flex items-center justify-center gap-2"
          >
            <PenTool size={18} /> {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button 
            type="button" 
            onClick={() => handleSave(true)} 
            disabled={saving}
            className="btn-primary flex items-center justify-center gap-2 px-8"
          >
            <CheckCircle size={18} /> {saving ? 'Processing...' : 'Finalize & Approve'}
          </button>
        </div>
      </div>
    </div>
  );
}
