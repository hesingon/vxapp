/**
 * EXAMPLE: How to use local images in mockData.ts
 * 
 * After placing your images in src/assets/listings/, 
 * update mockData.ts following this pattern:
 */

import { Listing, HouseType, UnitType, Region } from '../types/listing'

// Option 1: Import images at the top of the file
// Uncomment these after you add real images
/*
import listing1Photo1 from '../assets/listings/listing-1-1.jpg'
import listing1Photo2 from '../assets/listings/listing-1-2.jpg'
import listing1Photo3 from '../assets/listings/listing-1-3.jpg'
import listing2Photo1 from '../assets/listings/listing-2-1.jpg'
import listing2Photo2 from '../assets/listings/listing-2-2.jpg'
import listing2Photo3 from '../assets/listings/listing-2-3.jpg'
// ... etc
*/

export const mockListings: Listing[] = [
  {
    id: '1',
    houseType: HouseType.HDB,
    unitType: UnitType.WHOLE,
    region: Region.CENTRAL,
    nearestMRT: 'Bishan MRT',
    postalCode: '570123',
    title: 'Spacious 3-Room HDB near Bishan MRT',
    description: 'Well-maintained 3-room HDB flat with excellent amenities.',
    monthlyRent: 2800,
    poster: 'John Tan',
    
    // OPTION A: Using imported images (recommended)
    // photos: [listing1Photo1, listing1Photo2, listing1Photo3],
    
    // OPTION B: Using require() inline
    // photos: [
    //   require('../assets/listings/listing-1-1.jpg'),
    //   require('../assets/listings/listing-1-2.jpg'),
    //   require('../assets/listings/listing-1-3.jpg'),
    // ],
    
    // OPTION C: Using direct import paths (works in Taro)
    // photos: [
    //   '../assets/listings/listing-1-1.jpg',
    //   '../assets/listings/listing-1-2.jpg',
    //   '../assets/listings/listing-1-3.jpg',
    // ],
    
    // CURRENT: Using remote placeholder URLs (works but needs internet)
    photos: [
      'https://via.placeholder.com/400x300/4CAF50/ffffff?text=Living+Room',
      'https://via.placeholder.com/400x300/2196F3/ffffff?text=Bedroom',
      'https://via.placeholder.com/400x300/FF9800/ffffff?text=Kitchen'
    ],
    
    latitude: 1.3521,
    longitude: 103.8198,
    createdAt: '2025-10-10'
  },
  // ... more listings
]

/**
 * STEPS TO USE LOCAL IMAGES:
 * 
 * 1. Add your images to: src/assets/listings/
 *    Example files:
 *    - listing-1-1.jpg (HDB living room)
 *    - listing-1-2.jpg (HDB bedroom)
 *    - listing-1-3.jpg (HDB kitchen)
 *    - listing-2-1.jpg (Condo pool view)
 *    - etc...
 * 
 * 2. Choose your preferred method (Option A, B, or C above)
 * 
 * 3. Update src/data/mockData.ts with your chosen method
 * 
 * 4. Rebuild: yarn dev:weapp
 * 
 * 5. Images will be bundled into the mini-program and work offline!
 */

