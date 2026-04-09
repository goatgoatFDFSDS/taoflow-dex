'use client';

import { useAccount, useReadContract } from 'wagmi';
import { TAOFLOW_PASS_ADDRESS, TAOFLOW_PASS_ABI } from '@/lib/constants';

export function useMyPass() {
  const { address, isConnected } = useAccount();

  const { data: balance, isLoading: isLoadingBalance } = useReadContract({
    address: TAOFLOW_PASS_ADDRESS as `0x${string}`,
    abi: TAOFLOW_PASS_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: isConnected && !!address,
    },
  });

  const { data: totalSupply } = useReadContract({
    address: TAOFLOW_PASS_ADDRESS as `0x${string}`,
    abi: TAOFLOW_PASS_ABI,
    functionName: 'totalSupply',
    query: {
      enabled: true,
    },
  });

  const hasPass = balance !== undefined && (balance as bigint) > 0n;
  const passCount = balance !== undefined ? Number(balance as bigint) : 0;
  const supply = totalSupply !== undefined ? Number(totalSupply as bigint) : 0;

  // Fetch first token ID if user has pass
  const { data: firstTokenId } = useReadContract({
    address: TAOFLOW_PASS_ADDRESS as `0x${string}`,
    abi: TAOFLOW_PASS_ABI,
    functionName: 'tokenOfOwnerByIndex',
    args: address && hasPass ? [address, 0n] : undefined,
    query: {
      enabled: isConnected && !!address && hasPass,
    },
  });

  return {
    isConnected,
    hasPass,
    passCount,
    totalSupply: supply,
    firstTokenId: firstTokenId !== undefined ? Number(firstTokenId as bigint) : null,
    isLoading: isLoadingBalance,
  };
}
