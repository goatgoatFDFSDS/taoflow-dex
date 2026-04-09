export const BITTENSOR_CHAIN_ID = 964;
export const BITTENSOR_RPC = 'https://api-bittensor-mainnet.n.dwellir.com/514a23e2-83e4-4212-8388-1979709224b6';
export const TAOFLOW_PASS_ADDRESS = '0x3abFa4d820878522Df211A884216242475183967';
export const EXPLORER = 'https://evm.taostats.io';

// Mock DEX factory/router (V2-style) — replace when deployed
export const FACTORY_ADDRESS = '0x0000000000000000000000000000000000000000';
export const ROUTER_ADDRESS = '0x0000000000000000000000000000000000000000';

export const NATIVE_TOKEN = {
  symbol: 'TAO',
  name: 'Tao',
  decimals: 18,
  logoURI: '',
};

export interface Token {
  symbol: string;
  name: string;
  decimals: number;
  address: string;
  logoURI: string;
}

export const DEFAULT_TOKENS: Token[] = [
  {
    symbol: 'TAO',
    name: 'Tao',
    decimals: 18,
    address: 'NATIVE',
    logoURI: '',
  },
  {
    symbol: 'TFLOW',
    name: 'TAOflow',
    decimals: 18,
    address: '0x743fD5E76714394C1DB6790E83b9B50cdeC03A91',
    logoURI: '',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    address: '0x0000000000000000000000000000000000000001',
    logoURI: '',
  },
  {
    symbol: 'USDT',
    name: 'Tether USD',
    decimals: 6,
    address: '0x0000000000000000000000000000000000000002',
    logoURI: '',
  },
  {
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    decimals: 8,
    address: '0x0000000000000000000000000000000000000003',
    logoURI: '',
  },
];

export const TAOFLOW_PASS_ABI = [
  {
    inputs: [{ internalType: 'address', name: 'owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }],
    name: 'tokenURI',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'address', name: 'owner', type: 'address' },
      { internalType: 'uint256', name: 'index', type: 'uint256' },
    ],
    name: 'tokenOfOwnerByIndex',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'totalSupply',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'name',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

export const ERC20_ABI = [
  {
    inputs: [{ internalType: 'address', name: 'account', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'decimals',
    outputs: [{ internalType: 'uint8', name: '', type: 'uint8' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'symbol',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'address', name: 'spender', type: 'address' },
      { internalType: 'uint256', name: 'amount', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'address', name: 'owner', type: 'address' },
      { internalType: 'address', name: 'spender', type: 'address' },
    ],
    name: 'allowance',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

export const PASS_BENEFITS = [
  {
    icon: '🌉',
    title: '0% Bridge Fee',
    description: 'Transfer assets cross-chain at zero cost with your TAOflow Pass',
  },
  {
    icon: '🤖',
    title: 'Trading Bot Access',
    description: 'Full access to the TAOflow automated trading and sniping tools',
  },
  {
    icon: '⚡',
    title: 'Rewards Boost',
    description: '2x multiplier on all liquidity mining rewards and staking yields',
  },
  {
    icon: '🔑',
    title: 'Ecosystem Access',
    description: 'Priority access to IDOs, new features, and governance voting power',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Real-time portfolio tracking, PnL analysis, and on-chain insights',
  },
  {
    icon: '💎',
    title: 'VIP Support',
    description: 'Dedicated support channel and priority response from the TAOflow team',
  },
];
