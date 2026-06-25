export interface Product {
  id: number;
  name: string;
  category: string;
  weight: string;
  description: string;
  price: number;
  originalPrice: number | null;
  discount: number | null;
  rating: number;
  sold: string;
  image: string;
  badge: 'TERLARIS' | 'BARU' | 'PROMO' | null;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Nugget Ayam Crispy',
    category: 'NUGGET & OLAHAN AYAM',
    weight: '500g (±25 pcs)',
    description: 'Nugget ayam crispy dengan rasa gurih dan renyah. Cocok untuk lauk sehari-hari maupun camilan anak. Dibuat dari daging ayam segar pilihan tanpa pengawet berbahaya.',
    price: 35000,
    originalPrice: 42000,
    discount: 17,
    rating: 4.9,
    sold: '1.250 terjual',
    image: '/images/nugget.jpg',
    badge: 'TERLARIS',
  },
  {
    id: 2,
    name: 'Sosis Sapi Premium',
    category: 'SOSIS & OLAHAN DAGING',
    weight: '375g (±15 pcs)',
    description: 'Sosis sapi premium dengan tekstur kenyal dan rasa daging yang khas. Ideal untuk BBQ, hotdog, atau bekal sekolah anak.',
    price: 28000,
    originalPrice: 33000,
    discount: 15,
    rating: 4.8,
    sold: '980 terjual',
    image: '/images/sosis.jpg',
    badge: 'TERLARIS',
  },
  {
    id: 3,
    name: 'Siomay Ikan Tenggiri',
    category: 'DIMSUM & SIOMAY',
    weight: '400g (±20 pcs)',
    description: 'Siomay ikan tenggiri asli dengan bumbu kacang yang nikmat. Tekstur lembut dan rasa ikan yang segar. Tinggal kukus dan sajikan.',
    price: 32000,
    originalPrice: null,
    discount: null,
    rating: 4.7,
    sold: '870 terjual',
    image: '/images/siomay.jpg',
    badge: 'TERLARIS',
  },
  {
    id: 4,
    name: 'Bakso Sapi Original',
    category: 'BAKSO & OLAHAN DAGING',
    weight: '500g (±30 pcs)',
    description: 'Bakso sapi original dengan daging sapi pilihan. Kenyal, gurih, dan cocok untuk kuah bakso atau digoreng.',
    price: 30000,
    originalPrice: null,
    discount: null,
    rating: 4.8,
    sold: '1.1rb terjual',
    image: '/images/bakso.jpg',
    badge: 'TERLARIS',
  },
  {
    id: 5,
    name: 'Udang Crispy Tempura',
    category: 'SEAFOOD & OLAHAN IKAN',
    weight: '300g (±12 pcs)',
    description: 'Udang crispy tempura dengan balutan tepung renyah. Udang segar berkualitas tinggi yang diproses secara higienis.',
    price: 45000,
    originalPrice: null,
    discount: null,
    rating: 4.9,
    sold: '320 terjual',
    image: '/images/tempura.jpg',
    badge: 'BARU',
  },
  {
    id: 6,
    name: 'Kentang Goreng Crinkle',
    category: 'KENTANG & SNACK',
    weight: '1kg',
    description: 'Kentang goreng crinkle cut dengan potongan bergelombang yang renyah di luar dan lembut di dalam. Cocok untuk camilan keluarga.',
    price: 38000,
    originalPrice: 45000,
    discount: 16,
    rating: 4.6,
    sold: '650 terjual',
    image: '/images/kentang.jpg',
    badge: 'PROMO',
  },
];

export const categories = [
  'Semua',
  'Nugget & Olahan Ayam',
  'Sosis & Olahan Daging',
  'Dimsum & Siomay',
  'Bakso & Olahan Daging',
  'Seafood & Olahan Ikan',
  'Kentang & Snack',
];
