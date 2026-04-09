'use client';

import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useSwap } from '@/hooks/useSwap';
import { useNativeBalance, useTokenBalance } from '@/hooks/useTokenBalance';
import TokenSelector from './TokenSelector';
import SlippageSettings from './SlippageSettings';
import PriceImpact from './PriceImpact';
import Button from '@/components/ui/Button';
import { formatNumber, cn } from '@/lib/utils';

export default function SwapCard() {
  const { address, isConnected } = useAccount();
  const {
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
  } = useSwap();

  const { balance: nativeBalance } = useNativeBalance();
  const { balance: tokenInBalance } = useTokenBalance(
    tokenIn.address === 'NATIVE' ? undefined : tokenIn.address,
    tokenIn.decimals
  );

  const balanceIn = tokenIn.address === 'NATIVE' ? nativeBalance : tokenInBalance;
  const hasAmount = parseFloat(amountIn) > 0;
  const hasBalance = parseFloat(balanceIn) >= parseFloat(amountIn || '0');

  const getSwapButtonState = () => {
    if (!isConnected) return { label: 'Connect Wallet', disabled: false, action: 'connect' };
    if (!hasAmount) return { label: 'Enter an amount', disabled: true, action: null };
    if (!hasBalance) return { label: 'Insufficient balance', disabled: true, action: null };
    if (isLoading) return { label: 'Fetching quote...', disabled: true, action: null };
    return { label: `Swap ${tokenIn.symbol} → ${tokenOut.symbol}`, disabled: false, action: 'swap' };
  };

  const buttonState = getSwapButtonState();

  const handleMaxClick = () => {
    if (parseFloat(balanceIn) > 0) {
      handleAmountInChange(parseFloat(balanceIn).toFixed(6));
    }
  };

  return (
    <div className="w-full max-w-[460px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-white">Swap</h1>
          <p className="text-xs text-slate-400 mt-0.5">Trade tokens on Bittensor EVM</p>
        </div>
        <SlippageSettings slippage={slippage} onSlippageChange={setSlippage} />
      </div>

      {/* Swap card body */}
      <div className="bg-bg-card rounded-2xl border border-white/5 p-1 shadow-card">
        {/* Token In */}
        <div className="bg-bg-secondary rounded-xl p-4 relative">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">You pay</span>
            {isConnected && (
              <button
                onClick={handleMaxClick}
                className="text-xs text-slate-400 hover:text-accent-blue transition-colors"
              >
                Balance: {formatNumber(balanceIn, 4)} {tokenIn.symbol}
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              placeholder="0"
              value={amountIn}
              onChange={(e) => handleAmountInChange(e.target.value)}
              className="flex-1 min-w-0 text-3xl font-light text-white bg-transparent border-none outline-none placeholder:text-slate-600"
            />
            <TokenSelector
              selected={tokenIn}
              onSelect={setTokenIn}
              excludeToken={tokenOut}
            />
          </div>
          {amountIn && parseFloat(amountIn) > 0 && (
            <div className="mt-1.5 text-xs text-slate-500">
              ≈ ${formatNumber(parseFloat(amountIn) * (tokenIn.symbol === 'TAO' ? 400 : 1), 2)}
            </div>
          )}
        </div>

        {/* Flip button */}
        <div className="flex items-center justify-center -my-1 relative z-10">
          <button
            onClick={flipTokens}
            className="w-9 h-9 rounded-xl bg-bg-card border border-white/8 hover:border-white/20 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200 hover:rotate-180 hover:scale-110"
            style={{ transitionProperty: 'transform, color, border-color' }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>
        </div>

        {/* Token Out */}
        <div className="bg-bg-secondary rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">You receive</span>
            {isLoading && (
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <div className="w-2.5 h-2.5 border border-slate-500 border-t-accent-blue rounded-full animate-spin" />
                Fetching...
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              {isLoading ? (
                <div className="h-9 w-32 animate-pulse rounded-lg bg-white/5" />
              ) : (
                <div className="text-3xl font-light text-white">
                  {amountOut ? formatNumber(amountOut, 6) : <span className="text-slate-600">0</span>}
                </div>
              )}
            </div>
            <TokenSelector
              selected={tokenOut}
              onSelect={setTokenOut}
              excludeToken={tokenIn}
            />
          </div>
          {amountOut && parseFloat(amountOut) > 0 && (
            <div className="mt-1.5 text-xs text-slate-500">
              ≈ ${formatNumber(parseFloat(amountOut) * (tokenOut.symbol === 'TAO' ? 400 : 1), 2)}
            </div>
          )}
        </div>
      </div>

      {/* Price info */}
      {quote && hasAmount && !isLoading && (
        <div className="mt-3">
          <PriceImpact quote={quote} tokenIn={tokenIn} tokenOut={tokenOut} slippage={slippage} />
        </div>
      )}

      {/* CTA */}
      <div className="mt-3">
        {!isConnected ? (
          <ConnectButton.Custom>
            {({ openConnectModal }) => (
              <Button fullWidth size="xl" onClick={openConnectModal}>
                Connect Wallet
              </Button>
            )}
          </ConnectButton.Custom>
        ) : (
          <Button
            fullWidth
            size="xl"
            disabled={buttonState.disabled}
            onClick={() => {
              if (buttonState.action === 'swap') {
                // Contract interaction would go here
                alert('Swap contracts not deployed yet — coming soon!');
              }
            }}
          >
            {buttonState.label}
          </Button>
        )}
      </div>
    </div>
  );
}
