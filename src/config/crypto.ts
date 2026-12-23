/**
 * 2XceL Digital Media - Cryptocurrency Settlement Gateway Configuration
 * Official business cryptocurrency wallet addresses and network protocols.
 * Streamlined strictly for USDC, USDT, and Ethereum (ETH).
 */

export interface CryptoWalletConfig {
  symbol: 'USDC' | 'USDT' | 'ETH';
  name: string;
  network: string;
  networkBadge: string;
  address: string;
  explorerUrl: string;
  instructions: string;
  decimals: number;
}

// Default wallet addresses loaded from environment variables or production config
export const CRYPTO_WALLETS: Record<'USDC' | 'USDT' | 'ETH', CryptoWalletConfig> = {
  USDC: {
    symbol: 'USDC',
    name: 'USD Coin',
    network: 'Ethereum (ERC-20) / Base',
    networkBadge: 'ERC-20 / Base',
    address: (typeof process !== 'undefined' && process.env?.VITE_CRYPTO_WALLET_USDC) || (typeof import.meta !== 'undefined' && import.meta.env?.VITE_CRYPTO_WALLET_USDC) || '0xB67E9D7182cDBAab513FF7345Ba45E5fE252aA9A',
    explorerUrl: 'https://etherscan.io/token/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48?a=',
    instructions: 'Send USD Coin (USDC) via Ethereum (ERC-20) or Base network.',
    decimals: 6,
  },
  USDT: {
    symbol: 'USDT',
    name: 'Tether USD',
    network: 'Ethereum (ERC-20)',
    networkBadge: 'ERC-20',
    address: (typeof process !== 'undefined' && process.env?.VITE_CRYPTO_WALLET_USDT) || (typeof import.meta !== 'undefined' && import.meta.env?.VITE_CRYPTO_WALLET_USDT) || '0xB67E9D7182cDBAab513FF7345Ba45E5fE252aA9A',
    explorerUrl: 'https://etherscan.io/token/0xdac17f958d2ee523a2206206994597c13d831ec7?a=',
    instructions: 'Send Tether USD (USDT) via Ethereum (ERC-20).',
    decimals: 6,
  },
  ETH: {
    symbol: 'ETH',
    name: 'Ethereum Native',
    network: 'Ethereum Mainnet / Base',
    networkBadge: 'Mainnet / Base',
    address: (typeof process !== 'undefined' && process.env?.VITE_CRYPTO_WALLET_ETH) || (typeof import.meta !== 'undefined' && import.meta.env?.VITE_CRYPTO_WALLET_ETH) || '0xB67E9D7182cDBAab513FF7345Ba45E5fE252aA9A',
    explorerUrl: 'https://etherscan.io/address/',
    instructions: 'Send native ETH via Ethereum Mainnet or Base network.',
    decimals: 18,
  },
};

export const SUPPORTED_CRYPTO_SYMBOLS: Array<'USDC' | 'USDT' | 'ETH'> = ['USDC', 'USDT', 'ETH'];

// Coinbase Commerce hosted checkout URL or link fallback
export const COINBASE_COMMERCE_CHECKOUT_URL = 
  (typeof process !== 'undefined' && process.env?.VITE_COINBASE_COMMERCE_URL) || 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_COINBASE_COMMERCE_URL) || 
  'https://commerce.coinbase.com/';
