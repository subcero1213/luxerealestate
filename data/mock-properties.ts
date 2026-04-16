import { Property, Agent, Amenity } from '@/lib/types';

const defaultAgent: Agent = {
  id: 'agent1',
  name: 'Sarah Jenkins',
  avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  rating: 4.9,
  isTopRated: true,
};

const amenitiesPool: Amenity[] = [
  { id: '1', name: 'Smart Home System', icon: 'cpu' },
  { id: '2', name: 'Infinity Pool', icon: 'waves' },
  { id: '3', name: 'Home Theater', icon: 'play' },
  { id: '4', name: 'EV Charging', icon: 'zap' },
  { id: '5', name: 'Private Gym', icon: 'dumbbell' },
  { id: '6', name: 'Wine Cellar', icon: 'glass-water' },
  { id: '7', name: 'Security 24/7', icon: 'shield' },
  { id: '8', name: 'Helipad', icon: 'plane' },
];

const propertyTypes = ['Villa', 'Penthouse', 'House', 'Apartment', 'Mansion'] as const;
const cities = ['Palo Alto', 'Miami', 'New York', 'Los Angeles', 'Aspen', 'London', 'Dubai', 'Monaco'];

// Curated list of high-quality, verified architectural photo IDs from Unsplash
// These are known to be stable and public
const workingImageIds = [
  '1512917774080-9991f1c4c750',
  '1613490493576-7fde63acd811',
  '1613977257363-707ba9348227',
  '1613977257592-4871e5fcd7c4',
  '1600585154340-be6161a56a0c',
  '1600596542815-ffad4c1539a9',
  '1600607687920-4e2a09cf159d',
  '1600566753190-17f0bb2a6c3e',
  '1600047509807-ba8f99d2cdde',
  '1600573472591-ee6b68d14c68',
  '1600210492486-724fe5c67fb0',
  '1600566753086-00f18fb6f3ea',
  '1600585154526-990dced4db0d',
  '1600566752355-35792bedcfea',
  '1600573472550-8090b5e0745e',
  '1600047509358-9dc7506a6898',
  '1600566753151-384129cf4e3e',
  '1600585154363-67eb9e2e2099',
  '1600607687644-c7171b42498f',
  '1512918766775-256e1141932f',
  '1480074568708-e7b720bb3f09',
  '1518780664697-55e3ad937233',
  '1449156001433-40019488424b',
  '1580584107123-b11c8a24c57e'
];

export const mockProperties: Property[] = Array.from({ length: 40 }).map((_, i) => {
  const id = (i + 1).toString();
  const type = propertyTypes[i % propertyTypes.length];
  const city = cities[i % cities.length];
  const price = 500000 + (i * 250000);
  const beds = (i % 5) + 2;
  const baths = (i % 4) + 2;
  const area = 200 + (i * 15);
  
  // Select 5 unique images for each property from the working list
  const images = Array.from({ length: 5 }).map((_, imgIdx) => {
    const photoId = workingImageIds[(i * 3 + imgIdx) % workingImageIds.length];
    return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=1200&q=80`;
  });

  return {
    id,
    title: `${type} de Lujo en ${city} #${id}`,
    description: `Esta espectacular propiedad tipo ${type} situada en el corazón de ${city} representa la cumbre del diseño contemporáneo. Con acabados artesanales, tecnología de punta y vistas inigualables, ofrece una experiencia de vida reservada para los más exigentes.`,
    location: {
      address: `${100 + i} Luxury Ave`,
      city: city,
      state: 'ST',
      zipCode: '90210'
    },
    price: price,
    priceDisplay: `$${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`,
    propertyType: type,
    type: 'sale',
    category: i % 2 === 0 ? 'Buy' : 'Rent',
    beds,
    baths,
    area,
    images,
    agent: defaultAgent,
    amenities: amenitiesPool.slice(0, 4 + (i % 4)),
    badges: i % 3 === 0 ? ['EXCLUSIVE', 'HOT DEAL'] : ['NEW LISTING'],
    isPremium: i % 5 === 0,
    isFavorite: false,
    createdAt: '2024-03-22T10:00:00.000Z',
    stats: {
      sqm: area,
      bedrooms: beds,
      bathrooms: baths,
      garage: (i % 3) + 1
    }
  };
});
