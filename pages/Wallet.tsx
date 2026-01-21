
import React, { useState } from 'react';
import { TEXTS } from '../constants';

const Wallet: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw'>('deposit');
  const t = TEXTS.bn;

  return (
    <div className="space-y-6 pb-10">
      <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
        <button 
          onClick={() => setActiveTab('deposit')}
          className={`flex-1 py-3 font-bold rounded-xl transition-all ${activeTab === 'deposit' ? 'bg-pink-600 text-white shadow-lg' : 'text-gray-500'}`}
        >
          {t.deposit}
        </button>
        <button 
          onClick={() => setActiveTab('withdraw')}
          className={`flex-1 py-3 font-bold rounded-xl transition-all ${activeTab === 'withdraw' ? 'bg-pink-600 text-white shadow-lg' : 'text-gray-500'}`}
        >
          {t.withdraw}
        </button>
      </div>

      {activeTab === 'deposit' ? (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">পেমেন্ট মেথড সিলেক্ট করুন</h3>
            <div className="grid grid-cols-3 gap-4">
              {['bKash', 'Nagad', 'Rocket'].map((method) => (
                <button key={method} className="flex flex-col items-center gap-2 p-3 border border-gray-100 rounded-2xl active:bg-pink-50 active:border-pink-200 group">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center group-active:bg-white">
                    <img src={`https://picsum.photos/seed/${method}/64/64`} className="w-8 h-8 rounded-lg" alt={method} />
                  </div>
                  <span className="text-xs font-bold text-gray-600">{method}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">পরিমাণ (৳)</label>
              <input 
                type="number" 
                placeholder="মিনিমাম ৫০০ টাকা" 
                className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">ট্রানজেকশন আইডি (TxID)</label>
              <input 
                type="text" 
                placeholder="Enter Transaction ID" 
                className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400"
              />
            </div>
            <button className="w-full bg-pink-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform mt-2">
              ডিপোজিট রিকোয়েস্ট পাঠান
            </button>
          </div>

          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
             <h4 className="font-bold text-blue-800 text-sm mb-2">সতর্কতা:</h4>
             <ul className="text-xs text-blue-700 space-y-1 list-disc pl-4">
               <li>বিকাশ বা নগদ পার্সোনাল নাম্বার থেকে টাকা পাঠাবেন।</li>
               <li>টাকা পাঠানোর ৩০ মিনিটের মধ্যে ব্যালেন্স অ্যাড হবে।</li>
               <li>ভুল তথ্য দিলে একাউন্ট ব্যান হতে পারে।</li>
             </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">উত্তোলনযোগ্য ব্যালেন্স</span>
              <span className="text-xl font-bold text-pink-600">৳ ৫২০.০০</span>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">পরিমাণ</label>
                <input 
                  type="number" 
                  placeholder="মিনিমাম ২০০ টাকা" 
                  className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">আপনার বিকাশ/নগদ নাম্বার</label>
                <input 
                  type="text" 
                  placeholder="017XXXXXXXX" 
                  className="w-full bg-gray-50 text-gray-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-pink-500 outline-none placeholder:text-gray-400"
                />
              </div>
              <button className="w-full bg-pink-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform mt-2">
                উত্তোলন সম্পন্ন করুন
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">রিসেন্ট ট্রানজেকশন</h3>
            <div className="space-y-3">
              {[1, 2].map((item) => (
                <div key={item} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-700">Withdrawal</p>
                      <p className="text-[10px] text-gray-400">12 Oct 2023, 10:30 AM</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm text-red-600">-৳ ৩০০.০০</p>
                    <p className="text-[10px] font-bold text-orange-500">Pending</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wallet;
