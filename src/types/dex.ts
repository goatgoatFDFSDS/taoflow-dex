export interface PoolInfo {
  id: string;
  token0: {
    symbol: string;
    address: string;
    decimals: number;
  };
  token1: {
    symbol: string;
    address: string;
    decimals: number;
  };
  tvl: number;
  apr: number;
  volume24h: number;
  volume7d: number;
  fees24h: number;
  reserve0: string;
  reserve1: string;
  lpTokenAddress: string;
  createdAt: number;
}

export interface LiquidityPosition {
  poolId: string;
  lpTokens: string;
  token0Amount: string;
  token1Amount: string;
  sharePercent: number;
  valueUSD: number;
  token0Symbol: string;
  token1Symbol: string;
}

export interface SwapTransaction {
  hash: string;
  type: 'swap';
  tokenIn: string;
  tokenOut: string;
  amountIn: string;
  amountOut: string;
  timestamp: number;
  valueUSD: number;
}

export type SortField = 'tvl' | 'apr' | 'volume24h';
export type SortDirection = 'asc' | 'desc';
