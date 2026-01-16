
import React from 'react';
import { Menu, Bell, Home, BookOpen, HelpCircle, User, Search, ShoppingBag } from 'lucide-react';
import { AppSection } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  title?: string;
  hasUnreadNotifications?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, activeSection, onNavigate, title = "DREAM JOB", hasUnreadNotifications = true }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl relative overflow-hidden">
      {/* Top Header */}
      <header className="bg-white text-slate-900 px-6 pt-10 pb-4 flex items-center justify-between sticky top-0 z-[100] backdrop-blur-md bg-white/90">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-900 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-900/20">
             <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter leading-none">{title}</h1>
            <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest mt-1 block">Balram Sir</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative cursor-pointer p-3 bg-slate-50 rounded-2xl" onClick={() => onNavigate(AppSection.NOTIFICATIONS)}>
            <Bell className={`w-5 h-5 ${activeSection === AppSection.NOTIFICATIONS ? 'text-blue-600' : 'text-slate-400'}`} />
            {hasUnreadNotifications && (
              <span className="absolute top-2 right-2 bg-red-500 text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-full border-2 border-white text-white">
                3
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-slate-50 no-scrollbar pb-32">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/80 backdrop-blur-2xl border-t border-slate-100 flex justify-around py-4 px-2 z-[1000] shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
        <button 
          onClick={() => onNavigate(AppSection.HOME)}
          className={`flex flex-col items-center gap-1.5 flex-1 transition-all ${activeSection === AppSection.HOME ? 'text-blue-700 scale-110' : 'text-slate-300'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-[8px] font-black uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => onNavigate(AppSection.COURSES)}
          className={`flex flex-col items-center gap-1.5 flex-1 transition-all ${activeSection === AppSection.COURSES ? 'text-blue-700 scale-110' : 'text-slate-300'}`}
        >
          <BookOpen className="w-6 h-6" />
          <span className="text-[8px] font-black uppercase tracking-widest">Batches</span>
        </button>
        
        <button 
          onClick={() => onNavigate(AppSection.HELP)}
          className={`flex flex-col items-center gap-1.5 flex-1 transition-all ${activeSection === AppSection.HELP ? 'text-blue-700 scale-110' : 'text-slate-300'}`}
        >
          <HelpCircle className="w-6 h-6" />
          <span className="text-[8px] font-black uppercase tracking-widest">AI Doubts</span>
        </button>
        
        <button 
          onClick={() => onNavigate(AppSection.PROFILE)}
          className={`flex flex-col items-center gap-1.5 flex-1 transition-all ${activeSection === AppSection.PROFILE ? 'text-blue-700 scale-110' : 'text-slate-300'}`}
        >
          <User className="w-6 h-6" />
          <span className="text-[8px] font-black uppercase tracking-widest">Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
