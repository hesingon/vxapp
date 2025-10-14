# 租房小程序 (Rental House Listing WeChat Mini Program)

A WeChat mini-program for browsing and managing rental house listings in Singapore.

## Features

### 1. 房源 (Listings Page)
- **Card View & Map View Toggle**: Switch between card-based listing view and map view (map view placeholder for now)
- **Filter Functionality**: Filter listings by:
  - House Type (Landed, Apartment, Condo, HDB, Commercial, Office)
  - Unit Type (Whole Unit, Partial)
  - Region (North, South, East, West, Central)
  - Price Range (slider from $0 to $10,000/month)
- **Listing Cards**: Display key information including:
  - Property photos
  - Title and description
  - Location (region and nearest MRT)
  - Monthly rent
  - House type badge
  - Favorite button

### 2. 房源详情 (Listing Detail Page)
- **Image Gallery**: Swipeable photo gallery with auto-play
- **Detailed Information**:
  - Property type and rental type
  - Region and location info
  - Nearest MRT station
  - Postal code
  - Full description
  - Poster information
  - Published date
- **Actions**:
  - Save to favorites
  - Share (placeholder)
  - Contact poster (placeholder)

### 3. 我的信息 (My Info/Profile Page)
- **User Information**: Display user ID and name
- **Statistics**: Show counts for favorites, browsing history, and published listings
- **Favorites Collection**: View all saved listings with:
  - Quick preview with image
  - Price and location
  - Navigate to detail page
- **Settings Menu**: Placeholder for notifications, privacy, help, and about sections

### 4. Favorites System
- **Persistent Storage**: Uses Taro's local storage to save favorites
- **Real-time Updates**: Favorites sync across all pages
- **Visual Feedback**: Heart icon shows filled state for favorited listings
- **Toast Notifications**: Feedback when adding/removing favorites

## Technical Implementation

### Project Structure
```
src/
├── app.ts              # App entry point
├── app.config.ts       # App configuration with tabBar setup
├── app.scss            # Global styles
├── assets/             # Tab bar icons
├── types/
│   └── listing.ts      # TypeScript interfaces and enums
├── data/
│   └── mockData.ts     # Mock listing data (8 sample listings)
├── utils/
│   └── storage.ts      # Local storage utilities for favorites
└── pages/
    ├── listings/       # Main listings page with filters
    ├── listing-detail/ # Detail view for single listing
    └── profile/        # User profile and favorites
```

### Data Model

#### Listing Properties
- **id**: Unique identifier
- **houseType**: Landed | Apartment | Condo | HDB | Commercial | Office
- **unitType**: Whole Unit | Partial
- **region**: North | South | East | West | Central
- **nearestMRT**: MRT station name
- **postalCode**: Singapore postal code
- **title**: Listing title
- **description**: Full description
- **monthlyRent**: Rental price in SGD
- **poster**: Name of person who posted
- **photos**: Array of image URLs
- **latitude/longitude**: GPS coordinates (for future map feature)
- **createdAt**: Publish date

### Mock Data
The app includes 8 diverse sample listings covering:
- Different property types (HDB, Condo, Landed, Apartment, Office, Commercial)
- Various regions across Singapore
- Different price ranges ($800 - $8,000/month)
- Both whole units and partial rentals

## Development

### Prerequisites
- Node.js
- Yarn
- WeChat DevTools

### Install Dependencies
```bash
yarn install
```

### Development Mode
```bash
yarn dev:weapp
```

### Build for Production
```bash
NODE_ENV=production yarn build:weapp
```

## Future Enhancements

1. **Map View**: Integrate real map functionality to show listings by location
2. **Backend Integration**: Connect to real API instead of mock data
3. **User Authentication**: Implement login system
4. **Create Listings**: Allow users to post their own listings
5. **Edit/Delete**: CRUD operations for user's own listings
6. **Advanced Search**: Search by keywords, more filters
7. **Messaging**: In-app chat between posters and interested parties
8. **Payment Integration**: Handle deposits and rental payments
9. **Reviews & Ratings**: User feedback system
10. **Recommendations**: AI-based listing suggestions

## UI/UX Highlights

- **Modern Design**: Clean, card-based interface with smooth transitions
- **Responsive**: Optimized for mobile viewing
- **Intuitive Navigation**: Bottom tab bar for easy access to main sections
- **Visual Feedback**: Active states, loading states, and toast messages
- **Empty States**: Helpful messages when no data is available
- **Color Scheme**: Professional blue theme (#6190E8) with good contrast

## Tech Stack

- **Framework**: Taro 4.1.7 (React-based)
- **UI Library**: Taro UI 3.2.1
- **Language**: TypeScript
- **Styling**: SCSS
- **State Management**: Component state (can be upgraded to Redux/MobX)
- **Storage**: Taro Local Storage API

## Notes

- All data is currently mock data stored in the client
- Map view is a placeholder and needs Google Maps/Baidu Maps integration
- Contact and share features show modal dialogs (implementation needed)
- Settings menu items are placeholder links

---

Built with ❤️ using Taro Framework

