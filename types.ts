
export enum Category {
  SANTUNAN = 'Santunan',
  INFAK = 'Infak',
  SEDEKAH = 'Sedekah',
  WAKAF = 'Wakaf',
  TEBAR_QURAN = "Tebar Qur'an"
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  image: string;
  target: number;
  current: number;
  category: Category;
  daysLeft: number;
}

export enum PaymentMethod {
  QRIS = 'QRIS',
  GOPAY = 'GoPay',
  DANA = 'DANA',
  LINKAJA = 'LinkAja',
  VA_BCA = 'VA BCA',
  VA_MANDIRI = 'VA Mandiri',
  VA_BNI = 'VA BNI',
  VA_BRI = 'VA BRI',
  VA_BSI = 'VA BSI',
  VA_CIMB = 'VA CIMB',
  VA_DANAMON = 'VA Danamon',
  TRANSFER_BCA = 'Transfer BCA',
  TRANSFER_MANDIRI = 'Transfer Mandiri',
  TRANSFER_BRI = 'Transfer BRI',
  CREDIT_CARD = 'Kartu Kredit'
}

export interface DonationFormState {
  campaignId: string;
  amount: number;
  name: string;
  email: string;
  phone: string;
  notes: string;
  isAnonymous: boolean;
  paymentMethod: PaymentMethod | '';
}
