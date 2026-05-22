
import React from 'react';
import { Campaign } from '../types';

interface CampaignCardProps {
  campaign: Campaign;
  onDonate: (campaign: Campaign) => void;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onDonate }) => {
  const progress = Math.min((campaign.current / campaign.target) * 100, 100);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full border border-pink-50">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={campaign.image} 
          alt={campaign.title} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {campaign.category}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 min-h-[3.5rem]">
          {campaign.title}
        </h3>
        <p className="text-sm text-gray-600 mb-6 line-clamp-3">
          {campaign.description}
        </p>
        
        <div className="mt-auto">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Terkumpul: <span className="font-bold text-pink-600">{formatCurrency(campaign.current)}</span></span>
            <span>Target: <span className="font-semibold">{formatCurrency(campaign.target)}</span></span>
          </div>
          
          <div className="w-full bg-pink-50 rounded-full h-2 mb-4">
            <div 
              className="bg-pink-400 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">Sisa hari</span>
              <span className="text-sm font-bold text-gray-700">{campaign.daysLeft} Hari</span>
            </div>
            <button 
              onClick={() => onDonate(campaign)}
              className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-xl font-semibold transition-colors shadow-lg shadow-pink-100"
            >
              Donasi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
