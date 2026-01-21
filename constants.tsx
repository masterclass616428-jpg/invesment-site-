
import React from 'react';
import { InvestmentPlan } from './types';

export const COLORS = {
  primary: '#e91e63', // Pink
  secondary: '#ffffff',
  accentGreen: '#4caf50',
  accentRed: '#f44336'
};

export const TEXTS = {
  bn: {
    welcome: 'স্বাগতম',
    balance: 'মোট ব্যালেন্স',
    deposit: 'ডিপোজিট',
    withdraw: 'উত্তোলন',
    tasks: 'কাজ',
    plans: 'প্ল্যান',
    team: 'মাই টিম',
    profile: 'প্রোফাইল',
    helpline: 'হেল্পলাইন',
    logout: 'লগআউট',
    buyNow: 'এখনই কিনুন',
    dailyIncome: 'দৈনিক আয়',
    totalReturn: 'মোট রিটার্ন',
    duration: 'মেয়াদ',
    taka: '৳',
    activePlan: 'সক্রিয় প্ল্যান',
    referralLink: 'রেফারাল লিঙ্ক',
    aboutUs: 'আমাদের সম্পর্কে',
    terms: 'শর্তাবলী',
    riskDisclaimer: 'ঝুঁকি সংক্রান্ত সতর্কবার্তা'
  },
  en: {
    welcome: 'Welcome',
    balance: 'Total Balance',
    deposit: 'Deposit',
    withdraw: 'Withdraw',
    tasks: 'Work',
    plans: 'Plans',
    team: 'My Team',
    profile: 'Profile',
    helpline: 'Helpline',
    logout: 'Logout',
    buyNow: 'Buy Now',
    dailyIncome: 'Daily Income',
    totalReturn: 'Total Return',
    duration: 'Duration',
    taka: '৳',
    activePlan: 'Active Plan',
    referralLink: 'Referral Link',
    aboutUs: 'About Us',
    terms: 'Terms',
    riskDisclaimer: 'Risk Disclaimer'
  }
};

export const MOCK_PLANS: InvestmentPlan[] = [
  { id: '1', name: 'Starter', price: 500, dailyIncome: 25, durationDays: 30, totalReturn: 750 },
  { id: '2', name: 'VIP 1', price: 1000, dailyIncome: 55, durationDays: 30, totalReturn: 1650 },
  { id: '3', name: 'VIP 2', price: 2500, dailyIncome: 140, durationDays: 30, totalReturn: 4200 },
  { id: '4', name: 'VIP 3', price: 5000, dailyIncome: 300, durationDays: 30, totalReturn: 9000 },
  { id: '5', name: 'VIP 4', price: 10000, dailyIncome: 650, durationDays: 30, totalReturn: 19500 },
];

export const ICONS = {
  Wallet: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
  Task: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>,
  Plan: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
  Team: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  Home: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  Profile: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
};
