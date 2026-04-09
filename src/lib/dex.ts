import { Token } from './constants';

export interface SwapQuote {
  inputAmount: string;
  outputAmount: string;
  priceImpact: number;
  minimumReceived: string;
  fee: string;
  path: string[];
  executionPrice: string;
}

export interface PoolReserves {
  reserve0: bigint;
  reserve1: bigint;
  token0: Token;
  token1: Token;
}

// Mock quote engine — replace with real router calls when contracts are deployed
export function getMockQuote(
  tokenIn: Token,
  tokenOut: Token,
  amountIn: string,
  slippage: number
): SwapQuote | null {
  const amount = parseFloat(amountIn);
  if (!amount || amount <= 0) return null;

  // Mock prices (TAO-centric)
  const mockPrices: Record<string, number> = {
    TAO: 400,
    TFLOW: 0.08,
    USDC: 1,
    USDT: 1,
    WBTC: 62000,
  };

  const priceIn = mockPrices[tokenIn.symbol] || 1;
  const priceOut = mockPrices[tokenOut.symbol] || 1;
  const valueUSD = amount * priceIn;
  const rawOutput = valueUSD / priceOut;

  // Add some mock price impact
  const impact = Math.min((amount * priceIn) / 50000, 5);
  const outputWithImpact = rawOutput * (1 - impact / 100);
  const minReceived = outputWithImpact * (1 - slippage / 100);

  return {
    inputAmount: amountIn,
    outputAmount: outputWithImpact.toFixed(tokenOut.decimals > 8 ? 6 : 8),
    priceImpact: impact,
    minimumReceived: minReceived.toFixed(tokenOut.decimals > 8 ? 6 : 8),
    fee: (amount * priceIn * 0.003).toFixed(4),
    path: [tokenIn.address, tokenOut.address],
    executionPrice: (priceIn / priceOut).toFixed(6),
  };
}

export function getExchangeRate(tokenIn: Token, tokenOut: Token): string {
  const mockPrices: Record<string, number> = {
    TAO: 400,
    TFLOW: 0.08,
    USDC: 1,
    USDT: 1,
    WBTC: 62000,
  };
  const priceIn = mockPrices[tokenIn.symbol] || 1;
  const priceOut = mockPrices[tokenOut.symbol] || 1;
  const rate = priceIn / priceOut;
  return rate.toFixed(6);
}
