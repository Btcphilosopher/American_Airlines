/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight, Coins, RefreshCw, Wallet, ShieldCheck, Heart } from 'lucide-react';
import { TokenizedWallet } from '../types';

interface WalletCardProps {
  wallet: TokenizedWallet;
  btcPrice: number;
  onConnect: () => void;
  onOpenManage: () => void;
}

export default function WalletCard({ wallet, btcPrice, onConnect, onOpenManage }: WalletCardProps) {
  const calculatedUsd = wallet.btcBalance * btcPrice;
  const formattedUsd = calculatedUsd.toLocaleString(undefined, { 
    style: 'currency', 
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return (
    <motion.div 
      id="aandvantage-wallet-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.8 }}
      className="bg-[#0b1329]/75 border border-gray-800/80 backdrop-blur-md rounded-xl p-6 shadow-2xl relative overflow-hidden group hover:border-[#f2a900]/30 transition-colors"
    >
      {/* Background Accent Mesh */}
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-all duration-700" />
      
      {/* Card Header Link */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-800/50">
        <div className="flex items-center space-x-2">
          <Wallet className="w-4 h-4 text-gray-400 group-hover:text-[#f2a900] transition-colors" />
          <span className="text-[11px] font-mono tracking-widest text-gray-300 font-bold uppercase">
            AADVANTAGE® WEB3 WALLET
          </span>
        </div>
        <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors" />
      </div>

      {wallet.connected ? (
        <div className="space-y-5">
          {/* Main Mileage Balance */}
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                {wallet.aaMiles.toLocaleString()}
              </span>
              <span className="text-xs font-mono tracking-widest text-[#2563eb] font-bold">
                AA MILES
              </span>
            </div>
            <p className="text-[10px] font-mono text-gray-500 mt-1">
              STATUS: TOKENIZED BECH32 CONTRACT
            </p>
          </div>

          {/* Crypto Balance Line */}
          <div className="flex items-center justify-between bg-black/40 border border-gray-800/60 rounded-lg p-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-6 h-6 rounded-full bg-[#f2a900] flex items-center justify-center text-white scale-90 select-none">
                <span className="text-sm font-bold">₿</span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-sm font-bold text-white">
                  {wallet.btcBalance.toFixed(4)} BTC
                </span>
                <span className="text-[10px] font-mono text-gray-400">
                  {formattedUsd}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-1.5 bg-green-500/10 border border-green-500/25 px-2 py-0.5 rounded text-[9px] font-mono text-green-400">
              <ShieldCheck className="w-3 h-3" />
              <span>ACTIVE</span>
            </div>
          </div>

          {/* Manage Wallet Buttons */}
          <button
            onClick={onOpenManage}
            className="w-full flex items-center justify-between bg-[#111827] hover:bg-neutral-800 border border-gray-800 hover:border-gray-700 rounded-lg px-4 py-2.5 text-xs font-mono text-gray-300 hover:text-white uppercase transition-all cursor-pointer"
          >
            <span>MANAGE WALLET</span>
            <span>→</span>
          </button>
        </div>
      ) : (
        <div className="py-6 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full bg-gray-900/80 border border-gray-800 flex items-center justify-center mb-3">
            <Wallet className="w-5 h-5 text-gray-500 animate-pulse" />
          </div>
          <h3 className="text-sm font-medium text-white mb-1">Wallet Locked</h3>
          <p className="text-gray-400 text-xs px-4 mb-4 font-mono leading-relaxed">
            Connect an external wallet or generate a temporary address to initialize your token balances.
          </p>
          <button
            onClick={onConnect}
            className="w-full bg-[#f2a900] hover:bg-amber-500 text-neutral-950 font-semibold py-2 rounded-lg text-xs tracking-wider uppercase transition-all cursor-pointer"
          >
            INITIALIZE WALLET
          </button>
        </div>
      )}
    </motion.div>
  );
}
