import { Listing, HouseType, UnitType, Region, User } from '../types/listing'

// Import local images
import listing1Photo1 from '../assets/listings/listing-1-1.jpg'
import listing1Photo2 from '../assets/listings/listing-1-2.jpg'
import listing1Photo3 from '../assets/listings/listing-1-3.jpg'
import listing2Photo1 from '../assets/listings/listing-2-1.jpg'
import listing3Photo1 from '../assets/listings/listing-3-1.jpg'
import listing4Photo1 from '../assets/listings/listing-4-1.jpg'
import listing4Photo2 from '../assets/listings/listing-4-2.jpg'
import listing5Photo1 from '../assets/listings/listing-5-1.jpg'
import listing5Photo2 from '../assets/listings/listing-5-2.jpg'

export const mockListings: Listing[] = [
  {
    id: '1',
    houseType: HouseType.HDB,
    unitType: UnitType.WHOLE,
    region: Region.CENTRAL,
    nearestMRT: 'Bishan MRT',
    postalCode: '570123',
    title: 'Spacious 3-Room HDB near Bishan MRT',
    description: 'Well-maintained 3-room HDB flat with excellent amenities. Close to MRT, shopping malls, and schools. Fully furnished with aircon in all rooms.',
    monthlyRent: 2800,
    poster: 'John Tan',
    photos: [listing1Photo1, listing1Photo2, listing1Photo3],
    latitude: 1.3521,
    longitude: 103.8198,
    createdAt: '2025-10-10'
  },
  {
    id: '2',
    houseType: HouseType.CONDO,
    unitType: UnitType.WHOLE,
    region: Region.EAST,
    nearestMRT: 'Paya Lebar MRT',
    postalCode: '409051',
    title: 'Luxury 2-Bedroom Condo with Pool View',
    description: 'Modern condo with swimming pool, gym, and 24/7 security. Walking distance to Paya Lebar MRT and shopping centers. Comes with parking space.',
    monthlyRent: 3800,
    poster: 'Sarah Lim',
    photos: [
      listing2Photo1,
      listing1Photo3,
      listing1Photo2
    ],
    latitude: 1.3177,
    longitude: 103.8926,
    createdAt: '2025-10-12'
  },
  {
    id: '3',
    houseType: HouseType.APARTMENT,
    unitType: UnitType.PARTIAL,
    region: Region.WEST,
    nearestMRT: 'Clementi MRT',
    postalCode: '129588',
    title: 'Common Room in Clementi Apartment',
    description: 'Cozy common room available in shared apartment. Includes utilities and WiFi. Near NUS and polytechnics. Ideal for students.',
    monthlyRent: 800,
    poster: 'Mike Chen',
    photos: [
      listing3Photo1
    ],
    latitude: 1.3152,
    longitude: 103.7649,
    createdAt: '2025-10-11'
  },
  {
    id: '4',
    houseType: HouseType.LANDED,
    unitType: UnitType.WHOLE,
    region: Region.NORTH,
    nearestMRT: 'Yishun MRT',
    postalCode: '768019',
    title: 'Beautiful Landed House with Garden',
    description: 'Spacious 4-bedroom landed property with private garden and parking for 2 cars. Perfect for families. Pet-friendly.',
    monthlyRent: 5500,
    poster: 'David Wong',
    photos: [
      listing4Photo1,
      listing4Photo2,
      listing1Photo1
    ],
    latitude: 1.4294,
    longitude: 103.8353,
    createdAt: '2025-10-09'
  },
  {
    id: '5',
    houseType: HouseType.HDB,
    unitType: UnitType.WHOLE,
    region: Region.SOUTH,
    nearestMRT: 'Harbourfront MRT',
    postalCode: '098585',
    title: 'Sea-Facing 4-Room HDB Near Harbourfront',
    description: 'Rare sea-facing HDB with stunning views. Recently renovated with modern fittings. Near Vivo City and Sentosa.',
    monthlyRent: 3200,
    poster: 'Lisa Koh',
    photos: [
      listing5Photo1,
      listing5Photo2,
      listing3Photo1
    ],
    latitude: 1.2654,
    longitude: 103.8223,
    createdAt: '2025-10-13'
  },
  {
    id: '6',
    houseType: HouseType.OFFICE,
    unitType: UnitType.WHOLE,
    region: Region.CENTRAL,
    nearestMRT: 'Raffles Place MRT',
    postalCode: '048619',
    title: 'Premium Office Space in CBD',
    description: 'Grade A office space in the heart of CBD. Fully fitted with meeting rooms and pantry. 24/7 access with security.',
    monthlyRent: 8000,
    poster: 'Alex Ng',
    photos: [
      listing5Photo1,
      listing4Photo1
    ],
    latitude: 1.2839,
    longitude: 103.8510,
    createdAt: '2025-10-08'
  },
  {
    id: '7',
    houseType: HouseType.COMMERCIAL,
    unitType: UnitType.WHOLE,
    region: Region.EAST,
    nearestMRT: 'Bedok MRT',
    postalCode: '460212',
    title: 'Ground Floor Shop Space',
    description: 'Prime ground floor commercial space suitable for retail or F&B. High foot traffic area with ample parking.',
    monthlyRent: 6500,
    poster: 'Rachel Teo',
    photos: [
      listing3Photo1,
      listing2Photo1
    ],
    latitude: 1.3244,
    longitude: 103.9273,
    createdAt: '2025-10-14'
  },
  {
    id: '8',
    houseType: HouseType.CONDO,
    unitType: UnitType.PARTIAL,
    region: Region.CENTRAL,
    nearestMRT: 'Orchard MRT',
    postalCode: '238859',
    title: 'Master Room in Luxury Orchard Condo',
    description: 'Spacious master bedroom with ensuite bathroom in premium Orchard condo. All amenities included. Perfect location.',
    monthlyRent: 1800,
    poster: 'James Lee',
    photos: [
      listing1Photo1,
      listing1Photo2,
      listing5Photo2
    ],
    latitude: 1.3048,
    longitude: 103.8318,
    createdAt: '2025-10-13'
  }
]

export const mockUser: User = {
  id: 'user123',
  name: 'Demo User',
  favoriteListings: []
}

