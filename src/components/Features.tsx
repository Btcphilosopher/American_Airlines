/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Plane, ShieldCheck, Award, Globe, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface FeatureItem {
  id: string;
  icon: any;
  title: string;
  subtitle: string;
  desc: string;
  contracts: string;
}

export default function Features() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const featuresList: FeatureItem[] = [
    {
      id: 'lounge',
      icon: Plane,
      title: 'PRIVATE LOUNGE ACCESS NFT',
      subtitle: 'Unlock exclusive airport lounges.',
      desc: 'Tokenized Admirals Club access tags minted securely on decentralized contract structures. Trade, rent, or lease access to premium international flight lounge suites directly in secondary Web3 markets.',
      contracts: 'ERC-721 Flagship Club v3'
    },
    {
      id: 'elite',
      icon: ShieldCheck,
      title: 'ELITE STATUS ON CHAIN',
      subtitle: 'Verifiable, transferrable air loyalty.',
      desc: 'No more closed-door corporate tiers. Your Concierge Key & Elite mileage multipliers are stored as on-chain vectors, meaning they accrue value and belong entirely to you.',
      contracts: 'ERC-1155 Status Registry'
    },
    {
      id: 'rewards',
      icon: Award,
      title: 'TOKENIZED LOYALTY',
      subtitle: 'Own your rewards. Trade or gift.',
      desc: 'Instantly swap AAdvantage® miles directly for Bitcoin (BTC) or other layer-2 liquidity vectors using specialized zero-slippage automated market makers paired directly inside the American Airlines ecosystem.',
      contracts: 'ERC-20 AAdvantage Token v2'
    },
    {
      id: 'global',
      icon: Globe,
      title: 'GLOBAL TRAVEL REIMAGINED',
      subtitle: 'Web3. Freedom. Unlimited destinations.',
      desc: 'Decentralized air travel booking without central single-point payment failures. Zero foreign exchange markup, zero card-declined notifications, and instant flight boarding confirmations.',
      contracts: 'Bitcoin Lightning POS Protocol'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-[#090f20]/60 border border-gray-800/80 backdrop-blur-md rounded-xl p-6 lg:p-8">
        {featuresList.map((feature) => {
          const IconComponent = feature.icon;
          const isExpanded = activeFeature === feature.id;

          return (
            <div 
              key={feature.id}
              onClick={() => setActiveFeature(isExpanded ? null : feature.id)}
              className="flex flex-col text-left group cursor-pointer transition-all duration-300 hover:bg-slate-900/40 p-4 rounded-xl border border-transparent hover:border-gray-800"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 group-hover:text-[#f2a900] group-hover:border-[#f2a900]/35 transition-all">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-xs tracking-wider text-white truncate">
                    {feature.title}
                  </h3>
                  <p className="text-[10px] font-mono text-gray-400 uppercase truncate">
                    {feature.subtitle}
                  </p>
                </div>
              </div>

              {/* Dynamic Expandable Details Area to keep layout compact but rich */}
              <p className="text-[11px] font-mono text-gray-400 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
                {feature.desc}
              </p>

              <div className="mt-3 flex items-center justify-between text-[9px] font-mono text-gray-500 pt-2 border-t border-gray-850/40 group-hover:text-amber-400 transition-colors">
                <span>SC: {feature.contracts}</span>
                <span className="text-[9px] opacity-0 group-hover:opacity-100 transition-opacity">Learn More →</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
