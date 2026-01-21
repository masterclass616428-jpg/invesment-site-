
import React from 'react';
import { AppView, User } from '../types';
import { TEXTS, ICONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  setView: (view: AppView) => void;
  user: User | null;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setView, user }) => {
  const t = TEXTS.bn;

  if (activeView === AppView.LOGIN || activeView === AppView.REGISTER) {
    return <div className="min-h-screen bg-white">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
      {/* Top Header */}
      <header className="pink-gradient text-white p-4 sticky top-0 z-40 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold tracking-tight">InvestBangla</h1>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <ICONS.Profile className="w-5 h-5" />
          </div>
          <span className="text-sm font-medium">{user?.username || 'User'}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-lg mx-auto p-4 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 flex justify-between items-center glass z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setView(AppView.DASHBOARD)}
          className={`flex flex-col items-center gap-1 ${activeView === AppView.DASHBOARD ? 'text-pink-600' : 'text-gray-400'}`}
        >
          <ICONS.Home className="w-6 h-6" />
          <span className="text-[10px]">{t.welcome}</span>
        </button>
        <button 
          onClick={() => setView(AppView.PLANS)}
          className={`flex flex-col items-center gap-1 ${activeView === AppView.PLANS ? 'text-pink-600' : 'text-gray-400'}`}
        >
          <ICONS.Plan className="w-6 h-6" />
          <span className="text-[10px]">{t.plans}</span>
        </button>
        <div className="relative -top-6">
          <button 
            onClick={() => setView(AppView.TASKS)}
            className="w-14 h-14 pink-gradient rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white active:scale-95 transition-transform"
          >
            <ICONS.Task className="w-7 h-7" />
          </button>
        </div>
        <button 
          onClick={() => setView(AppView.TEAM)}
          className={`flex flex-col items-center gap-1 ${activeView === AppView.TEAM ? 'text-pink-600' : 'text-gray-400'}`}
        >
          <ICONS.Team className="w-6 h-6" />
          <span className="text-[10px]">{t.team}</span>
        </button>
        <button 
          onClick={() => setView(AppView.PROFILE)}
          className={`flex flex-col items-center gap-1 ${activeView === AppView.PROFILE ? 'text-pink-600' : 'text-gray-400'}`}
        >
          <ICONS.Profile className="w-6 h-6" />
          <span className="text-[10px]">{t.profile}</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
