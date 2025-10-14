export enum HouseType {
  LANDED = 'Landed',
  APARTMENT = 'Apartment',
  CONDO = 'Condo',
  HDB = 'HDB',
  COMMERCIAL = 'Commercial',
  OFFICE = 'Office'
}

export enum UnitType {
  WHOLE = 'Whole Unit',
  PARTIAL = 'Partial'
}

export enum Region {
  NORTH = 'North',
  SOUTH = 'South',
  EAST = 'East',
  WEST = 'West',
  CENTRAL = 'Central'
}

export interface Listing {
  id: string
  houseType: HouseType
  unitType: UnitType
  region: Region
  nearestMRT: string
  postalCode: string
  title: string
  description: string
  monthlyRent: number
  poster: string
  photos: string[]
  latitude?: number
  longitude?: number
  createdAt: string
}

export interface User {
  id: string
  name: string
  favoriteListings: string[]
}

