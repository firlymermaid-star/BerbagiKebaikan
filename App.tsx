
import React, { useState, useEffect } from 'react';
import { Campaign } from './types';
import { CAMPAIGNS } from './constants';
import CampaignCard from './components/CampaignCard';
import DonateView from './components/DonateView';
import ZakatCalculator from './components/ZakatCalculator';
import AboutView from './components/AboutView';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'donate' | 'about'>('home');
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDonateAction = (campaign?: Campaign) => {
    setSelectedCampaign(campaign || null);
    setView('donate');
    window.scrollTo(0, 0);
  };

  const handleDonationSuccess = () => {
    setView('home');
    setSelectedCampaign(null);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
    window.scrollTo(0, 0);
  };

  if (view === 'donate') {
    return (
      <DonateView 
        initialCampaign={selectedCampaign} 
        onBack={() => setView('home')} 
        onSuccess={handleDonationSuccess} 
      />
    );
  }

  if (view === 'about') {
    return (
      <AboutView onBack={() => setView('home')} />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-pink-50/10">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-pink-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <span className={`text-xl font-black tracking-tight ${scrolled ? 'text-pink-900' : 'text-gray-900'}`}>
              Berbagi<span className="text-pink-500">Kebaikan</span>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => setView('home')} className="text-sm font-semibold text-gray-700 hover:text-pink-500 transition-colors uppercase tracking-widest">Beranda</button>
            <a href="#program" className="text-sm font-semibold text-gray-700 hover:text-pink-500 transition-colors uppercase tracking-widest">Program</a>
            <button onClick={() => setView('about')} className="text-sm font-semibold text-gray-700 hover:text-pink-500 transition-colors uppercase tracking-widest">Tentang Kami</button>
          </div>
          <button 
            onClick={() => handleDonateAction()}
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-pink-200 transition-all active:scale-95"
          >
            Mulai Donasi
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-pink-50 rounded-bl-[100px] opacity-70"></div>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2 space-y-8 animate-in slide-in-from-left duration-700">
              <div className="inline-block bg-pink-100 text-pink-800 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                #BerbagiLebihMudah
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-[1.1]">
                Jembatan <span className="text-pink-500">Kebaikan</span> untuk Sesama.
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Salurkan donasi, santunan, infak, dan sedekah Anda melalui platform terpercaya yang diawasi oleh lembaga resmi. Bersama kita wujudkan senyum mereka.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => handleDonateAction()}
                  className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-pink-200 transition-all transform hover:-translate-y-1"
                >
                  Donasi Sekarang
                </button>
                <button 
                  onClick={() => setView('about')}
                  className="bg-white hover:bg-pink-50 text-gray-800 px-10 py-4 rounded-2xl font-bold shadow-lg border border-pink-100 transition-all text-center"
                >
                  Tentang Kami
                </button>
              </div>
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${i+15}/100/100`} className="w-10 h-10 rounded-full border-2 border-white" alt="donatur" />
                  ))}
                </div>
                <p className="text-sm font-medium text-gray-500">
                  <span className="font-bold text-gray-900">1.2jt+</span> Donatur telah bergabung
                </p>
              </div>
            </div>
            <div className="md:w-1/2 relative animate-in zoom-in duration-1000">
              <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
                <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=1200" alt="hero charity" className="w-full object-cover aspect-[4/3]" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 border border-pink-100 animate-bounce duration-[3000ms]">
                <div className="flex items-center space-x-4">
                  <div className="bg-pink-100 p-3 rounded-2xl text-xl">💖</div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Donasi</p>
                    <p className="text-xl font-black text-gray-900">Rp 2 Miliar</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Campaigns Grid */}
      <main id="program" className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-gray-900">Program Kebaikan Pilihan</h2>
            <p className="text-gray-500 max-w-lg">Bantu sesama melalui berbagai program santunan, pendidikan, dan tebar qur'an yang mendesak.</p>
          </div>
          <div className="flex space-x-2 bg-pink-50 p-1 rounded-2xl">
            {['Semua', 'Santunan', 'Wakaf', "Tebar Qur'an"].map(cat => (
              <button key={cat} className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${cat === 'Semua' ? 'bg-white text-pink-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CAMPAIGNS.map(campaign => (
            <CampaignCard 
              key={campaign.id} 
              campaign={campaign} 
              onDonate={handleDonateAction} 
            />
          ))}
        </div>
      </main>

      <ZakatCalculator />

      <section className="bg-pink-500 py-20 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div className="space-y-2">
              <p className="text-4xl font-black">1.2jt+</p>
              <p className="text-pink-100 font-medium">Orang Berdonasi</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-black">540+</p>
              <p className="text-pink-100 font-medium">Program Terlaksana</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-black">89</p>
              <p className="text-pink-100 font-medium">Mitra Strategis</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-black">Rp 2M</p>
              <p className="text-pink-100 font-medium">Total Dana Tersalurkan</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-20 border-t border-gray-800">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('home')}>
              <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <span className="text-white text-xl font-bold">Berbagi<span className="text-pink-400">Kebaikan</span></span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Platform donasi digital amanah, transparan, dan terpercaya untuk kemajuan umat di Indonesia.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Program</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-pink-400 transition-colors">Santunan Maal</a></li>
              <li><a href="#" className="hover:text-pink-400 transition-colors">Tebar Qur'an</a></li>
              <li><a href="#" className="hover:text-pink-400 transition-colors">Wakaf Produktif</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Informasi</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => setView('about')} className="hover:text-pink-400 transition-colors">Tentang Kami</button></li>
              <li><a href="#" className="hover:text-pink-400 transition-colors">Laporan Keuangan</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Kontak Kami</h4>
            <p className="text-sm">support@berbagikebaikan.id</p>
            <p className="text-pink-400 font-bold text-lg">0800-1234-5678</p>
          </div>
        </div>
      </footer>

      {isSuccess && (
        <div className="fixed bottom-8 right-8 z-50 bg-white border-l-4 border-pink-500 shadow-2xl p-6 rounded-2xl animate-in fade-in slide-in-from-bottom duration-500 max-w-sm">
          <div className="flex items-center space-x-4">
            <div className="bg-pink-100 text-pink-500 p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <div>
              <p className="font-bold text-gray-900">Alhamdulillah!</p>
              <p className="text-sm text-gray-600">Donasi Anda sedang diproses. Terima kasih atas kedermawanan Anda.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
