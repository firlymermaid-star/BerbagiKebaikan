
import React, { useState } from 'react';
import { getZakatAdvice } from '../services/geminiService';

const ZakatCalculator: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult('');
    const advice = await getZakatAdvice(input);
    setResult(advice);
    setLoading(false);
  };

  return (
    <section className="py-24 bg-white border-y border-pink-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <h2 className="text-4xl font-black text-gray-900 leading-tight">
              Bingung Hitung Santunan? <br/>
              <span className="text-pink-500">Konsultasi AI Aja!</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Ceritakan aset yang Anda miliki, asisten AI kami akan membantu menghitung besaran santunan yang sebaiknya diberikan.
            </p>
            <div className="bg-pink-50/50 p-8 rounded-[40px] border border-pink-100 shadow-inner">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Contoh: Saya ingin menyisihkan dari tabungan Rp 50 juta..."
                className="w-full h-32 bg-transparent border-none focus:ring-0 text-gray-800 resize-none font-medium placeholder-pink-300"
              />
              <button
                onClick={handleCalculate}
                disabled={loading || !input.trim()}
                className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white font-black py-5 rounded-3xl transition-all shadow-xl shadow-pink-100 disabled:bg-pink-200 flex items-center justify-center space-x-3"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>Menganalisa...</span>
                  </>
                ) : (
                  <span>Tanya Pakar Santunan AI 🕌</span>
                )}
              </button>
            </div>
          </div>

          <div className="flex-1 w-full">
            {result ? (
              <div className="bg-pink-50 p-10 rounded-[50px] border border-pink-100 animate-in slide-in-from-right duration-700">
                <div className="flex items-center space-x-3 mb-6">
                  <span className="text-3xl">✨</span>
                  <h3 className="font-black text-pink-900 text-xl">Hasil Analisis AI</h3>
                </div>
                <div className="prose prose-pink prose-lg max-w-none text-pink-900 leading-relaxed font-medium">
                  {result.split('\n').map((line, i) => (
                    <p key={i} className="mb-3">{line}</p>
                  ))}
                </div>
                <button 
                  onClick={() => setResult('')}
                  className="mt-8 text-pink-600 font-black text-sm hover:underline flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  Hitung Ulang
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-80 border-4 border-dashed border-pink-100 rounded-[50px] text-pink-200 p-12 text-center">
                <div className="text-6xl mb-6 opacity-40">🤖</div>
                <p className="font-bold">Jawaban cerdas AI akan muncul di sini setelah Anda menceritakan aset Anda.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ZakatCalculator;
