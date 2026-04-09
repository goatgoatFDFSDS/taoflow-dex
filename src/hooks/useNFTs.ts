'use client';

import { useState, useMemo } from 'react';
import { NFTCollection, NFTItem, CollectionCategory, SortOption } from '@/types/nft';
import { MOCK_COLLECTIONS, getMockNFTs } from '@/lib/nft';

export function useCollections() {
  const [category, setCategory] = useState<CollectionCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCollections = useMemo(() => {
    let collections = [...MOCK_COLLECTIONS];

    if (category !== 'all') {
      collections = collections.filter((c) => c.category === category);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      collections = collections.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }

    return collections;
  }, [category, searchQuery]);

  return {
    collections: filteredCollections,
    allCollections: MOCK_COLLECTIONS,
    category,
    setCategory,
    searchQuery,
    setSearchQuery,
  };
}

export function useCollection(address: string) {
  const collection = MOCK_COLLECTIONS.find(
    (c) => c.address.toLowerCase() === address.toLowerCase()
  );
  const nfts = useMemo(() => getMockNFTs(address), [address]);

  return { collection, nfts };
}

export function useNFT(collectionAddress: string, tokenId: string) {
  const collection = MOCK_COLLECTIONS.find(
    (c) => c.address.toLowerCase() === collectionAddress.toLowerCase()
  );
  const allNFTs = getMockNFTs(collectionAddress, 100);
  const nft = allNFTs.find((n) => n.tokenId === tokenId) || null;

  return { nft, collection };
}
