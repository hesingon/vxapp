import Taro from '@tarojs/taro'

const FAVORITES_KEY = 'favorites'

export const getFavorites = (): string[] => {
  try {
    const favorites = Taro.getStorageSync(FAVORITES_KEY)
    return favorites ? JSON.parse(favorites) : []
  } catch (e) {
    console.error('Failed to get favorites:', e)
    return []
  }
}

export const addToFavorites = (listingId: string): void => {
  try {
    const favorites = getFavorites()
    if (!favorites.includes(listingId)) {
      favorites.push(listingId)
      Taro.setStorageSync(FAVORITES_KEY, JSON.stringify(favorites))
    }
  } catch (e) {
    console.error('Failed to add to favorites:', e)
  }
}

export const removeFromFavorites = (listingId: string): void => {
  try {
    const favorites = getFavorites()
    const updated = favorites.filter(id => id !== listingId)
    Taro.setStorageSync(FAVORITES_KEY, JSON.stringify(updated))
  } catch (e) {
    console.error('Failed to remove from favorites:', e)
  }
}

export const isFavorite = (listingId: string): boolean => {
  const favorites = getFavorites()
  return favorites.includes(listingId)
}

