'use client';

import { useChainId, useSwitchChain } from 'wagmi';
import { BITTENSOR_CHAIN_ID } from '@/lib/constants';
import Button from './Button';

interface NetworkGuardProps {
  children: React.ReactNode;
}

export default function NetworkGuard({ children }: NetworkGuardProps) {
  const chainId = useChainId();
  const { switchChain, isPending } = useSwitchChain();

  if (chainId && chainId !== BITTENSOR_CHAIN_ID) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4">
        <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white mb-2">Wrong Network</h2>
          <p className="text-slate-400 text-sm max-w-xs">
            TAOflow runs on Bittensor EVM (Chain 964). Please switch your network to continue.
          </p>
        </div>
        <Button
          onClick={() => switchChain({ chainId: BITTENSOR_CHAIN_ID })}
          loading={isPending}
          size="lg"
        >
          Switch to Bittensor EVM
        </Button>
      </div>
    );
  }

  return <>{children}</>;
}
