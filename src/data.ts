/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Airport, FlightOption, TravelNFT } from './types';

export const POPULAR_AIRPORTS: Airport[] = [
  { code: 'JFK', city: 'New York', name: 'John F. Kennedy Intl' },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles Intl' },
  { code: 'DFW', city: 'Dallas-Fort Worth', name: 'Dallas/Fort Worth Intl' },
  { code: 'MIA', city: 'Miami', name: 'Miami Intl' },
  { code: 'ORD', city: 'Chicago', name: 'O\'Hare International' },
  { code: 'LHR', city: 'London', name: 'Heathrow Airport' },
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco Intl' },
  { code: 'NRT', city: 'Tokyo', name: 'Narita Intl Airport' }
];

export const INITIAL_NFTS: TravelNFT[] = [
  {
    id: 'nft-1',
    name: 'Admirals Club Executive',
    description: 'Lifetime VIP access to ultra-premium airport lounge terminals and custom skybars.',
    type: 'LOUNGE_ACCESS',
    rarity: 'Legendary',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=300&q=80',
    tokenId: '0x3a4b...fd89',
    mintedAt: '2026-02-15'
  },
  {
    id: 'nft-2',
    name: 'Concierge Key Obsidian',
    description: 'On-chain Elite status granting automatic first-class upgrades, fast track priority, and custom aircraft boarding.',
    type: 'ELITE_STATUS',
    rarity: 'Epic',
    imageUrl: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=300&q=80',
    tokenId: '0x81cf...398e',
    mintedAt: '2026-03-22'
  },
  {
    id: 'nft-3',
    name: 'Tokenized Sector Pass',
    description: 'Enables trading, gifting, and renting priority miles vectors with secure instant escrow settlement.',
    type: 'LOYALTY_PASS',
    rarity: 'Rare',
    imageUrl: 'https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?auto=format&fit=crop&w=300&q=80',
    tokenId: '0x74ed...127c',
    mintedAt: '2026-05-10'
  }
];

export function generateMockFlights(from: string, to: string): FlightOption[] {
  // Simple deterministic flight generator based on airport codes to ensure unique flight numbers
  const seed = (from.charCodeAt(0) || 1) + (to.charCodeAt(0) || 2);
  const carriers = ['American Airlines', 'AAdvantage Flagship'];
  const flightNos = [`AA-${100 + (seed % 800)}`, `AA-${200 + ((seed * 13) % 700)}`, `AA-${950 - (seed % 100)}` ];
  
  return [
    {
      id: `${from}-${to}-1`,
      carrier: carriers[0],
      flightNo: flightNos[0],
      from,
      to,
      departureTime: '08:15 AM',
      arrivalTime: '11:45 AM',
      duration: '3h 30m',
      stops: 0,
      basePriceUsd: 320 + (seed * 2.5) % 300,
      co2SavingsKg: 42
    },
    {
      id: `${from}-${to}-2`,
      carrier: carriers[0],
      flightNo: flightNos[1],
      from,
      to,
      departureTime: '01:30 PM',
      arrivalTime: '06:50 PM',
      duration: '5h 20m',
      stops: 1,
      basePriceUsd: 190 + (seed * 1.5) % 200,
      co2SavingsKg: 15
    },
    {
      id: `${from}-${to}-3`,
      carrier: carriers[1],
      flightNo: flightNos[2],
      from,
      to,
      departureTime: '07:45 PM',
      arrivalTime: '11:10 PM',
      duration: '3h 25m',
      stops: 0,
      basePriceUsd: 450 + (seed * 3.5) % 400,
      co2SavingsKg: 48
    }
  ];
}
