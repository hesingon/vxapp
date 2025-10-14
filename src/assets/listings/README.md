# Listing Images Guide

## Where to Put Images

Place your listing photos in this folder: `src/assets/listings/`

## Folder Structure (Example)

```
src/assets/listings/
├── listing-1-1.jpg     # First photo for listing 1
├── listing-1-2.jpg     # Second photo for listing 1
├── listing-1-3.jpg     # Third photo for listing 1
├── listing-2-1.jpg     # First photo for listing 2
├── listing-2-2.jpg
├── listing-2-3.jpg
├── listing-3-1.jpg
├── listing-3-2.jpg
└── ... etc
```

Or organize by listing ID:
```
src/assets/listings/
├── 1/
│   ├── photo1.jpg
│   ├── photo2.jpg
│   └── photo3.jpg
├── 2/
│   ├── photo1.jpg
│   ├── photo2.jpg
│   └── photo3.jpg
└── ... etc
```

## Image Requirements for WeChat Mini-Programs

- **Formats**: JPG, PNG, GIF, WebP
- **Recommended Size**: 750px width (2x screen width) or 1500px for high-res displays
- **Max File Size**: Keep under 500KB per image for fast loading
- **Aspect Ratio**: 4:3 works well for listing cards (e.g., 800x600, 1200x900)

## How to Reference Local Images

In `src/data/mockData.ts`, import and use images like this:

```typescript
// Option 1: Individual imports
import listing1Photo1 from '../assets/listings/listing-1-1.jpg'
import listing1Photo2 from '../assets/listings/listing-1-2.jpg'

photos: [listing1Photo1, listing1Photo2]

// Option 2: Direct path (Taro will handle it)
photos: [
  require('../assets/listings/listing-1-1.jpg'),
  require('../assets/listings/listing-1-2.jpg'),
]
```

## Current Setup

Right now, the app uses remote placeholder images from `https://via.placeholder.com/`. 
Once you add real images to this folder, update the `mockData.ts` file to reference them.

## Sample Images

You can get free sample property images from:
- [Unsplash](https://unsplash.com/s/photos/singapore-apartment)
- [Pexels](https://www.pexels.com/search/apartment/)
- Take screenshots from property sites (for demo only)

## Quick Start

1. Download some property images
2. Rename them to `listing-1-1.jpg`, `listing-1-2.jpg`, etc.
3. Place them in `src/assets/listings/`
4. Update `src/data/mockData.ts` to use the local paths
5. Rebuild the app: `yarn dev:weapp`

