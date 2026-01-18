
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownLeft, Sparkles, Plus, MoreHorizontal } from 'lucide-react';
import { MOCK_USER, MOCK_TRANSACTIONS, MOCK_CARDS } from '../constants';
import { getFinancialInsights } from '../services/geminiService';

const chartData = [
  { name: 'Jan', balance: 3200 },
  { name: 'Feb', balance: 2800 },
  { name: 'Mar', balance: 3500 },
  { name: 'Apr', balance: 4100 },
  { name: 'May', balance: 4280 },
];

const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const res = await getFinancialInsights(MOCK_TRANSACTIONS, MOCK_USER.balance);
      setInsight(res || null);
      setLoadingInsight(false);
    };
    fetchInsight();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Hello, {MOCK_USER.name.split(' ')[0]}</h1>
          <p className="text-gray-500 mt-1">Here's what's happening with your account today.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Manage Cards
          </button>
          <button className="px-5 py-2.5 bg-blue-600 rounded-xl font-semibold text-white hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-200">
            <Plus size={18} /> Add Money
          </button>
        </div>
      </header>

      {/* Main Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-6">
            <div>
              <span className="text-gray-400 font-medium uppercase text-xs tracking-wider">Total Balance</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-bold text-gray-900">${MOCK_USER.balance.toLocaleString()}</span>
                <span className="text-gray-500 font-semibold">{MOCK_USER.currency}</span>
              </div>
            </div>
            <div className="flex gap-8">
              <div>
                <div className="flex items-center gap-1.5 text-emerald-600">
                  <ArrowDownLeft size={16} />
                  <span className="text-sm font-semibold">+ $2,450.00</span>
                </div>
                <span className="text-xs text-gray-400">Total Income</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-rose-500">
                  <ArrowUpRight size={16} />
                  <span className="text-sm font-semibold">- $1,120.50</span>
                </div>
                <span className="text-xs text-gray-400">Total Spent</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="balance" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(val: number) => [`$${val}`, 'Balance']}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gemini AI Widget */}
        <div className="bg-gradient-to-br from-blue-700 to-indigo-800 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/20 rounded-lg">
                <Sparkles size={20} className="text-blue-100" />
              </div>
              <span className="font-semibold text-lg">Smart Insights</span>
            </div>
            
            <p className="text-blue-50/90 leading-relaxed text-sm my-6 italic">
              {loadingInsight ? (
                <span className="flex items-center gap-2 animate-pulse">
                  <span className="w-2 h-2 bg-blue-100 rounded-full"></span>
                  Analysing your finances...
                </span>
              ) : insight || "Keep tracking your daily expenses to improve your saving score next month."}
            </p>

            <button className="w-full py-2.5 bg-white text-blue-800 rounded-xl font-bold hover:bg-blue-50 transition-colors text-sm">
              Review Details
            </button>
          </div>
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
            <button className="text-blue-600 font-semibold text-sm hover:underline">View All</button>
          </div>
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {MOCK_TRANSACTIONS.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg ${tx.amount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-50 text-gray-700'}`}>
                    {tx.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{tx.name}</p>
                    <p className="text-xs text-gray-400">{tx.date} • {tx.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${tx.amount > 0 ? 'text-emerald-600' : 'text-gray-900'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: tx.currency })}
                  </p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-semibold uppercase">{tx.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">My Cards</h2>
            <button className="text-gray-400"><MoreHorizontal size={20} /></button>
          </div>
          <div className="space-y-4">
            {MOCK_CARDS.map(card => (
              <div key={card.id} className={`${card.brandColor} p-6 rounded-3xl text-white relative overflow-hidden shadow-lg transform transition-transform hover:scale-[1.02] cursor-pointer`}>
                <div className="relative z-10 flex flex-col justify-between h-32">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-lg">{card.type}</span>
                    <div className="w-10 h-6 bg-yellow-400/80 rounded-md"></div>
                  </div>
                  <div>
                    <p className="text-lg font-mono tracking-widest">**** **** **** {card.lastFour}</p>
                    <div className="flex justify-between mt-2">
                      <span className="text-xs text-white/70">Expiry: {card.expiry}</span>
                      {card.isDefault && <span className="text-[10px] px-2 py-0.5 bg-white/20 rounded-full">DEFAULT</span>}
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>
              </div>
            ))}
            <button className="w-full border-2 border-dashed border-gray-200 rounded-3xl p-6 text-gray-400 font-semibold hover:border-blue-400 hover:text-blue-500 transition-all flex items-center justify-center gap-2">
              <Plus size={20} /> Add New Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
