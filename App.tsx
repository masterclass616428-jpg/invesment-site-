
import React, { useState, useEffect } from 'react';
import { AppView, User, InvestmentPlan } from './types';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Plans from './pages/Plans';
import Wallet from './pages/Wallet';
import Tasks from './pages/Tasks';
import Docs from './pages/Docs';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LOGIN);
  const [user, setUser] = useState<User | null>(null);
  
  // Input states for visibility and control
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass] = useState('');

  // Simple Mock Login Logic
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      id: '1',
      username: regName || 'Abir Hasan',
      phone: loginPhone || regPhone || '01712345678',
      balance: 1550,
      referralCode: 'ABIR2023',
      role: 'user'
    });
    setView(AppView.DASHBOARD);
  };

  const handleBuyPlan = (plan: InvestmentPlan) => {
    if (!user) return;
    if (user.balance < plan.price) {
      alert('পর্যাপ্ত ব্যালেন্স নেই! দয়া করে ডিপোজিট করুন।');
      setView(AppView.WALLET);
      return;
    }
    setUser({ ...user, balance: user.balance - plan.price, activePlanId: plan.id });
    alert(`${plan.name} সফলভাবে কেনা হয়েছে!`);
    setView(AppView.DASHBOARD);
  };

  const renderView = () => {
    if (!user && (view !== AppView.LOGIN && view !== AppView.REGISTER && view !== AppView.DOCS)) {
        return renderLogin();
    }

    switch (view) {
      case AppView.LOGIN: return renderLogin();
      case AppView.REGISTER: return renderRegister();
      case AppView.DASHBOARD: return <Dashboard user={user!} setView={setView} />;
      case AppView.PLANS: return <Plans onBuy={handleBuyPlan} />;
      case AppView.TASKS: return <Tasks />;
      case AppView.WALLET: return <Wallet />;
      case AppView.TEAM: return <TeamView user={user!} />;
      case AppView.PROFILE: return <ProfileView user={user!} onLogout={() => { setUser(null); setView(AppView.LOGIN); }} setView={setView} />;
      case AppView.DOCS: return <Docs />;
      default: return <Dashboard user={user!} setView={setView} />;
    }
  };

  const renderLogin = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <div className="w-20 h-20 pink-gradient rounded-3xl mx-auto flex items-center justify-center shadow-xl rotate-12 mb-6">
             <span className="text-3xl font-bold text-white -rotate-12">IB</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">InvestBangla</h2>
          <p className="text-gray-500 mt-2">আপনার নিরাপদ ইনভেস্টমেন্ট সঙ্গী</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="text" 
            placeholder="ফোন নাম্বার" 
            value={loginPhone}
            onChange={(e) => setLoginPhone(e.target.value)}
            className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400" 
            required 
          />
          <input 
            type="password" 
            placeholder="পাসওয়ার্ড" 
            value={loginPass}
            onChange={(e) => setLoginPass(e.target.value)}
            className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400" 
            required 
          />
          <button type="submit" className="w-full bg-pink-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all">লগইন করুন</button>
        </form>
        <div className="text-center space-y-4">
          <p className="text-sm text-gray-500">একাউন্ট নেই? <button onClick={() => setView(AppView.REGISTER)} className="text-pink-600 font-bold">রেজিস্ট্রেশন করুন</button></p>
          <div className="pt-8 border-t border-gray-100">
             <button onClick={() => { setView(AppView.DOCS); }} className="text-gray-400 text-xs underline">প্ল্যাটফর্ম ডক্স ও শর্তাবলী দেখুন</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRegister = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white">
      <div className="w-full max-w-sm space-y-6">
        <h2 className="text-3xl font-bold text-gray-900">রেজিস্ট্রেশন</h2>
        <form className="space-y-4">
          <input 
            type="text" 
            placeholder="ইউজারনেম" 
            value={regName}
            onChange={(e) => setRegName(e.target.value)}
            className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400" 
          />
          <input 
            type="text" 
            placeholder="ফোন নাম্বার" 
            value={regPhone}
            onChange={(e) => setRegPhone(e.target.value)}
            className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400" 
          />
          <input 
            type="password" 
            placeholder="পাসওয়ার্ড" 
            value={regPass}
            onChange={(e) => setRegPass(e.target.value)}
            className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400" 
          />
          <input 
            type="text" 
            placeholder="রেফার কোড (ঐচ্ছিক)" 
            className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400" 
          />
          <button type="button" onClick={handleLogin} className="w-full bg-pink-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all">সাবমিট করুন</button>
        </form>
        <button onClick={() => setView(AppView.LOGIN)} className="w-full text-center text-gray-500 text-sm">ইতিমধ্যে একাউন্ট আছে? লগইন করুন</button>
      </div>
    </div>
  );

  if (view === AppView.DOCS) {
    return (
      <Layout activeView={view} setView={setView} user={user}>
         <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => setView(AppView.LOGIN)}>
            <svg className="w-5 h-5 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            <span className="font-bold text-pink-600">ফিরে যান</span>
         </div>
         <Docs />
      </Layout>
    );
  }

  return (
    <Layout activeView={view} setView={setView} user={user}>
      {renderView()}
    </Layout>
  );
};

// Internal Helper Components for App.tsx (Team and Profile)
const TeamView: React.FC<{user: User}> = ({ user }) => (
  <div className="space-y-6 animate-fadeIn">
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center space-y-4">
      <h3 className="font-bold text-gray-800">আপনার রেফারাল কোড</h3>
      <div className="bg-gray-50 p-4 rounded-xl border-2 border-dashed border-pink-200 flex items-center justify-between">
        <span className="text-xl font-bold text-pink-600 tracking-widest">{user.referralCode}</span>
        <button className="text-xs bg-pink-600 text-white px-3 py-1 rounded-lg">Copy</button>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-3">
      {[1, 2, 3].map(lvl => (
        <div key={lvl} className="bg-white p-3 rounded-xl shadow-sm text-center border border-gray-100">
           <p className="text-[10px] text-gray-400 font-bold uppercase">Level {lvl}</p>
           <p className="text-lg font-bold text-gray-800">০</p>
        </div>
      ))}
    </div>
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
      <h4 className="font-bold text-gray-800 mb-4">রেফারাল কমিশন হিস্ট্রি</h4>
      <div className="text-center py-8 text-gray-400 text-sm italic">এখনো কোনো কমিশন আসেনি</div>
    </div>
  </div>
);

const ProfileView: React.FC<{user: User, onLogout: () => void, setView: (v: AppView) => void}> = ({ user, onLogout, setView }) => (
  <div className="space-y-6">
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
       <div className="w-16 h-16 rounded-full pink-gradient flex items-center justify-center text-white text-2xl font-bold">
          {user.username.charAt(0)}
       </div>
       <div>
          <h3 className="text-xl font-bold text-gray-800">{user.username}</h3>
          <p className="text-sm text-gray-500">{user.phone}</p>
       </div>
    </div>
    
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
       {[
         { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>, label: 'এডিট প্রোফাইল' },
         { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>, label: 'পাসওয়ার্ড পরিবর্তন' },
         { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>, label: 'হেল্পলাইন (Telegram)' },
         { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>, label: 'টার্মস অ্যান্ড কন্ডিশন' },
       ].map((item, idx) => (
         <button key={idx} className="w-full p-4 flex items-center justify-between active:bg-gray-50 border-b border-gray-50 last:border-0 transition-colors">
            <div className="flex items-center gap-3">
               <div className="text-pink-600">{item.icon}</div>
               <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </div>
            <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
         </button>
       ))}
    </div>

    <button 
      onClick={onLogout}
      className="w-full bg-white text-red-600 font-bold py-4 rounded-2xl shadow-sm border border-red-100 active:bg-red-50 transition-colors flex items-center justify-center gap-2"
    >
       <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
       লগআউট করুন
    </button>
    <div className="text-center">
       <button onClick={() => setView(AppView.DOCS)} className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Version 1.0.4 • Platform Docs</button>
    </div>
  </div>
);

export default App;
