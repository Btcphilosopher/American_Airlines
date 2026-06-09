/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, PlusCircle, Coins, ShieldCheck, Heart, Trash, HelpCircle } from 'lucide-react';
import { TokenizedWallet, WalletTransaction, TravelNFT } from '../types';

interface ManageWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: TokenizedWallet;
  btcPrice: number;
  onModifyWallet: (updatedWallet: TokenizedWallet) => void;
}

export default function ManageWalletModal({
  isOpen,
  onClose,
  wallet,
  btcPrice,
  onModifyWallet
}: ManageWalletModalProps) {
  const [faucetLoading, setFaucetLoading] = useState(false);
  const [milesLoading, setMilesLoading] = useState(false);

  if (!isOpen) return null;

  // Add mock dry Bitcoin (Faucet)
  const handleClaimFaucetBtc = () => {
    setFaucetLoading(true);
    setTimeout(() => {
      const addedBtc = 0.05;
      const newTx: WalletTransaction = {
        id: `tx-${Date.now()}`,
        type: 'DEPOSIT',
        amount: '+0.0500',
        currency: 'BTC',
        status: 'SUCCESS',
        hash: `0x${Math.random().toString(16).substring(2, 10)}...f8c9`,
        timestamp: new Date().toLocaleTimeString()
      };

      onModifyWallet({
        ...wallet,
        btcBalance: wallet.btcBalance + addedBtc,
        transactions: [newTx, ...wallet.transactions]
      });
      setFaucetLoading(false);
    }, 600);
  };

  // Add mock tokenized mileage
  const handleMintMiles = () => {
    setMilesLoading(true);
    setTimeout(() => {
      const addedMiles = 50000;
      const newTx: WalletTransaction = {
        id: `tx-${Date.now()}`,
        type: 'MINT',
        amount: '+50,000',
        currency: 'MILES',
        status: 'SUCCESS',
        hash: `0x${Math.random().toString(16).substring(2, 10)}...33d2`,
        timestamp: new Date().toLocaleTimeString()
      };

      onModifyWallet({
        ...wallet,
        aaMiles: wallet.aaMiles + addedMiles,
        transactions: [newTx, ...wallet.transactions]
      });
      setMilesLoading(false);
    }, 600);
  };

  // Trigger wallet reset demo helper
  const handleResetWallet = () => {
    onModifyWallet({
      connected: true,
      address: 'bc1p95x...74f2',
      aaMiles: 246000,
      btcBalance: 0.0324,
      nfts: wallet.nfts,
      transactions: [
        {
          id: 'tx-init',
          type: 'DEPOSIT',
          amount: '0.0324',
          currency: 'BTC',
          status: 'SUCCESS',
          hash: '0x81fa...928e',
          timestamp: '11:15 AM'
        }
      ]
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#030611]/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-2xl bg-[#0b1228] border border-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden text-left"
          >
            {/* Top Close trigger */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-blue-500 uppercase font-bold">
                  LEDGER NODE DESKTOP
                </span>
                <h3 className="font-display font-medium text-lg text-white mt-1">
                  AAdvantage® Wallet Manager
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-lg border border-gray-850 hover:bg-gray-800 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Wallet Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              
              <div className="bg-[#050915] border border-gray-850 rounded-xl p-4">
                <span className="text-[10px] font-mono text-gray-450 block uppercase">SECURE ADDRESS</span>
                <span className="text-white font-mono text-xs font-bold block mt-1 tracking-wider">{wallet.address}</span>
                <div className="flex justify-between items-baseline mt-4">
                  <span className="text-[10px] font-mono text-gray-500 uppercase">COALITION RATE:</span>
                  <span className="text-white font-mono text-xs font-bold">
                    {wallet.aaMiles.toLocaleString()} AM
                  </span>
                </div>
              </div>

              <div className="bg-[#050915] border border-gray-850 rounded-xl p-4">
                <span className="text-[10px] font-mono text-gray-450 block uppercase">LIQUID BTC VALUE</span>
                <span className="text-[#f2a900] font-mono text-sm font-bold block mt-1 tracking-wide">
                  {wallet.btcBalance.toFixed(5)} BTC
                </span>
                <div className="flex justify-between items-baseline mt-4">
                  <span className="text-[10px] font-mono text-gray-500 uppercase">INDEX VALUE USD:</span>
                  <span className="text-white font-mono text-xs font-bold">
                    ${(wallet.btcBalance * btcPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

            </div>

            {/* Faucets Sandbox Section */}
            <div className="bg-amber-950/20 border border-amber-900/30 rounded-xl p-4 mb-6">
              <h4 className="text-xs font-mono font-bold text-amber-400 uppercase mb-3">SANDBOX DEV FAUCET</h4>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleClaimFaucetBtc}
                  disabled={faucetLoading}
                  className="flex items-center space-x-2 bg-gradient-to-r from-[#f2a900] to-yellow-600 hover:brightness-110 text-neutral-950 font-mono text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  <Coins className="w-3.5 h-3.5" />
                  <span>{faucetLoading ? 'Processing on-chain...' : 'Claim Faucet 0.05 BTC'}</span>
                </button>

                <button
                  onClick={handleMintMiles}
                  disabled={milesLoading}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>{milesLoading ? 'Minting miles...' : 'Mint 50,000 AAM'}</span>
                </button>

                <button
                  onClick={handleResetWallet}
                  className="flex items-center space-x-2 bg-neutral-800 hover:bg-neutral-700 text-gray-300 font-mono text-xs px-3 py-2 rounded-lg transition-all cursor-pointer ml-auto"
                >
                  Reset Status
                </button>
              </div>
            </div>

            {/* Travel NFTs & Transactions tabs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* Left Column: Loyalty NFTs */}
              <div className="text-left">
                <h4 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider mb-3">Connected Travel NFTs</h4>
                {wallet.nfts && wallet.nfts.length > 0 ? (
                  <div className="space-y-3 max-h-[190px] overflow-y-auto pr-1">
                    {wallet.nfts.map((nft) => (
                      <div key={nft.id} className="flex items-center space-x-3 bg-black/30 border border-gray-850 p-2.5 rounded-lg">
                        <img 
                          src={nft.imageUrl} 
                          alt={nft.name} 
                          className="w-10 h-10 object-cover rounded-md"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="font-sans font-bold text-xs text-white block truncate">{nft.name}</span>
                          <span className="text-[9px] font-mono text-blue-400 block uppercase">{nft.rarity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 font-mono">No NFTs currently detected.</p>
                )}
              </div>

              {/* Right Column: Ledger transaction logs */}
              <div className="text-left border-t md:border-t-0 md:border-l border-gray-850 pt-4 md:pt-0 md:pl-6">
                <h4 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider mb-3">Ledger Transaction History</h4>
                {wallet.transactions && wallet.transactions.length > 0 ? (
                  <div className="space-y-2.5 max-h-[190px] overflow-y-auto pr-1">
                    {wallet.transactions.map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between text-[11px] font-mono bg-black/20 p-2 border border-gray-850/50 rounded-lg">
                        <div className="text-left">
                          <span className={`font-bold block uppercase ${
                            tx.type === 'BOOKING' ? 'text-amber-400' : 'text-emerald-400'
                          }`}>{tx.type}</span>
                          <span className="text-[9px] text-gray-500 block truncate max-w-[120px]">{tx.hash}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-white block">{tx.amount} {tx.currency}</span>
                          <span className="text-[9px] text-gray-500 block">{tx.timestamp}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 font-mono">No transaction events logged yet.</p>
                )}
              </div>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
