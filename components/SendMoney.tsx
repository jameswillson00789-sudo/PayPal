
import React, { useState } from 'react';
import { Search, ChevronRight, UserPlus, CheckCircle2 } from 'lucide-react';
import { MOCK_CONTACTS } from '../constants';

const SendMoney: React.FC = () => {
  const [step, setStep] = useState(1);
  const [selectedContact, setSelectedContact] = useState<typeof MOCK_CONTACTS[0] | null>(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const handleNext = () => {
    if (step === 1 && selectedContact) setStep(2);
    else if (step === 2 && amount) setStep(3);
  };

  const reset = () => {
    setStep(1);
    setSelectedContact(null);
    setAmount('');
    setNote('');
  };

  return (
    <div className="max-w-4xl mx-auto animate-in zoom-in-95 duration-300">
      <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* Left Side: Progress/Illustration */}
        <div className="w-full md:w-1/3 bg-blue-600 p-10 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-4">Send Money</h2>
            <div className="space-y-6 mt-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm ${step >= s ? 'bg-white text-blue-600 border-white' : 'border-white/30 text-white/30'}`}>
                    {step > s ? <CheckCircle2 size={16} /> : s}
                  </div>
                  <span className={`font-semibold ${step >= s ? 'text-white' : 'text-white/30'}`}>
                    {s === 1 ? 'Choose Contact' : s === 2 ? 'Set Amount' : 'Review & Send'}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <p className="text-sm text-blue-100 leading-relaxed">
              Safe, secure, and fast. Money is sent directly to their wallet or bank account.
            </p>
          </div>
        </div>

        {/* Right Side: Form Content */}
        <div className="flex-1 p-8 md:p-12">
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">Who are you sending to?</h3>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Name, email or username"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Recent Contacts</span>
                  <button className="text-blue-600 text-sm flex items-center gap-1 font-semibold">
                    <UserPlus size={16} /> Add New
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {MOCK_CONTACTS.map((c) => (
                    <button 
                      key={c.id} 
                      onClick={() => setSelectedContact(c)}
                      className={`p-4 rounded-2xl flex flex-col items-center gap-3 transition-all border-2 ${selectedContact?.id === c.id ? 'border-blue-600 bg-blue-50' : 'border-transparent bg-gray-50 hover:bg-gray-100'}`}
                    >
                      <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                      <span className="text-xs font-bold text-center text-gray-700">{c.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <button 
                  disabled={!selectedContact}
                  onClick={handleNext}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  Continue <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && selectedContact && (
            <div className="space-y-8 flex flex-col h-full">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <img src={selectedContact.avatar} className="w-12 h-12 rounded-full" />
                <div>
                  <p className="font-bold text-gray-900">{selectedContact.name}</p>
                  <p className="text-xs text-gray-500">{selectedContact.email}</p>
                </div>
                <button onClick={() => setStep(1)} className="ml-auto text-xs font-bold text-blue-600">Change</button>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center gap-4">
                <span className="text-gray-400 font-bold uppercase text-xs">Enter Amount</span>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold text-gray-400">$</span>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="text-6xl font-black text-blue-600 focus:outline-none w-full max-w-[200px] bg-transparent text-center"
                    autoFocus
                  />
                </div>
                <input 
                  type="text"
                  placeholder="What's this for?"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full max-w-sm text-center bg-gray-50 border-0 border-b border-gray-200 focus:ring-0 focus:border-blue-500 pb-2 text-gray-600"
                />
              </div>

              <button 
                disabled={!amount || parseFloat(amount) <= 0}
                onClick={handleNext}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                Review Payment
              </button>
            </div>
          )}

          {step === 3 && selectedContact && (
            <div className="space-y-8 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Success!</h3>
                <p className="text-gray-500 mt-2">
                  You've sent <span className="font-bold text-gray-900">${amount}</span> to <span className="font-bold text-gray-900">{selectedContact.name}</span>
                </p>
                {note && <p className="mt-4 italic text-gray-400">"{note}"</p>}
              </div>

              <div className="w-full border-t border-gray-100 pt-8 mt-4">
                <div className="flex justify-between text-sm mb-2 text-gray-500">
                  <span>Transaction ID</span>
                  <span className="font-mono">#PM-7729-AX</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Payment Method</span>
                  <span>Visa ending in 4242</span>
                </div>
              </div>

              <div className="w-full grid grid-cols-2 gap-4 pt-8">
                <button onClick={reset} className="py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-colors">
                  Send Again
                </button>
                <button onClick={() => window.location.reload()} className="py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-colors">
                  Back Home
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SendMoney;
