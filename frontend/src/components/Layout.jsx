import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, Settings, CreditCard, User, HelpCircle, Bell, Search, Hexagon } from 'lucide-react';

export default function Layout({ children }) {
  const location = useLocation();

  const isReportsActive = location.pathname === '/' || location.pathname.startsWith('/preview') || location.pathname.startsWith('/action');

  return (
    <div className="h-screen bg-[#f4f7f6] flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#f4f7f6] flex flex-col hidden md:flex shrink-0 border-r border-slate-200/50">
        <div className="p-8 flex items-center gap-3 mb-4">
          <div className="w-8 h-8 text-slate-800 flex items-center justify-center">
             <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
               <path d="M12 2L2 12l10 10 10-10L12 2zm0 14.5L6.5 11 12 5.5 17.5 11 12 16.5z"/>
               <path d="M12 8.5L9.5 11 12 13.5 14.5 11 12 8.5z" fill="white"/>
             </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 font-['Outfit']">Wedakam</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto px-5 py-2">
          <div className="mb-3 px-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CLINICAL</span>
          </div>

          <nav className="space-y-1.5">
            <Link 
              to="/" 
              className={`flex items-center justify-between px-4 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                isReportsActive 
                ? 'bg-white text-primary-600 shadow-sm border border-slate-100/50' 
                : 'text-slate-500 hover:bg-white/60 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText size={18} strokeWidth={isReportsActive ? 2.5 : 2} />
                <span className="text-[13px] tracking-wide">Manage Reports</span>
              </div>
              {isReportsActive && <div className="w-1.5 h-1.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(20,184,166,0.6)]"></div>}
            </Link>

            <Link 
              to="/create" 
              className={`flex items-center justify-between px-4 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                location.pathname === '/create' 
                ? 'bg-white text-primary-600 shadow-sm border border-slate-100/50' 
                : 'text-slate-500 hover:bg-white/60 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard size={18} strokeWidth={location.pathname === '/create' ? 2.5 : 2} />
                <span className="text-[13px] tracking-wide">Create Report</span>
              </div>
              {location.pathname === '/create' && <div className="w-1.5 h-1.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(20,184,166,0.6)]"></div>}
            </Link>

            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-slate-500 hover:bg-white/60 hover:text-slate-800 transition-all duration-300">
              <Users size={18} strokeWidth={2} />
              <span className="text-[13px] tracking-wide">Patients List</span>
            </a>
          </nav>

          <div className="mt-10 mb-3 px-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SYSTEM</span>
          </div>

          <nav className="space-y-1.5">
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-slate-500 hover:bg-white/60 hover:text-slate-800 transition-all duration-300">
              <Settings size={18} strokeWidth={2} />
              <span className="text-[13px] tracking-wide">Settings</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-slate-500 hover:bg-white/60 hover:text-slate-800 transition-all duration-300">
              <CreditCard size={18} strokeWidth={2} />
              <span className="text-[13px] tracking-wide">Billing</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-slate-500 hover:bg-white/60 hover:text-slate-800 transition-all duration-300">
              <HelpCircle size={18} strokeWidth={2} />
              <span className="text-[13px] tracking-wide">Support</span>
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#ffffff] shadow-[0_0_40px_rgba(0,0,0,0.03)] z-10 relative rounded-l-[2rem] md:rounded-l-[3rem] mt-2 mb-2 mr-2 md:ml-0 border border-slate-100 overflow-hidden">
        {/* Top Header */}
        <header className="px-10 py-6 flex items-center justify-between bg-white border-b border-slate-50">
          <div className="flex-1 flex max-w-md">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search reports or patients..." 
                className="w-full bg-[#f4f7f6] hover:bg-[#eef2f0] border-none rounded-full py-3.5 pl-12 pr-6 text-sm focus:bg-white focus:ring-2 focus:ring-primary-100 transition-all duration-300 placeholder:text-slate-400 font-medium outline-none"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-8 pl-6">
            <button className="text-slate-400 hover:text-slate-700 transition relative p-2 rounded-full hover:bg-slate-50">
              <Bell size={22} />
              <span className="absolute top-1 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
            </button>
            <div className="flex items-center gap-4 bg-slate-50 py-1.5 pl-4 pr-1.5 rounded-full border border-slate-100 cursor-pointer hover:bg-white hover:shadow-sm transition-all duration-300 text-left">
              <div className="hidden sm:block">
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block leading-none mb-0.5">LOGGED IN</span>
                 <span className="text-[13px] font-bold text-slate-700 block leading-none">Attending Physician</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white font-bold flex items-center justify-center shadow-md">
                DR
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-auto p-6 md:p-10 bg-slate-50/20">
          <div className="h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
