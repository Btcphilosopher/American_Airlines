/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RefreshCw, X, Check, Award, AlertCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WalletCard from './components/WalletCard';
import Features from './components/Features';
import FlightSearch from './components/FlightSearch';
import PaymentModal from './components/PaymentModal';
import ManageWalletModal from './components/ManageWalletModal';
import { TokenizedWallet, FlightOption, WalletTransaction } from './types';
import { INITIAL_NFTS } from './data';

// Import the generated background asset path
import sunsetBg from './assets/images/luxury_airport_sunset_1781005375033.png';

export default function App() {
  const [btcPrice, setBtcPrice] = useState(67051.42);
  const [selectedFlight, setSelectedFlight] = useState<FlightOption | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'BTC' | 'MILES'>('BTC');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [walletManageOpen, setWalletManageOpen] = useState(false);
  const [notification, setNotification] = useState<{ id: string; text: string; type: 'SUCCESS' | 'INFO' } | null>(null);

  // Initialize secure connected wallet state
  const [wallet, setWallet] = useState<TokenizedWallet>({
    connected: true,
    address: 'bc1p95x...74f2',
    aaMiles: 246000,
    btcBalance: 0.0324,
    nfts: INITIAL_NFTS,
    transactions: [
      {
        id: 'tx-1',
        type: 'MINT',
        amount: '+50,000',
        currency: 'MILES',
        status: 'SUCCESS',
        hash: '0xb231...71af',
        timestamp: '10:42 AM'
      },
      {
        id: 'tx-2',
        type: 'DEPOSIT',
        amount: '+0.0324',
        currency: 'BTC',
        status: 'SUCCESS',
        hash: '0x81fa...928e',
        timestamp: '09:12 AM'
      }
    ]
  });

  // Fetch Live CoinDesk market bitcoin price index on component mount
  useEffect(() => {
    async function fetchBtcPrice() {
      try {
        const response = await fetch('https://api.coindesk.com/v1/bpi/currentprice.json');
        if (response.ok) {
          const data = await response.json();
          const currentBtcInUsd = data?.bpi?.USD?.rate_float;
          if (currentBtcInUsd && currentBtcInUsd > 1000) {
            setBtcPrice(currentBtcInUsd);
            showToast(`Market Indices Synced: Live BTC at $${currentBtcInUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}`, 'INFO');
          }
        }
      } catch (err) {
        console.warn('Realtime BTC Price Index unavailable, utilizing premium offline block oracle.');
      }
    }
    fetchBtcPrice();
    // Refresh price every 60 seconds
    const interval = setInterval(fetchBtcPrice, 60000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (text: string, type: 'SUCCESS' | 'INFO' = 'SUCCESS') => {
    const id = Math.random().toString();
    setNotification({ id, text, type });
    setTimeout(() => {
      setNotification((curr) => (curr?.id === id ? null : curr));
    }, 5000);
  };

  const handleConnectWallet = () => {
    setWallet((prev) => ({
      ...prev,
      connected: true,
      address: 'bc1p95x...74f2'
    }));
    showToast('Secure Web3 Wallet Connected Successfully.', 'SUCCESS');
  };

  const handleDisconnectWallet = () => {
    setWallet((prev) => ({
      ...prev,
      connected: false,
      address: null
    }));
    showToast('Web3 Session Terminated.', 'INFO');
  };

  const handleOpenFlightCheckout = (flight: FlightOption, method: 'BTC' | 'MILES') => {
    if (!wallet.connected) {
      showToast('Please connect your AAdvantage Wallet before choosing flights.', 'INFO');
      return;
    }
    setSelectedFlight(flight);
    setPaymentMethod(method);
    setCheckoutOpen(true);
  };

  // Complete and settle simulated blockchain payment
  const handleCompletePayment = (amountUsed: number, currencyUsed: 'BTC' | 'MILES') => {
    const isBtc = currencyUsed === 'BTC';
    
    // Create transaction log item mapping
    const newTx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      type: 'BOOKING',
      amount: `-${amountUsed.toLocaleString(undefined, isBtc ? { minimumFractionDigits: 5, maximumFractionDigits: 5 } : { maximumFractionDigits: 0 })}`,
      currency: currencyUsed,
      status: 'SUCCESS',
      hash: `0x${Math.random().toString(16).substring(2, 10)}...${isBtc ? '99ff' : 'ee11'}`,
      timestamp: new Date().toLocaleTimeString()
    };

    // Deduct balances safely
    setWallet((prev) => ({
      ...prev,
      btcBalance: isBtc ? prev.btcBalance - amountUsed : prev.btcBalance,
      aaMiles: !isBtc ? prev.aaMiles - amountUsed : prev.aaMiles,
      transactions: [newTx, ...prev.transactions]
    }));

    setCheckoutOpen(false);
    setSelectedFlight(null);
    showToast(`Flight Reserved successfully! ${currencyUsed === 'BTC' ? 'Settled over Lightning.' : 'Deducted from token miles.'}`, 'SUCCESS');
  };

  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white flex flex-col font-sans">
      
      {/* Background Graphic with elegant parallax & glass layer */}
      <div className="fixed inset-0 z-0">
        <img 
          src={sunsetBg} 
          alt="Luxury airport runway view at golden hour" 
          className="absolute inset-0 w-full h-full object-cover scale-102 filter brightness-[0.45] select-none pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030611] via-transparent to-[#030611]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030611]/25 via-transparent to-[#030611]" />
        
        {/* Futuristic Grid Accent for a Web3 tech-luxury theme */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:40px_40px] mix-blend-overlay" />
      </div>

      {/* Main Container Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        
        {/* Navigation Bar */}
        <Navbar 
          wallet={wallet} 
          onConnect={handleConnectWallet}
          onDisconnect={handleDisconnectWallet}
          btcPrice={btcPrice}
        />

        {/* Global Notifications system */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-20 right-6 z-50 max-w-sm w-full"
            >
              <div className={`p-4 rounded-xl border backdrop-blur-md shadow-2xl flex items-start space-x-3 text-left ${
                notification.type === 'SUCCESS' 
                  ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-100' 
                  : 'bg-blue-950/80 border-blue-550/40 text-blue-100'
              }`}>
                {notification.type === 'SUCCESS' ? (
                  <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                ) : (
                  <Award className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                )}
                <div className="flex-1 text-xs font-mono">
                  <p className="font-bold uppercase tracking-wider mb-0.5">Notification</p>
                  <p className="leading-relaxed text-gray-300">{notification.text}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page Body Grid contents */}
        <main className="flex-1 w-full flex flex-col justify-between">
          
          {/* Hero Section Container */}
          <Hero 
            onExploreWeb3={scrollToBooking}
            onBookWithMiles={scrollToBooking}
          />

          {/* Dynamic Floating Row & Central grids */}
          <div className="max-w-7xl mx-auto w-full px-4 lg:px-8 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Wallet Information floating element */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <WalletCard 
                  wallet={wallet} 
                  btcPrice={btcPrice}
                  onConnect={handleConnectWallet}
                  onOpenManage={() => setWalletManageOpen(true)}
                />
              </div>

              {/* Helpful educational disclaimer row */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-[#050b18]/65 border border-gray-800/80 backdrop-blur-md rounded-xl p-5 text-left flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-[#f2a900]/10 flex items-center justify-center text-[#f2a900]">
                    <span className="font-display font-black text-lg">₿</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-black text-amber-400 uppercase tracking-widest">
                      AA MAXIMUMS: SOVEREIGN REWARDS
                    </h4>
                    <p className="text-xs text-gray-300 font-mono leading-relaxed mt-1">
                      AAdvantage® Web3 is the first fully tokenized national flight alliance registry. Connect dry balances to settle flight tickets instantly using zero-cost Lightning routes.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Center Features Matrix banner */}
          <Features />

          {/* Interactive flight schedule listing engine */}
          <div className="pb-16">
            <FlightSearch 
              btcPrice={btcPrice}
              onSelectFlight={handleOpenFlightCheckout}
            />
          </div>

        </main>

        {/* Modular Overlays */}
        <PaymentModal 
          isOpen={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          flight={selectedFlight}
          paymentMethod={paymentMethod}
          btcPrice={btcPrice}
          walletBalanceBtc={wallet.btcBalance}
          walletBalanceMiles={wallet.aaMiles}
          onPaymentSuccess={handleCompletePayment}
        />

        <ManageWalletModal 
          isOpen={walletManageOpen}
          onClose={() => setWalletManageOpen(false)}
          wallet={wallet}
          btcPrice={btcPrice}
          onModifyWallet={(updatedWallet) => setWallet(updatedWallet)}
        />

        {/* Global Footer element */}
        <footer className="bg-black/80 border-t border-gray-900/80 py-8 px-4 lg:px-8 mt-auto text-left relative z-10 transition-colors">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs font-mono text-gray-500 gap-6">
            
            {/* Left Brand */}
            <div>
              <p className="font-bold text-gray-400">AAdvantage® reimagined for Web3.</p>
              <p className="text-gray-600 mt-1">You own it. You control it. © 2026 American Airlines, Inc.</p>
            </div>

            {/* Middle Logo */}
            <div className="flex items-center space-x-2.5 bg-gray-950/60 border border-gray-850 px-4 py-2 rounded-lg">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">POWERED BY</span>
              <div className="flex items-center space-x-1.5 border-l border-gray-800 pl-2.5">
                <span className="text-[#f2a900] text-sm font-black">₿</span>
                <span className="text-white font-display font-extrabold tracking-tight">bitcoin</span>
              </div>
            </div>

            {/* Right Learn more action */}
            <a 
              href="#book" 
              className="text-[#f2a900] font-bold hover:underline py-1 flex items-center space-x-1.5 transition-all"
            >
              <span>LEARN MORE</span>
              <span>→</span>
            </a>

          </div>
        </footer>

      </div>
    </div>
  );
}
