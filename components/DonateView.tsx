
import React, { useState } from 'react';
import { Campaign, PaymentMethod } from '../types';
import { CAMPAIGNS, PAYMENT_CATEGORIES, SUGGESTED_AMOUNTS } from '../constants';

interface DonateViewProps {
  initialCampaign?: Campaign | null;
  onBack: () => void;
  onSuccess: () => void;
}

const DonateView: React.FC<DonateViewProps> = ({ initialCampaign, onBack, onSuccess }) => {
  const [step, setStep] = useState(initialCampaign ? 2 : 1);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(initialCampaign || null);
  const [amount, setAmount] = useState<number>(0);
  const [customAmount, setCustomAmount] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [prayer, setPrayer] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | ''>('');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setCustomAmount(val);
    setAmount(parseInt(val || '0'));
  };

  const handleNextStep = () => {
    if (step < 4) setStep(step + 1);
    else onSuccess();
  };

  return (
    <div className="min-h-screen bg-pink-50/20 flex flex-col">
      {/* Sticky Header Donasi */}
      <div className="sticky top-0 z-30 bg-white border-b border-pink-100 px-4 py-4">
        <div className="container mx-auto max-w-2xl flex items-center justify-between">
          <button onClick={onBack} className="p-2 hover:bg-pink-50 rounded-full transition-colors text-pink-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <div className="text-center">
            <h1 className="text-lg font-bold text-gray-900">Mulai Donasi</h1>
            <p className="text-xs text-pink-500 font-bold">Langkah {step} dari 4</p>
          </div>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-pink-100">
        <div 
          className="h-full bg-pink-500 transition-all duration-500 ease-out"
          style={{ width: `${(step / 4) * 100}%` }}
        ></div>
      </div>

      <main className="flex-grow container mx-auto max-w-2xl p-4 md:p-8">
        <div className="bg-white rounded-3xl shadow-sm border border-pink-100 overflow-hidden">
          
          {/* Step 1: Pilih Program */}
          {step === 1 && (
            <div className="p-6 md:p-8 space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Pilih Program Kebaikan</h2>
              <div className="grid grid-cols-1 gap-4">
                {CAMPAIGNS.map(c => (
                  <button
                    key={c.id}
                    onClick={() => { setSelectedCampaign(c); handleNextStep(); }}
                    className={`flex items-center p-4 rounded-2xl border-2 text-left transition-all ${
                      selectedCampaign?.id === c.id ? 'border-pink-500 bg-pink-50' : 'border-gray-50 hover:border-pink-200'
                    }`}
                  >
                    <img src={c.image} className="w-20 h-20 rounded-xl object-cover mr-4" />
                    <div>
                      <span className="text-[10px] font-bold uppercase text-pink-500 tracking-wider">{c.category}</span>
                      <h3 className="font-bold text-gray-800 line-clamp-1">{c.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">Tersisa {c.daysLeft} hari lagi</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Nominal & Doa */}
          {step === 2 && (
            <div className="p-6 md:p-8 space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-900">Pilih Nominal Donasi</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SUGGESTED_AMOUNTS.map(val => (
                    <button
                      key={val}
                      onClick={() => { setAmount(val); setCustomAmount(''); }}
                      className={`py-4 px-2 rounded-2xl border-2 transition-all text-sm font-bold ${
                        amount === val && !customAmount ? 'border-pink-500 bg-pink-50 text-pink-600' : 'border-gray-100 hover:border-pink-200'
                      }`}
                    >
                      {formatCurrency(val)}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400 font-bold">Rp</span>
                  <input
                    type="text"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    className="w-full pl-12 pr-4 py-4 bg-pink-50/30 border-2 border-pink-100 rounded-2xl focus:border-pink-500 focus:outline-none font-bold text-lg text-gray-800"
                    placeholder="Nominal lainnya (Min. 1.000)"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-pink-50">
                <h3 className="font-bold text-gray-900">Doa & Dukungan (Opsional)</h3>
                <textarea
                  value={prayer}
                  onChange={(e) => setPrayer(e.target.value)}
                  placeholder="Tulis doa atau pesan semangat untuk sesama..."
                  className="w-full p-4 bg-pink-50/30 border-2 border-pink-100 rounded-2xl focus:border-pink-500 focus:outline-none min-h-[120px] resize-none text-gray-700"
                />
              </div>
            </div>
          )}

          {/* Step 3: Informasi Donatur */}
          {step === 3 && (
            <div className="p-6 md:p-8 space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Informasi Donatur</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-5 py-4 bg-pink-50/30 border-2 border-pink-100 rounded-2xl focus:border-pink-500 focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Nomor WhatsApp"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full px-5 py-4 bg-pink-50/30 border-2 border-pink-100 rounded-2xl focus:border-pink-500 focus:outline-none"
                />
                <label className="flex items-center space-x-3 cursor-pointer p-3 rounded-2xl hover:bg-pink-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={e => setIsAnonymous(e.target.checked)}
                    className="w-6 h-6 rounded accent-pink-500"
                  />
                  <span className="text-sm font-medium text-gray-600">Sembunyikan nama saya (Hamba Allah)</span>
                </label>
              </div>
            </div>
          )}

          {/* Step 4: Metode Pembayaran */}
          {step === 4 && (
            <div className="p-6 md:p-8 space-y-8">
              <h2 className="text-xl font-bold text-gray-900">Pilih Metode Pembayaran</h2>
              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
                {PAYMENT_CATEGORIES.map(category => (
                  <div key={category.title} className="space-y-3">
                    <h3 className="text-xs font-bold text-pink-400 uppercase tracking-widest px-2">{category.title}</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {category.methods.map(method => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                          className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                            paymentMethod === method.id ? 'border-pink-500 bg-pink-50' : 'border-gray-50 hover:border-pink-200'
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            <span className="text-2xl">{method.icon}</span>
                            <span className="font-bold text-gray-700">{method.label}</span>
                          </div>
                          {paymentMethod === method.id && (
                            <div className="bg-pink-500 rounded-full p-1">
                              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Wizard Navigation Footer */}
          <div className="p-6 md:p-8 bg-pink-50/50 border-t border-pink-100 flex items-center justify-between">
            {step > 1 ? (
              <button 
                onClick={() => setStep(step - 1)}
                className="text-pink-500 font-bold px-6 py-3 hover:bg-white rounded-2xl transition-all"
              >
                Kembali
              </button>
            ) : (
              <div />
            )}
            <button
              disabled={
                (step === 2 && amount < 1000) || 
                (step === 3 && (!name || !phone)) || 
                (step === 4 && !paymentMethod)
              }
              onClick={handleNextStep}
              className="bg-pink-500 hover:bg-pink-600 disabled:bg-pink-200 text-white px-10 py-4 rounded-2xl font-black transition-all transform active:scale-95 shadow-xl shadow-pink-100"
            >
              {step === 4 ? `Selesaikan Donasi` : 'Lanjutkan Pembayaran'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DonateView;
