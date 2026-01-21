
import React from 'react';
import { InvestmentPlan } from '../types';
import { TEXTS, MOCK_PLANS } from '../constants';

interface PlansProps {
  onBuy: (plan: InvestmentPlan) => void;
}

const Plans: React.FC<PlansProps> = ({ onBuy }) => {
  const t = TEXTS.bn;

  return (
    <div className="space-y-4 pb-10">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">ইনভেস্টমেন্ট প্ল্যান</h2>
        <p className="text-gray-500 text-sm">আপনার পছন্দের প্ল্যানটি বেছে নিন এবং আয় শুরু করুন</p>
      </div>

      {MOCK_PLANS.map((plan) => (
        <div key={plan.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
          <div className="pink-gradient p-4 text-white flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-pink-100 text-xs uppercase tracking-wider">Premium Earning Node</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold">৳ {plan.price}</span>
            </div>
          </div>
          
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-3 rounded-xl">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">{t.dailyIncome}</p>
                <p className="text-green-600 font-bold text-lg">৳ {plan.dailyIncome}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">{t.duration}</p>
                <p className="text-gray-700 font-bold text-lg">{plan.durationDays} দিন</p>
              </div>
            </div>

            <div className="bg-pink-50/50 p-3 rounded-xl border border-pink-100">
               <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{t.totalReturn}</span>
                  <span className="text-lg font-bold text-pink-600">৳ {plan.totalReturn}</span>
               </div>
            </div>

            <button 
              onClick={() => onBuy(plan)}
              className="w-full bg-pink-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-pink-200 active:scale-95 transition-transform"
            >
              {t.buyNow}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Plans;
