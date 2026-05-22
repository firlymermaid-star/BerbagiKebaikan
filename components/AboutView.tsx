
import React from 'react';

interface AboutViewProps {
  onBack: () => void;
}

const AboutView: React.FC<AboutViewProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-pink-50/30 flex flex-col">
      {/* Header */}
      <nav className="bg-white shadow-sm py-4 sticky top-0 z-50">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <button onClick={onBack} className="flex items-center space-x-2 text-pink-600 font-bold">
            <svg xmlns="https://cdn1-production-images-kly.akamaized.net/UssWFoFRX8bpIrINapsC8VNlF9Y=/1280x720/smart/filters:quality(75):strip_icc()/kly-media-production/medias/2817866/original/075154500_1559037202-Buka_Bersama_Diamond.jpg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            <span>Kembali</span>
          </button>
          <span className="text-xl font-black tracking-tight text-gray-900">
            Tentang <span className="text-pink-500">Kami</span>
          </span>
          <div className="w-20"></div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <section className="text-center space-y-6 mb-20">
          <div className="inline-block bg-pink-100 text-pink-600 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
            Visi & Misi
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            Menghubungkan <span className="text-pink-500">Hati</span>, <br/>Menebar Kebaikan.
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            BerbagiKebaikan adalah platform filantropi digital yang hadir untuk memudahkan setiap individu dalam menunaikan ibadah sosialnya. Kami percaya bahwa setiap kontribusi, sekecil apapun, memiliki kekuatan untuk mengubah hidup seseorang.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-8 rounded-[40px] shadow-sm border border-pink-100">
            <div className="bg-pink-100 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-6">🎯</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Visi Kami</h2>
            <p className="text-gray-600 leading-relaxed">
              Menjadi platform donasi digital paling terpercaya dan inovatif di Indonesia yang mampu menggerakkan semangat gotong-royong masyarakat secara global.
            </p>
          </div>
          <div className="bg-white p-8 rounded-[40px] shadow-sm border border-pink-100">
            <div className="bg-pink-100 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-6">🚀</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Misi Kami</h2>
            <ul className="text-gray-600 space-y-3">
              <li className="flex items-start"><span className="text-pink-500 mr-2">•</span> Transparansi penuh dalam penyaluran dana.</li>
              <li className="flex items-start"><span className="text-pink-500 mr-2">•</span> Kemudahan akses melalui teknologi AI.</li>
              <li className="flex items-start"><span className="text-pink-500 mr-2">•</span> Memberdayakan mustahik menjadi muzakki.</li>
            </ul>
          </div>
        </div>

        <section className="bg-pink-500 rounded-[50px] p-12 text-white text-center">
          <h2 className="text-3xl font-black mb-6">Siap Menjadi Bagian dari Perubahan?</h2>
          <p className="text-pink-100 mb-8 max-w-xl mx-auto">
            Bergabunglah dengan jutaan orang baik lainnya yang telah memberikan dampak nyata bagi pendidikan, tebar qur'an, dan pemberdayaan umat.
          </p>
          <button 
            onClick={onBack}
            className="bg-white text-pink-600 px-10 py-4 rounded-2xl font-black shadow-xl transition-all transform hover:-translate-y-1"
          >
            Mulai Berbagi Sekarang
          </button>
        </section>
      </main>
    </div>
  );
};

export default AboutView;
