'use client';

import { useState, useCallback, useEffect } from 'react';
import { Token } from '@/lib/constants';
import { getMockQuote, SwapQuote } from '@/lib/dex';
import { DEFAULT_TOKENS } from '@/lib/constants';

export function useSwap() {
  const [tokenIn, setTokenIn] = useState<Token>(DEFAULT_TOKENS[0]);
  const [tokenOut, setTokenOut] = useState<Token>(DEFAULT_TOKENS[1]);
  const [amountIn, setAmountIn] = useState('');
  const [amountOut, setAmountOut] = useState('');
  const [slippage, setSlippage] = useState(0.5);
  const [quote, setQuote] = useState<SwapQuote | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchQuote = useCallback(async (amount: string) => {
    if (!amount || parseFloat(amount) <= 0) {
      setQuote(null);
      setAmountOut('');
      return;
    }

    setIsLoading(true);
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 300));
    const q = getMockQuote(tokenIn, tokenOut, amount, slippage);
    setIsLoading(false);

    if (q) {
      setQuote(q);
      setAmountOut(q.outputAmount);
    }
  }, [tokenIn, tokenOut, slippage]);

  useEffect(() => {
    const timer = setTimeout(() => fetchQuote(amountIn), 300);
    return () => clearTimeout(timer);
  }, [amountIn, tokenIn, tokenOut, slippage, fetchQuote]);

  const flipTokens = useCallback(() => {
    setTokenIn(tokenOut);
    setTokenOut(tokenIn);
    setAmountIn(amountOut);
    setAmountOut(amountIn);
  }, [tokenIn, tokenOut, amountIn, amountOut]);

  const handleAmountInChange = useCallback((value: string) => {
    // Allow only valid number input
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmountIn(value);
    }
  }, []);

  return {
    tokenIn,
    tokenOut,
    amountIn,
    amountOut,
    slippage,
    quote,
    isLoading,
    setTokenIn,
    setTokenOut,
    setSlippage,
    flipTokens,
    handleAmountInChange,
  };
}
