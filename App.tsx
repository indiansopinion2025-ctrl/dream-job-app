
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Carousel from './components/Carousel';
import ActionGrid from './components/ActionGrid';
import CourseCard from './components/CourseCard';
import { AppSection, Notification, Course, EBook } from './types';
import { COURSES as INITIAL_COURSES, EBOOKS as INITIAL_EBOOKS } from './constants';
import { 
  Send, 
  Bot, 
  Sparkles, 
  BookOpen, 
  FileText, 
  ShoppingBag, 
  ChevronRight, 
  Bell, 
  LogOut,
  CheckCircle, 
  FileDown, 
  Video as VideoIcon, 
  Zap, 
  X, 
  Smartphone, 
  Globe, 
  ShieldCheck, 
  Loader2, 
  LayoutDashboard, 
  Trash2, 
  Plus, 
  ShieldAlert, 
  Lock, 
  User as UserIcon, 
  Radio, 
  File as FileIcon, 
  Link as LinkIcon, 
  Image as ImageIcon, 
  Layers, 
  BarChartHorizontal, 
  Megaphone, 
  Tv, 
  Youtube, 
  Instagram, 
  Facebook 
} from 'lucide-react';
import { getAIHelp } from './services/geminiService';

const ADMIN_CREDENTIALS = {
  id: 'admin',
  password: 'admin123'
};

const SOCIAL_LINKS = [
  { id: 'yt', label: 'YouTube', icon: Youtube, color: 'bg-red-50 text-red-600', url: 'https://youtube.com' },
  { id: 'tg', label: 'Telegram', icon: Send, color: 'bg-blue-50 text-blue-500', url: 'https://t.me' },
  { id: 'ig', label: 'Instagram', icon: Instagram, color: 'bg-pink-50 text-pink-600', url: 'https://instagram.com' },
  { id: 'fb', label: 'Facebook', icon: Facebook, color: 'bg-blue-100 text-blue-700', url: 'https://facebook.com' },
  { id: 'web', label: 'Website', icon: Globe, color: 'bg-slate-100 text-slate-700', url: 'https://dreamjob.com' },
];

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [showPush, setShowPush] = useState(false);
  const [latestPush, setLatestPush] = useState<Notification | null>(null);
  
  // App Data State
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [ebooks, setEbooks] = useState<EBook[]>(INITIAL_EBOOKS);
  const [categories, setCategories] = useState<string[]>(['SSC', 'UP Police', 'UP Lekhpal', 'BANK', 'UPSC', 'RAILWAY']);
  
  // Payment State
  const [checkoutItem, setCheckoutItem] = useState<{ type: 'course' | 'book', item: Course | EBook } | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'selection' | 'processing' | 'success'>('selection');
  const [purchasedIds, setPurchasedIds] = useState<Set<string>>(new Set(['c3', 'b1']));

  // Admin Panel State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminLoginForm, setAdminLoginForm] = useState({ id: '', password: '' });
  const [adminLoginError, setAdminLoginError] = useState('');
  const [isAdminLoggingIn, setIsAdminLoggingIn] = useState(false);
  
  const [adminTab, setAdminTab] = useState<'stats' | 'courses' | 'broadcast'>('stats');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState<'live' | 'video' | 'pdf'>('video');
  const [newContent, setNewContent] = useState({ 
    title: '', 
    price: 0, 
    category: 'SSC', 
    isFree: false, 
    instructor: 'Balram Sir',
    thumbnailUrl: '',
    sourceUrl: '' 
  });

  // Mock Notifications Data
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, title: '🔴 Live Class Started!', message: 'Balram Sir is live for Advanced Maths. Join now!', time: '2 mins ago', type: 'class', isRead: false },
    { id: 2, title: '🆕 New Course Launch', message: 'UPSC CSAT Foundation Batch is now available at 50% discount.', time: '1 hour ago', type: 'course', isRead: false },
    { id: 3, title: '⏳ Test Reminder', message: 'Weekly Mock Test for SSC CGL starts in 30 minutes. Be ready!', time: '3 hours ago', type: 'test', isRead: false },
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      triggerPush('🔥 Hot Deal Alert!', 'Flat 70% OFF on all E-Books for the next 2 hours only!');
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const triggerPush = (title: string, message: string) => {
    const push: Notification = {
      id: Date.now(),
      title,
      message,
      time: 'Just now',
      type: 'info',
      isRead: false
    };
    setLatestPush(push);
    setShowPush(true);
    setTimeout(() => setShowPush(false), 5000);
  };

  const handleAiAsk = async () => {
    if (!aiQuery.trim()) return;
    setIsAiLoading(true);
    setAiResponse(null);
    const response = await getAIHelp(aiQuery);
    setAiResponse(response);
    setIsAiLoading(false);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdminLoggingIn(true);
    setAdminLoginError('');
    
    setTimeout(() => {
      if (adminLoginForm.id === ADMIN_CREDENTIALS.id && adminLoginForm.password === ADMIN_CREDENTIALS.password) {
        setIsAdminAuthenticated(true);
        setIsAdminLoggingIn(false);
      } else {
        setAdminLoginError('Invalid Admin ID or Password');
        setIsAdminLoggingIn(false);
      }
    }, 1000);
  };

  const startCheckout = (type: 'course' | 'book', item: Course | EBook) => {
    setCheckoutItem({ type, item });
    setPaymentStep('selection');
  };

  const completePayment = () => {
    setIsProcessingPayment(true);
    setPaymentStep('processing');
    setTimeout(() => {
      if (checkoutItem) {
        setPurchasedIds(prev => new Set([...prev, checkoutItem.item.id]));
        const newNotif: Notification = {
          id: Date.now(),
          title: '🎊 Payment Successful',
          message: `You have successfully unlocked "${checkoutItem.item.title}".`,
          time: 'Just now',
          type: 'info',
          isRead: false
        };
        setNotifications(prev => [newNotif, ...prev]);
      }
      setPaymentStep('success');
      setIsProcessingPayment(false);
    }, 1500);
  };

  const handleAddContent = () => {
    if (!newContent.title) return;
    if (uploadType === 'pdf') {
      const newBook: EBook = {
        id: `b_${Date.now()}`,
        title: newContent.title,
        type: newContent.isFree ? 'free' : 'paid',
        price: newContent.isFree ? 0 : (newContent.price || 0),
        thumbnail: newContent.thumbnailUrl || `https://picsum.photos/seed/${Date.now()}/300/400`,
        pdfUrl: newContent.sourceUrl || '#'
      };
      setEbooks([newBook, ...ebooks]);
    } else {
      const isLive = uploadType === 'live';
      const courseToAdd: Course = {
        id: `c_${Date.now()}`,
        title: isLive ? `🔴 LIVE: ${newContent.title}` : newContent.title,
        instructor: newContent.instructor,
        price: newContent.isFree ? 0 : (newContent.price || 0),
        rating: 5.0,
        thumbnail: newContent.thumbnailUrl || `https://picsum.photos/seed/${Date.now()}/400/225`,
        isFree: newContent.isFree,
        category: newContent.category,
      };
      setCourses([courseToAdd, ...courses]);
    }
    setShowUploadModal(false);
    setNewContent({ title: '', price: 0, category: 'SSC', isFree: false, instructor: 'Balram Sir', thumbnailUrl: '', sourceUrl: '' });
  };

  const renderHome = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <Carousel />
      <ActionGrid onItemClick={(id) => {
        if (id === '1') setActiveSection(AppSection.COURSES);
        else if (id === '2') setActiveSection(AppSection.COURSES); // Could filter for free
        else if (id === '4') setActiveSection(AppSection.BOOKS);
        else if (id === '5') setActiveSection(AppSection.BOOKS);
        else if (id === '9') setActiveSection(AppSection.PROFILE);
        else triggerPush('Coming Soon', 'Section is being updated by Balram Sir!');
      }} />
      
      <div className="px-4 space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-black text-slate-900 tracking-tight">Recommended</h2>
          <button onClick={() => setActiveSection(AppSection.COURSES)} className="text-blue-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
            See All <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1">
          {courses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              compact 
              isPurchased={purchasedIds.has(course.id)} 
              onPurchase={(c) => startCheckout('course', c)}
              onView={(c) => { setActiveSection(AppSection.MY_COURSES); }}
            />
          ))}
        </div>
      </div>

      <div className="px-4 space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-black text-slate-900 tracking-tight">E-Books</h2>
          <button onClick={() => setActiveSection(AppSection.BOOKS)} className="text-blue-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
            See All <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {ebooks.slice(0, 2).map(book => {
            const isPurchased = purchasedIds.has(book.id);
            return (
              <div key={book.id} className="bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm flex flex-col group active:scale-95 transition-all">
                <img src={book.thumbnail} alt={book.title} className="w-full h-44 object-cover rounded-[24px] mb-4 shadow-sm" />
                <h3 className="text-[11px] font-black text-slate-800 line-clamp-2 leading-tight h-8">{book.title}</h3>
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <span className="text-[11px] font-black text-blue-700">{isPurchased || book.type === 'free' ? 'FREE' : `₹${book.price}`}</span>
                  <button 
                    onClick={() => isPurchased || book.type === 'free' ? null : startCheckout('book', book)} 
                    className={`p-2.5 rounded-2xl shadow-sm transition-all ${isPurchased || book.type === 'free' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white'}`}
                  >
                    {isPurchased || book.type === 'free' ? <FileDown className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="animate-in slide-in-from-bottom-5 duration-500">
      <div className="bg-gradient-to-b from-blue-800 to-blue-700 p-8 pb-12">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-[32px] bg-white border-4 border-white/20 overflow-hidden shadow-2xl">
            <img src="https://i.pravatar.cc/200?u=balram_student" alt="Student" />
          </div>
          <div className="text-white">
            <h2 className="text-2xl font-black tracking-tight leading-none">Aman Kumar</h2>
            <p className="text-blue-200 text-xs mt-2 font-bold uppercase tracking-widest">SSC Aspirant</p>
            <div className="mt-4 flex gap-2">
               <span className="bg-yellow-400 text-yellow-900 text-[9px] font-black px-2.5 py-1 rounded-full shadow-lg">GOLD MEMBER</span>
               <span className="bg-white/10 text-white text-[9px] font-black px-2.5 py-1 rounded-full backdrop-blur-md">LVL 24</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="px-4 -mt-6">
        <div className="bg-white rounded-[40px] shadow-xl shadow-blue-900/5 p-8 grid grid-cols-3 divide-x divide-slate-100">
          <div className="flex flex-col items-center">
            <span className="text-xl font-black text-blue-800">{courses.filter(c => purchasedIds.has(c.id)).length}</span>
            <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">Courses</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-black text-blue-800">45</span>
            <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">Tests</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-black text-blue-800">2.4k</span>
            <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">XP</span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <button onClick={() => setActiveSection(AppSection.MY_COURSES)} className="w-full bg-white p-6 rounded-[32px] border border-slate-100 flex items-center justify-between active:scale-95 transition-all shadow-sm">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><BookOpen className="w-6 h-6" /></div>
              <span className="text-sm font-black text-slate-700">My Study Library</span>
           </div>
           <ChevronRight className="w-5 h-5 text-slate-400" />
        </button>
        <button onClick={() => setActiveSection(AppSection.NOTIFICATIONS)} className="w-full bg-white p-6 rounded-[32px] border border-slate-100 flex items-center justify-between active:scale-95 transition-all shadow-sm">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center"><Bell className="w-6 h-6" /></div>
              <span className="text-sm font-black text-slate-700">Recent Notifications</span>
           </div>
           <ChevronRight className="w-5 h-5 text-slate-400" />
        </button>
        <button onClick={() => setActiveSection(AppSection.ADMIN)} className="w-full bg-slate-900 text-white p-6 rounded-[32px] flex items-center justify-between active:scale-95 transition-all shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center"><LayoutDashboard className="w-6 h-6" /></div>
            <span className="text-sm font-black">Management Portal</span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-600" />
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case AppSection.ADMIN: return isAdminAuthenticated ? renderAdminPanel() : renderAdminLogin();
      case AppSection.COURSES: return (
        <div className="p-4 space-y-6 animate-in slide-in-from-right duration-500">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center"><VideoIcon className="w-7 h-7" /></div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Premium Batches</h2>
          </div>
          <div className="space-y-4 pb-20">
            {courses.map(course => <CourseCard key={course.id} course={course} isPurchased={purchasedIds.has(course.id)} onPurchase={(c) => startCheckout('course', c)} />)}
          </div>
        </div>
      );
      case AppSection.BOOKS: return (
        <div className="p-4 space-y-6 animate-in slide-in-from-right duration-500">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center"><FileText className="w-7 h-7" /></div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Digital Library</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 pb-20">
            {ebooks.map(book => {
              const isPurchased = purchasedIds.has(book.id);
              return (
                <div key={book.id} className="bg-white p-4 rounded-[40px] border border-slate-100 shadow-sm flex flex-col group">
                  <img src={book.thumbnail} alt={book.title} className="w-full h-48 object-cover rounded-[32px] mb-4" />
                  <h3 className="text-[11px] font-black text-slate-800 line-clamp-2 leading-tight">{book.title}</h3>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-[11px] font-black text-blue-700">{isPurchased || book.type === 'free' ? 'FREE' : `₹${book.price}`}</span>
                    <button onClick={() => isPurchased || book.type === 'free' ? null : startCheckout('book', book)} className={`p-3 rounded-2xl transition-all ${isPurchased || book.type === 'free' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>{isPurchased || book.type === 'free' ? <FileDown className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}</button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      );
      case AppSection.HELP: return (
        <div className="p-6 flex flex-col h-full bg-slate-50 animate-in zoom-in duration-500">
          <div className="flex flex-col items-center justify-center text-center mt-8 space-y-6">
            <div className="w-28 h-28 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-[48px] flex items-center justify-center shadow-2xl animate-bounce-slow border-4 border-white"><Bot className="w-14 h-14 text-white" /></div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Balram AI</h2>
          </div>
          <div className="mt-12 bg-white p-8 rounded-[48px] shadow-xl space-y-6 border border-slate-100">
            <textarea value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} placeholder="How to prepare for SSC Maths?" className="w-full bg-slate-50 border border-slate-100 rounded-[32px] p-6 text-sm font-bold focus:ring-4 focus:ring-blue-50 h-40 outline-none transition-all resize-none shadow-inner" />
            <button onClick={handleAiAsk} disabled={isAiLoading || !aiQuery.trim()} className="w-full bg-blue-600 text-white py-5 rounded-[32px] font-black shadow-2xl active:scale-95 transition-all">
              {isAiLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />} Ask Balram Sir
            </button>
            {aiResponse && <div className="p-6 bg-blue-50 border border-blue-100 rounded-[32px] text-xs font-bold leading-relaxed text-blue-900 animate-in fade-in zoom-in duration-300">"{aiResponse}"</div>}
          </div>
        </div>
      );
      case AppSection.MY_COURSES: return (
        <div className="p-4 space-y-6 animate-in slide-in-from-bottom-10 duration-500">
           <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center shadow-inner"><ShoppingBag className="w-7 h-7" /></div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">My Purchases</h2>
          </div>
          <div className="space-y-4 pb-20">
            {courses.filter(c => purchasedIds.has(c.id)).map(course => <CourseCard key={course.id} course={course} isPurchased onView={() => {}} />)}
            {ebooks.filter(b => purchasedIds.has(b.id)).map(book => (
              <div key={book.id} className="bg-white p-5 rounded-[32px] border border-slate-100 flex items-center gap-4">
                 <img src={book.thumbnail} className="w-16 h-16 rounded-2xl object-cover" />
                 <div className="flex-1">
                    <h4 className="text-sm font-black text-slate-900">{book.title}</h4>
                    <span className="text-[10px] font-bold text-emerald-600">UNLOCKED</span>
                 </div>
                 <button className="p-3 bg-blue-50 text-blue-600 rounded-xl"><FileDown className="w-5 h-5" /></button>
              </div>
            ))}
          </div>
        </div>
      );
      case AppSection.NOTIFICATIONS: return (
        <div className="p-4 space-y-6 animate-in slide-in-from-right duration-500 pb-24">
           <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-red-100 text-red-700 rounded-2xl flex items-center justify-center"><Bell className="w-7 h-7" /></div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Alerts</h2>
          </div>
          {notifications.map(n => (
            <div key={n.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex gap-4">
               <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${n.type === 'class' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                  {n.type === 'class' ? <VideoIcon className="w-6 h-6" /> : <Zap className="w-6 h-6" />}
               </div>
               <div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-black text-slate-900 leading-none">{n.title}</h4>
                    <span className="text-[9px] font-bold text-slate-400 uppercase whitespace-nowrap ml-2">{n.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">{n.message}</p>
               </div>
            </div>
          ))}
        </div>
      );
      case AppSection.PROFILE: return renderProfile();
      default: return renderHome();
    }
  };

  const renderAdminLogin = () => (
    <div className="flex flex-col items-center justify-center h-full bg-slate-900 p-8 text-white">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/50"><Lock className="w-8 h-8" /></div>
          <h2 className="text-3xl font-black tracking-tighter">ADMIN PORTAL</h2>
        </div>
        <form onSubmit={handleAdminLogin} className="space-y-4">
          <input type="text" placeholder="Admin ID" className="w-full bg-slate-800 p-6 rounded-3xl outline-none font-bold" value={adminLoginForm.id} onChange={e => setAdminLoginForm({...adminLoginForm, id: e.target.value})} />
          <input type="password" placeholder="Key" className="w-full bg-slate-800 p-6 rounded-3xl outline-none font-bold" value={adminLoginForm.password} onChange={e => setAdminLoginForm({...adminLoginForm, password: e.target.value})} />
          {adminLoginError && <p className="text-red-400 text-center text-xs font-bold">{adminLoginError}</p>}
          <button type="submit" className="w-full bg-blue-600 py-6 rounded-3xl font-black shadow-xl active:scale-95 transition-all">Authorize Access</button>
          <button type="button" onClick={() => setActiveSection(AppSection.HOME)} className="w-full bg-transparent text-slate-500 py-4 font-bold text-xs uppercase tracking-widest">Back to App</button>
        </form>
      </div>
    </div>
  );

  const renderAdminPanel = () => (
    <div className="bg-slate-50 min-h-full pb-20 animate-in fade-in duration-500">
      <div className="bg-slate-900 p-8 pt-12 pb-20 text-white rounded-b-[64px]">
        <div className="flex justify-between items-center mb-8">
           <h2 className="text-3xl font-black tracking-tighter">Manager</h2>
           <button onClick={() => setIsAdminAuthenticated(false)} className="p-4 bg-white/10 rounded-2xl"><LogOut className="w-6 h-6" /></button>
        </div>
        <div className="flex gap-2">
          {['stats', 'courses', 'broadcast'].map(tab => (
            <button key={tab} onClick={() => setAdminTab(tab as any)} className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${adminTab === tab ? 'bg-blue-600 text-white' : 'bg-white/10 text-white/60'}`}>{tab}</button>
          ))}
        </div>
      </div>
      
      <div className="p-6 -mt-12 space-y-6">
        {adminTab === 'stats' && (
           <div className="grid grid-cols-2 gap-4">
             <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex flex-col gap-2">
               <span className="text-[10px] font-black text-slate-400 uppercase">Enrollments</span>
               <span className="text-3xl font-black text-slate-900">1.2k</span>
             </div>
             <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex flex-col gap-2">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live</span>
               <span className="text-3xl font-black text-blue-600">450+</span>
             </div>
           </div>
        )}
        
        {adminTab === 'courses' && (
           <div className="space-y-4">
             <button onClick={() => setShowUploadModal(true)} className="w-full bg-blue-600 text-white p-6 rounded-[32px] font-black text-sm flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all"><Plus className="w-5 h-5" /> Add New Content</button>
             <div className="space-y-3">
               {courses.map(c => (
                 <div key={c.id} className="bg-white p-5 rounded-[32px] border border-slate-100 flex items-center gap-4">
                   <img src={c.thumbnail} className="w-14 h-14 rounded-2xl object-cover" />
                   <div className="flex-1">
                     <span className="block text-[11px] font-black text-slate-900 line-clamp-1">{c.title}</span>
                     <span className="text-[10px] text-slate-400 font-bold">{c.category}</span>
                   </div>
                   <button className="p-3 bg-red-50 text-red-500 rounded-xl"><Trash2 className="w-4 h-4" /></button>
                 </div>
               ))}
             </div>
           </div>
        )}
      </div>

      {showUploadModal && (
        <div className="fixed inset-0 z-[200] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-6">
           <div className="bg-white w-full max-w-sm rounded-[56px] p-10 shadow-2xl">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-2xl font-black tracking-tighter text-slate-900">Publish</h3>
               <button onClick={() => setShowUploadModal(false)} className="p-4 bg-slate-50 rounded-2xl text-slate-400"><X className="w-6 h-6" /></button>
             </div>
             
             <div className="flex gap-2 mb-6">
                {['video', 'live', 'pdf'].map(type => (
                  <button key={type} onClick={() => setUploadType(type as any)} className={`flex-1 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${uploadType === type ? 'bg-blue-600 text-white border-blue-600 shadow-lg' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>{type}</button>
                ))}
             </div>

             <div className="space-y-4">
               <input type="text" placeholder="Title" className="w-full bg-slate-50 p-5 rounded-3xl outline-none font-bold text-sm" value={newContent.title} onChange={e => setNewContent({...newContent, title: e.target.value})} />
               <select className="w-full bg-slate-50 p-5 rounded-3xl outline-none font-bold text-sm" value={newContent.category} onChange={e => setNewContent({...newContent, category: e.target.value})}>
                 {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
               </select>
               <input type="number" placeholder="Price (₹)" className="w-full bg-slate-50 p-5 rounded-3xl outline-none font-bold text-sm" value={newContent.price} onChange={e => setNewContent({...newContent, price: parseInt(e.target.value) || 0})} />
               <button onClick={handleAddContent} className="w-full bg-blue-600 text-white py-6 rounded-3xl font-black text-base shadow-xl active:scale-95 transition-all">Upload Now</button>
             </div>
           </div>
        </div>
      )}
    </div>
  );

  const renderCheckout = () => {
    if (!checkoutItem) return null;
    return (
      <div className="fixed inset-0 z-[150] bg-slate-900/80 backdrop-blur-md flex items-end justify-center">
        <div className="bg-white w-full max-w-md rounded-t-[56px] p-10 animate-in slide-in-from-bottom duration-500 shadow-2xl">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Purchase</h3>
              <button onClick={() => setCheckoutItem(null)} className="p-4 bg-slate-50 rounded-2xl text-slate-400"><X className="w-6 h-6" /></button>
            </div>
            {paymentStep === 'selection' && (
              <div className="space-y-8">
                <div className="bg-slate-50 p-6 rounded-[40px] flex items-center gap-6 shadow-inner">
                  <img src={checkoutItem.item.thumbnail} className="w-20 h-20 rounded-[28px] object-cover shadow-lg" alt="" />
                  <div>
                    <h4 className="text-[12px] font-black text-slate-900 leading-tight">{checkoutItem.item.title}</h4>
                    <p className="text-blue-700 font-black text-xl mt-2 tracking-tight">₹{checkoutItem.item.price}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <button onClick={completePayment} className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[32px] flex items-center justify-between group active:scale-95 transition-all shadow-sm">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-white text-blue-600 rounded-[22px] flex items-center justify-center shadow-md"><Smartphone className="w-7 h-7" /></div>
                      <span className="block text-[13px] font-black text-slate-800">PhonePe / UPI</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300" />
                  </button>
                </div>
              </div>
            )}
            {paymentStep === 'processing' && <div className="py-24 flex flex-col items-center"><Loader2 className="w-16 h-16 text-blue-600 animate-spin" /><h4 className="mt-8 font-black text-slate-900 uppercase tracking-widest text-[10px]">Processing...</h4></div>}
            {paymentStep === 'success' && <div className="py-12 flex flex-col items-center text-center animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-emerald-100 rounded-[40px] flex items-center justify-center mb-10 shadow-xl shadow-emerald-100"><CheckCircle className="w-12 h-12 text-emerald-600" /></div>
              <h4 className="text-3xl font-black text-slate-900 tracking-tighter">Success!</h4>
              <button onClick={() => { setCheckoutItem(null); setActiveSection(AppSection.MY_COURSES); }} className="w-full bg-blue-600 text-white py-6 rounded-[32px] font-black shadow-2xl active:scale-95 transition-all">Go to My Study Area</button>
            </div>}
        </div>
      </div>
    );
  };

  return (
    <Layout 
      activeSection={activeSection} 
      onNavigate={setActiveSection}
      title={activeSection === AppSection.PROFILE ? "Profile" : activeSection === AppSection.ADMIN ? (isAdminAuthenticated ? "Management" : "Admin Portal") : "DREAM JOB"}
      hasUnreadNotifications={notifications.some(n => !n.isRead)}
    >
      {showPush && latestPush && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-[40px] shadow-2xl z-[1000] ring-1 ring-slate-100 p-6 animate-in slide-in-from-top-10 duration-500 cursor-pointer" onClick={() => { setActiveSection(AppSection.NOTIFICATIONS); setShowPush(false); }}>
          <div className="flex gap-5"><div className="bg-blue-600 p-4 rounded-[24px] h-fit"><Sparkles className="w-6 h-6 text-white" /></div><div className="flex-1"><h4 className="text-[12px] font-black mt-1 text-slate-900">{latestPush.title}</h4><p className="text-[11px] text-slate-500 font-medium line-clamp-2 mt-1 leading-relaxed">{latestPush.message}</p></div></div>
        </div>
      )}
      {renderCheckout()}
      {renderContent()}
    </Layout>
  );
};

export default App;
