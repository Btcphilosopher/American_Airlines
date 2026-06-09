/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Wallet, Menu, ChevronDown, Check, Coins, Sun, CloudLightning } from 'lucide-react';
import { TokenizedWallet } from '../types';

interface NavbarProps {
  wallet: TokenizedWallet;
  onConnect: () => void;
  onDisconnect: () => void;
  btcPrice: number;
}

export default function Navbar({ wallet, onConnect, onDisconnect, btcPrice }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#030712]/80 backdrop-blur-md border-b border-gray-800/60 px-4 lg:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* American Airlines Logo / Identity */}
        <div className="flex items-center space-x-3">
          {/* Custom SVG AA Wing Symbol */}
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-8 h-8 transform -rotate-12 transition-transform duration-500 hover:rotate-12">
              <path d="M10,50 L45,35 L90,50 L45,65 Z" fill="#ffffff" />
              <path d="M45,35 L90,50 L45,47 Z" fill="#dc2626" />
              <path d="M45,53 L90,50 L45,65 Z" fill="#2563eb" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-wider text-white">
              American Airlines
            </span>
            <div className="flex items-center space-x-1 lg:hidden">
              <span className="text-[9px] font-mono tracking-widest text-[#f2a900] font-bold">WEB3.0</span>
            </div>
          </div>
        </div>

        {/* Global Navigation - Desktops */}
        <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono font-medium tracking-widest text-gray-400">
          <a href="#book" className="text-white hover:text-[#f2a900] transition-colors relative py-1 group">
            BOOK
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#f2a900] transition-all group-hover:w-full" />
          </a>
          <a href="#experiences" className="hover:text-white transition-colors relative py-1 group">
            EXPERIENCES
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#f2a900] transition-all group-hover:w-full" />
          </a>
          <a href="#aadvantage-web3" className="text-[#f2a900] font-bold flex items-center space-x-1 hover:text-orange-400 transition-colors py-1">
            <span>AADVANTAGE WEB3</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#f2a900] animate-pulse" />
          </a>
          <a href="#loyalty-nft" className="hover:text-white transition-colors relative py-1 group">
            LOYALTY NFT
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#f2a900] transition-all group-hover:w-full" />
          </a>
          <a href="#boutique" className="hover:text-white transition-colors relative py-1 group">
            BOUTIQUE ACCESS
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#f2a900] transition-all group-hover:w-full" />
          </a>
        </nav>

        {/* Action Widgets */}
        <div className="flex items-center space-x-4">
          {/* BTC live ticker in navbar */}
          <div className="hidden md:flex items-center space-x-2 bg-gray-900/60 border border-gray-800 px-3 py-1.5 rounded-lg text-xs">
            <Coins className="w-3.5 h-3.5 text-[#f2a900]" />
            <span className="font-mono text-gray-400">BTC:</span>
            <span className="font-mono text-white font-bold">
              ${btcPrice > 0 ? btcPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '67,051.42'}
            </span>
          </div>

          {/* Connect Wallet Button */}
          {wallet.connected && wallet.address ? (
            <div className="relative group">
              <button 
                onClick={onDisconnect}
                className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/25 border border-emerald-500/40 hover:border-red-500/50 hover:from-red-500/10 hover:to-red-500/20 px-4 py-2 rounded-lg text-xs font-mono font-medium tracking-wide text-emerald-300 transition-all cursor-pointer shadow-sm shadow-emerald-500/10 group-hover:hidden"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="truncate max-w-[90px]">{wallet.address}</span>
              </button>
              
              {/* Secondary Disconnect Hover Trigger */}
              <button 
                onClick={onDisconnect}
                className="hidden group-hover:flex items-center space-x-2 bg-red-950/40 border border-red-500/50 px-4 py-2 rounded-lg text-xs font-mono font-medium tracking-wide text-red-200 transition-all cursor-pointer"
              >
                <CloudLightning className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                <span>DISCONNECT</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onConnect}
              className="flex items-center space-x-2 bg-gradient-to-r from-[#1e293b] to-[#0f172a] border border-gray-700 hover:border-[#f2a900] hover:shadow-[0_0_15px_rgba(242,169,0,0.15)] px-4 py-2 rounded-lg text-xs font-mono font-medium tracking-wide text-white transition-all cursor-pointer group"
            >
              <Wallet className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#f2a900] transition-colors" />
              <span>CONNECT WALLET</span>
              <span className="text-gray-500 group-hover:translate-x-0.5 transition-transform">→</span>
            </button>
          )}

          {/* Hamburger Menu - Mobile */}
          <button className="p-1.5 rounded-lg border border-gray-800 text-gray-400 hover:text-white lg:hidden">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
