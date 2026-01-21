
export enum AppView {
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  DASHBOARD = 'DASHBOARD',
  PLANS = 'PLANS',
  TASKS = 'TASKS',
  WALLET = 'WALLET',
  TEAM = 'TEAM',
  PROFILE = 'PROFILE',
  ADMIN = 'ADMIN',
  DOCS = 'DOCS'
}

export interface User {
  id: string;
  username: string;
  phone: string;
  balance: number;
  referralCode: string;
  activePlanId?: string;
  role: 'user' | 'admin';
}

export interface InvestmentPlan {
  id: string;
  name: string;
  price: number;
  dailyIncome: number;
  durationDays: number;
  totalReturn: number;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'income' | 'referral';
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  method?: string;
  date: string;
}
