
import React, { useState } from 'react';

const Tasks: React.FC = () => {
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTask = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCompleted(true);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">ডেইলি টাস্ক</h2>
        <p className="text-gray-500 text-sm">প্রতিদিন কাজ সম্পন্ন করুন এবং আয় বুঝে নিন</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center space-y-4">
        <div className="w-20 h-20 bg-pink-100 rounded-full mx-auto flex items-center justify-center text-pink-600">
           <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-lg">VIP Level 1 Task</h3>
          <p className="text-sm text-gray-400">ভিডিওটি ৩০ সেকেন্ড দেখুন</p>
        </div>
        
        {completed ? (
          <div className="bg-green-50 text-green-600 font-bold py-4 rounded-xl border border-green-100 flex items-center justify-center gap-2">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            আজকের কাজ সম্পন্ন!
          </div>
        ) : (
          <button 
            disabled={loading}
            onClick={handleTask}
            className={`w-full ${loading ? 'bg-gray-400' : 'bg-pink-600'} text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all relative overflow-hidden`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                প্রসেসিং হচ্ছে...
              </span>
            ) : 'কাজ শুরু করুন'}
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4">টাস্ক হিস্ট্রি</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <span className="text-sm font-medium text-gray-700">টাস্ক সম্পন্ন - {i+10} অক্টোবর</span>
              <span className="text-sm font-bold text-green-600">+৳ ২৫.০০</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
