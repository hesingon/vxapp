# 📸 How to Add Photos to Your Listings

## Quick Answer

**Put your images here:**
```
src/assets/listings/
```

## Current Status

✅ **Folder created**: `src/assets/listings/`  
⚠️ **Current images**: Using online placeholders from `via.placeholder.com`  
🎯 **Goal**: Replace with your own property photos

---

## Step-by-Step Guide

### Step 1: Get Your Images
Download or collect property photos. Recommended naming:
```
listing-1-1.jpg    # First photo for listing #1 (HDB)
listing-1-2.jpg    # Second photo for listing #1
listing-1-3.jpg    # Third photo for listing #1
listing-2-1.jpg    # First photo for listing #2 (Condo)
listing-2-2.jpg
listing-2-3.jpg
... etc
```

**Image Tips:**
- Format: JPG or PNG
- Size: 800x600 or 1200x900 (4:3 aspect ratio)
- Keep under 500KB each for fast loading
- Use descriptive photos (living room, bedroom, kitchen, exterior, etc.)

### Step 2: Place Images in Folder
Copy your images to:
```
/Users/dariushe/Desktop/side/vx-app/src/assets/listings/
```

### Step 3: Update Mock Data

Open `src/data/mockData.ts` and choose one of these methods:

#### Method 1: Import at Top (Recommended) ✨
```typescript
// Add at top of file
import listing1Photo1 from '../assets/listings/listing-1-1.jpg'
import listing1Photo2 from '../assets/listings/listing-1-2.jpg'
import listing1Photo3 from '../assets/listings/listing-1-3.jpg'

// Then in the listing object:
photos: [listing1Photo1, listing1Photo2, listing1Photo3]
```

#### Method 2: Require Inline
```typescript
photos: [
  require('../assets/listings/listing-1-1.jpg'),
  require('../assets/listings/listing-1-2.jpg'),
  require('../assets/listings/listing-1-3.jpg'),
]
```

#### Method 3: Direct Path (Simple)
```typescript
photos: [
  '../assets/listings/listing-1-1.jpg',
  '../assets/listings/listing-1-2.jpg',
  '../assets/listings/listing-1-3.jpg',
]
```

### Step 4: Rebuild the App
```bash
# Stop the current dev server (Ctrl+C)
# Then restart:
yarn dev:weapp
```

---

## Current Listing Image Needs

Based on your 8 listings, you need photos for:

1. **Listing 1** - HDB (3 photos): Living room, Bedroom, Kitchen
2. **Listing 2** - Condo (3 photos): Pool view, Master bedroom, Balcony
3. **Listing 3** - Apartment (2 photos): Common room, Shared kitchen
4. **Listing 4** - Landed (3 photos): Exterior, Garden, Living area
5. **Listing 5** - HDB (3 photos): Sea view, Living room, Dining
6. **Listing 6** - Office (2 photos): Office space, Meeting room
7. **Listing 7** - Commercial (2 photos): Shop front, Interior
8. **Listing 8** - Condo (3 photos): Master room, Bathroom, Facilities

**Total: 21 photos needed**

---

## Where to Get Sample Images

### Free Stock Photos:
- [Unsplash - Singapore Apartments](https://unsplash.com/s/photos/singapore-apartment)
- [Pexels - Interior Design](https://www.pexels.com/search/apartment/)
- [Pixabay - Real Estate](https://pixabay.com/images/search/apartment/)

### Tips for Finding Good Photos:
- Search for: "singapore hdb", "condo interior", "apartment living room"
- Download medium or large size (not original - too big)
- Look for bright, well-lit rooms
- Choose professional-looking photos

---

## Testing

After adding images, you should see:
- ✅ Images load in the listings cards
- ✅ Images show in the detail page gallery
- ✅ Images are swipeable in the detail view
- ✅ Works offline (images are bundled)

---

## Need Help?

1. **Images not showing?** 
   - Check file paths are correct
   - Make sure you rebuilt the app after adding images
   - Check the WeChat DevTools console for errors

2. **Images too large?**
   - Resize to 1200x900 or smaller
   - Use JPG with 80% quality
   - Compress with tools like TinyPNG

3. **Want to use remote images?**
   - Keep using URLs (current setup)
   - Make sure URLs are HTTPS
   - WeChat may require whitelisting domains

---

## Example File Structure

```
src/
├── assets/
│   ├── listings/           ← PUT YOUR IMAGES HERE
│   │   ├── listing-1-1.jpg
│   │   ├── listing-1-2.jpg
│   │   ├── listing-1-3.jpg
│   │   ├── listing-2-1.jpg
│   │   ├── listing-2-2.jpg
│   │   └── ... (21 total)
│   ├── home.png           (tab icon)
│   ├── home-active.png    (tab icon)
│   ├── user.png           (tab icon)
│   └── user-active.png    (tab icon)
└── data/
    └── mockData.ts         ← UPDATE THIS FILE
```

---

## Quick Test

Want to test with just one listing first?

1. Add 3 images for listing #1: `listing-1-1.jpg`, `listing-1-2.jpg`, `listing-1-3.jpg`
2. Update just listing #1 in mockData.ts
3. Rebuild and check if it works
4. Then add the rest!

---

**Note**: The app currently works fine with the placeholder URLs, but local images will:
- ✅ Work offline
- ✅ Load faster
- ✅ Look more realistic
- ✅ Be bundled in the mini-program

