export interface NFTAttribute {
  trait_type: string;
  value: string;
}

export interface NFTItem {
  tokenId: string;
  collectionAddress: string;
  collectionName: string;
  name: string;
  description: string;
  image: string;
  owner: string;
  listed: boolean;
  price?: number;
  attributes: NFTAttribute[];
  lastSalePrice?: number;
  createdAt: number;
}

export interface NFTCollection {
  address: string;
  name: string;
  description: string;
  image: string;
  floorPrice: number;
  totalVolume: number;
  itemCount: number;
  ownerCount: number;
  verified: boolean;
  category: 'art' | 'utility' | 'gaming' | 'music' | 'other';
}

export type MarketplaceFilter = 'all' | 'listed' | 'owned';
export type CollectionCategory = 'all' | 'art' | 'utility' | 'gaming' | 'music';
export type SortOption = 'price_asc' | 'price_desc' | 'recent' | 'floor';
