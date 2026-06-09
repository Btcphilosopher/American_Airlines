/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, DollarSign, ExternalLink, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreWeb3: () => void;
  onBookWithMiles: () => void;
}

export default function Hero({ onExploreWeb3, onBookWithMiles }: HeroProps) {
  return (
    <div className="relative pt-12 pb-6 lg:pt-20 lg:pb-12 max-w-7xl mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Aspect: Display Typography & Pitch */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/10 self-start px-3 py-1 rounded-full mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#f2a900]" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#f2a900]">
              DECIPHERING THE TRAVEL PARADIGM
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, letterSpacing: '0.01em' }}
            animate={{ opacity: 1, letterSpacing: '0.04em' }}
            transition={{ duration: 1 }}
            className="font-display text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-wider uppercase mb-6 selection:bg-[#f2a900]"
          >
            FLY <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400">
              BEYOND
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gray-300 text-lg md:text-xl font-light tracking-wide max-w-md leading-relaxed mb-10"
          >
            The future of travel. <br />
            <span className="font-semibold text-white">The legacy of American.</span> Reimagined directly on-chain.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 max-w-md sm:max-w-none"
          >
            <button
              onClick={onBookWithMiles}
              className="group flex items-center justify-center space-x-2 bg-white hover:bg-neutral-100 text-neutral-950 font-semibold px-6 py-3.5 rounded-lg text-sm tracking-wider uppercase transition-all cursor-pointer shadow-lg active:scale-98"
            >
              <span>BOOK WITH MILES</span>
              <ArrowRight className="w-4 h-4 text-neutral-950 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreWeb3}
              className="group flex items-center justify-center space-x-2 bg-neutral-900/40 hover:bg-neutral-900/75 border border-gray-700 hover:border-[#f2a900] text-gray-200 hover:text-white px-6 py-3.5 rounded-lg text-sm tracking-wider uppercase transition-all cursor-pointer"
            >
              <span>EXPLORE WEB3</span>
              <span className="text-gray-400 group-hover:text-[#f2a900] group-hover:translate-x-0.5 transition-all text-xs">→</span>
            </button>
          </motion.div>
        </div>

        {/* Right Aspect: Interactive Promo Card & Scroll indicator */}
        <div className="lg:col-span-5 flex flex-col items-end justify-between h-auto lg:h-[350px] relative">
          
          {/* Floating Pay with Bitcoin badge (glowing, glassmorphic card) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-full max-w-sm bg-slate-900/70 border border-gray-800/80 backdrop-blur-md rounded-xl p-5 shadow-2xl relative overflow-hidden group hover:border-[#f2a900]/40 transition-colors"
          >
            {/* Corner Accent Light */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#f2a900]/10 rounded-full blur-2xl group-hover:bg-[#f2a900]/20 transition-all duration-700" />
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                Pay with
              </span>
              <div className="flex items-center space-x-1 bg-[#f2a900]/10 px-2.5 py-0.5 rounded-full border border-[#f2a900]/25">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f2a900] animate-pulse" />
                <span className="text-[9px] font-mono text-[#f2a900] font-bold">LIGHTNING NETWORK</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 mb-2">
              <div className="w-9 h-9 rounded-full bg-[#f2a900] flex items-center justify-center text-white font-bold shadow-md shadow-[#f2a900]/20">
                <span className="text-xl font-display">₿</span>
              </div>
              <span className="font-display text-2xl font-black text-white tracking-wide">
                BITCOIN
              </span>
            </div>

            <p className="text-gray-400 text-xs font-mono mb-4 leading-relaxed">
              Fast. Secure. Borderless. Experience the efficiency of decentralized global ticket settlement.
            </p>

            <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-3 border-t border-gray-805/50">
              <span>EST. TIME: ~3 SECONDS</span>
              <span className="text-[#f2a900] group-hover:underline flex items-center space-x-1">
                <span>View Fees</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </span>
            </div>
          </motion.div>

          {/* Scroll to Discover Indicator (only visible on large screens) */}
          <div className="hidden lg:flex flex-col items-center space-y-4 pt-16 self-end mr-4 select-none">
            <span className="text-[9px] font-mono tracking-[0.25em] text-gray-500 uppercase transform rotate-90 origin-bottom-right translate-x-3 translate-y-[50px] whitespace-nowrap">
              SCROLL TO DISCOVER
            </span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-gray-700 to-transparent relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-[#f2a900] animate-bounce" style={{ animationDuration: '2.5s' }} />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
