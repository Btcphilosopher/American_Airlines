/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TokenizedWallet {
  connected: boolean;
  address: string | null;
  aaMiles: number;
  btcBalance: number;
  nfts: TravelNFT[];
  transactions: WalletTransaction[];
}

export interface TravelNFT {
  id: string;
  name: string;
  description: string;
  type: 'LOUNGE_ACCESS' | 'ELITE_STATUS' | 'LOYALTY_PASS' | 'OFFER_UNLIMITED';
  rarity: 'Legendary' | 'Epic' | 'Rare';
  imageUrl: string;
  tokenId: string;
  mintedAt: string;
}

export interface WalletTransaction {
  id: string;
  type: 'MINT' | 'DEPOSIT' | 'BOOKING' | 'SWAP';
  amount: string;
  currency: 'BTC' | 'MILES' | 'USD';
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  hash: string;
  timestamp: string;
}

export interface Airport {
  code: string;
  city: string;
  name: string;
}

export interface FlightOption {
  id: string;
  carrier: string;
  flightNo: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  basePriceUsd: number;
  co2SavingsKg: number;
}

export interface BookingDetails {
  from: string;
  to: string;
  departDate: string;
  returnDate: string;
  passengers: number;
  activeTab: 'BOOK' | 'AWARD_TRAVEL' | 'PAY_WITH_BTC';
}
