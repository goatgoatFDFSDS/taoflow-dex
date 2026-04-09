'use client';

import { useState, useMemo } from 'react';
import { PoolInfo, SortField, SortDirection } from '@/types/dex';

const MOCK_POOLS: PoolInfo[] = [
  {
    id: '1',
    token0: { symbol: 'TAO', address: 'NATIVE', decimals: 18 },
    token1: { symbol: 'TFLOW', address: '0x743fD5E76714394C1DB6790E83b9B50cdeC03A91', decimals: 18 },
    tvl: 2840000,
    apr: 48.2,
    volume24h: 384000,
    volume7d: 2100000,
    fees24h: 1152,
    reserve0: '7100',
    reserve1: '35500000',
    lpTokenAddress: '0xaaaa000000000000000000000000000000000001',
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
  },
  {
    id: '2',
    token0: { symbol: 'TAO', address: 'NATIVE', decimals: 18 },
    token1: { symbol: 'USDC', address: '0x0000000000000000000000000000000000000001', decimals: 6 },
    tvl: 8400000,
    apr: 24.7,
    volume24h: 1200000,
    volume7d: 7800000,
    fees24h: 3600,
    reserve0: '21000',
    reserve1: '8400000',
    lpTokenAddress: '0xaaaa000000000000000000000000000000000002',
    createdAt: Date.now() - 60 * 24 * 60 * 60 * 1000,
  },
  {
    id: '3',
    token0: { symbol: 'TAO', address: 'NATIVE', decimals: 18 },
    token1: { symbol: 'WBTC', address: '0x0000000000000000000000000000000000000003', decimals: 8 },
    tvl: 5200000,
    apr: 18.4,
    volume24h: 640000,
    volume7d: 3900000,
    fees24h: 1920,
    reserve0: '6500',
    reserve1: '33.87',
    lpTokenAddress: '0xaaaa000000000000000000000000000000000003',
    createdAt: Date.now() - 45 * 24 * 60 * 60 * 1000,
  },
  {
    id: '4',
    token0: { symbol: 'USDC', address: '0x0000000000000000000000000000000000000001', decimals: 6 },
    token1: { symbol: 'USDT', address: '0x0000000000000000000000000000000000000002', decimals: 6 },
    tvl: 12000000,
    apr: 8.1,
    volume24h: 3400000,
    volume7d: 22000000,
    fees24h: 10200,
    reserve0: '6000000',
    reserve1: '6000000',
    lpTokenAddress: '0xaaaa000000000000000000000000000000000004',
    createdAt: Date.now() - 90 * 24 * 60 * 60 * 1000,
  },
  {
    id: '5',
    token0: { symbol: 'TFLOW', address: '0x743fD5E76714394C1DB6790E83b9B50cdeC03A91', decimals: 18 },
    token1: { symbol: 'USDC', address: '0x0000000000000000000000000000000000000001', decimals: 6 },
    tvl: 960000,
    apr: 72.5,
    volume24h: 180000,
    volume7d: 1100000,
    fees24h: 540,
    reserve0: '12000000',
    reserve1: '960000',
    lpTokenAddress: '0xaaaa000000000000000000000000000000000005',
    createdAt: Date.now() - 14 * 24 * 60 * 60 * 1000,
  },
];

export function usePools() {
  const [sortField, setSortField] = useState<SortField>('tvl');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPools = useMemo(() => {
    let pools = [...MOCK_POOLS];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      pools = pools.filter(
        (p) =>
          p.token0.symbol.toLowerCase().includes(q) ||
          p.token1.symbol.toLowerCase().includes(q)
      );
    }

    pools.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      return sortDirection === 'desc' ? bVal - aVal : aVal - bVal;
    });

    return pools;
  }, [sortField, sortDirection, searchQuery]);

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection((d) => (d === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  return {
    pools: filteredPools,
    sortField,
    sortDirection,
    searchQuery,
    setSearchQuery,
    handleSort,
  };
}
