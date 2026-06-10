const VILLA_DATA = {
  settings: {
    minNights: 2,
    weekendHolidayMinNights: 3,
    cleaningFee: 180,
    taxRate: 0.04,
    whatsapp: '5511999999999',
    email: 'reservas@villacipreste.com.br',
    address: 'Serra Negra, SP',
    mapEmbed: 'https://www.google.com/maps?q=Serra%20Negra%20SP&output=embed'
  },
  chalets: [
    {
      id: 'cipreste-01',
      name: 'Cipreste Um',
      cover: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80',
      capacity: 2,
      beds: '1 cama queen',
      baths: 1,
      price: 780,
      status: 'available',
      amenities: ['Lareira', 'Banheira de imersão', 'Varanda privativa', 'Vista para a serra']
    },
    {
      id: 'cipreste-02',
      name: 'Cipreste Dois',
      cover: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=80',
      capacity: 2,
      beds: '1 cama king',
      baths: 1,
      price: 820,
      status: 'available',
      amenities: ['Deck externo', 'Cozinha compacta', 'Lareira', 'Roupas de cama premium']
    },
    {
      id: 'cipreste-03',
      name: 'Cipreste Três',
      cover: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=80',
      capacity: 3,
      beds: '1 cama queen + sofá-cama',
      baths: 1,
      price: 890,
      status: 'consult',
      amenities: ['Banheira', 'Varanda', 'Cozinha equipada', 'Vista para o bosque']
    },
    {
      id: 'cipreste-04',
      name: 'Cipreste Quatro',
      cover: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=80',
      capacity: 4,
      beds: '1 cama king + 2 solteiro',
      baths: 2,
      price: 1080,
      status: 'available',
      amenities: ['Dois banheiros', 'Cozinha completa', 'Lareira', 'Área externa']
    },
    {
      id: 'cipreste-05',
      name: 'Cipreste Cinco',
      cover: 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1400&q=80',
      capacity: 2,
      beds: '1 cama queen',
      baths: 1,
      price: 760,
      status: 'unavailable',
      amenities: ['Varanda coberta', 'Lareira', 'Mini cozinha', 'Silêncio absoluto']
    },
    {
      id: 'cipreste-06',
      name: 'Cipreste Seis',
      cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
      capacity: 2,
      beds: '1 cama king',
      baths: 1,
      price: 840,
      status: 'available',
      amenities: ['Ofurô externo', 'Vista aberta', 'Café especial', 'Amenities naturais']
    },
    {
      id: 'cipreste-07',
      name: 'Cipreste Sete',
      cover: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
      capacity: 4,
      beds: '2 camas queen',
      baths: 2,
      price: 1120,
      status: 'consult',
      amenities: ['Sala integrada', 'Cozinha equipada', 'Dois quartos', 'Deck panorâmico']
    },
    {
      id: 'cipreste-08',
      name: 'Cipreste Oito',
      cover: 'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=1400&q=80',
      capacity: 2,
      beds: '1 cama queen',
      baths: 1,
      price: 790,
      status: 'available',
      amenities: ['Banheira', 'Lareira', 'Varanda privativa', 'Cozinha compacta']
    },
    {
      id: 'cipreste-09',
      name: 'Cipreste Nove',
      cover: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80',
      capacity: 5,
      beds: '1 king + 3 solteiro',
      baths: 2,
      price: 1280,
      status: 'available',
      amenities: ['Chalé família', 'Cozinha completa', 'Lareira', 'Vista ampla']
    }
  ],
  blockedDates: {
    'cipreste-01': ['2026-06-14', '2026-06-15', '2026-06-16'],
    'cipreste-02': ['2026-06-20', '2026-06-21'],
    'cipreste-03': ['2026-06-18', '2026-06-19', '2026-06-20'],
    'cipreste-05': ['2026-06-10', '2026-06-11', '2026-06-12', '2026-06-13'],
    'cipreste-07': ['2026-06-25', '2026-06-26', '2026-06-27']
  },
  manualBlocks: [
    { chaletId: 'cipreste-05', from: '2026-06-10', to: '2026-06-13', note: 'Manutenção preventiva' },
    { chaletId: 'cipreste-07', from: '2026-06-25', to: '2026-06-27', note: 'Reserva via WhatsApp' }
  ],
  reservations: [
    { code: 'VC-1024', chaletId: 'cipreste-01', guest: 'Marina A.', checkin: '2026-06-14', checkout: '2026-06-16', status: 'confirmed', total: 1780 },
    { code: 'VC-1025', chaletId: 'cipreste-02', guest: 'Rafael M.', checkin: '2026-06-20', checkout: '2026-06-22', status: 'pending_payment', total: 1890 }
  ],
  gallery: [
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=80',
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=80',
    'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1100&q=80',
    'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1100&q=80',
    'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1100&q=80',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1100&q=80',
    'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=1100&q=80'
  ]
};
