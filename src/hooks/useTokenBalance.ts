'use client';

import { useAccount, useBalance, useReadContract } from 'wagmi';
import { ERC20_ABI } from '@/lib/constants';
import { formatTokenAmount } from '@/lib/utils';

export function useNativeBalance() {
  const { address } = useAccount();
  const { data, isLoading, refetch } = useBalance({
    address,
  });

  return {
    balance: data?.formatted || '0',
    balanceRaw: data?.value || 0n,
    symbol: data?.symbol || 'TAO',
    isLoading,
    refetch,
  };
}

export function useTokenBalance(tokenAddress: string | undefined, decimals = 18) {
  const { address } = useAccount();

  const { data, isLoading, refetch } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!tokenAddress && tokenAddress !== 'NATIVE',
    },
  });

  const balanceRaw = (data as bigint) || 0n;
  const balance = formatTokenAmount(balanceRaw, decimals);

  return {
    balance,
    balanceRaw,
    isLoading,
    refetch,
  };
}
