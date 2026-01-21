
import React from 'react';
import { User, AppView } from '../types';
import { TEXTS, ICONS } from '../constants';

interface DashboardProps {
  user: User;
  setView: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setView }) => {
  const t = TEXTS.bn;

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <div className="pink-gradient rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-white/80 text-sm font-medium">{t.balance}</p>
          <h2 className="text-4xl font-bold mt-1">
            <span className="text-2xl mr-1">{t.taka}</span>
            {user.balance.toLocaleString()}
          </h2>
          <div className="flex gap-4 mt-6">
            <button 
              onClick={() => setView(AppView.WALLET)}
              className="flex-1 bg-white text-pink-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 active:bg-pink-50"
            >
              <ICONS.Wallet className="w-5 h-5" />
              {t.deposit}
            </button>
            <button 
              onClick={() => setView(AppView.WALLET)}
              className="flex-1 bg-pink-700/50 backdrop-blur text-white font-bold py-3 rounded-xl border border-white/30 flex items-center justify-center gap-2 active:bg-pink-800/50"
            >
              <svg className="w-5 h-5 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              {t.withdraw}
            </button>
          </div>
        </div>
        {/* Decorative circle */}
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
      </div>

      {/* Notification Bar */}
      <div className="bg-pink-50 border-l-4 border-pink-600 p-4 rounded-r-xl flex items-center gap-3">
        <span className="animate-pulse flex h-3 w-3 rounded-full bg-pink-600"></span>
        <p className="text-sm text-pink-900 font-medium">আজকের কাজ (Task) সম্পন্ন করে আপনার আয় বুঝে নিন!</p>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: <ICONS.Wallet />, label: t.deposit, view: AppView.WALLET },
          { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>, label: t.withdraw, view: AppView.WALLET },
          { icon: <ICONS.Task />, label: t.tasks, view: AppView.TASKS },
          { icon: <ICONS.Plan />, label: t.plans, view: AppView.PLANS },
          { icon: <ICONS.Team />, label: 'টিম', view: AppView.TEAM },
          { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, label: 'হেল্প', view: AppView.PROFILE },
          { icon: <ICONS.Profile />, label: 'প্রোফাইল', view: AppView.PROFILE },
          { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>, label: 'সিকিউরিটি', view: AppView.PROFILE },
        ].map((action, idx) => (
          <button 
            key={idx} 
            onClick={() => setView(action.view)}
            className="flex flex-col items-center gap-2 p-2 active:bg-gray-100 rounded-xl transition-colors"
          >
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-pink-600 border border-gray-100">
              {React.cloneElement(action.icon as React.ReactElement, { className: 'w-6 h-6' })}
            </div>
            <span className="text-[11px] font-semibold text-gray-700">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Active Plan Summary */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <div className="w-2 h-6 bg-pink-600 rounded-full"></div>
          {t.activePlan}
        </h3>
        {user.activePlanId ? (
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="font-bold text-pink-600 text-lg">VIP Level {user.activePlanId}</p>
              <p className="text-xs text-gray-500">মেয়াদকাল: ৩০ দিন</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">ডেইলি আয়</p>
              <p className="font-bold text-green-600">৳ ৫০.০০</p>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <p className="text-gray-400 text-sm mb-4">আপনার কোনো সচল প্ল্যান নেই</p>
            <button 
              onClick={() => setView(AppView.PLANS)}
              className="text-pink-600 font-bold border border-pink-200 px-6 py-2 rounded-full hover:bg-pink-50"
            >
              প্ল্যান দেখুন
            </button>
          </div>
        )}
      </div>

      {/* App Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 mb-1">মোট উত্তোলন</p>
          <p className="font-bold text-red-600 text-lg">৳ ৪৫০.০০</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 mb-1">টিম কমিশন</p>
          <p className="font-bold text-green-600 text-lg">৳ ১২০.০০</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
