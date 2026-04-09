import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { defineChain } from 'viem';

export const bittensorEVM = defineChain({
  id: 964,
  name: 'Bittensor EVM',
  nativeCurrency: {
    decimals: 18,
    name: 'Tao',
    symbol: 'TAO',
  },
  rpcUrls: {
    default: {
      http: ['https://api-bittensor-mainnet.n.dwellir.com/514a23e2-83e4-4212-8388-1979709224b6'],
    },
    public: {
      http: ['https://api-bittensor-mainnet.n.dwellir.com/514a23e2-83e4-4212-8388-1979709224b6'],
    },
  },
  blockExplorers: {
    default: {
      name: 'TAOStats EVM',
      url: 'https://evm.taostats.io',
    },
  },
});

export const wagmiConfig = getDefaultConfig({
  appName: 'TAOflow DEX',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID',
  chains: [bittensorEVM],
  ssr: true,
});
