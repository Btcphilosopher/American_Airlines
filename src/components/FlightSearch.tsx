/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeftRight, Calendar, Users, Plane, ArrowRight, Coins, Gift, AlertCircle, HelpCircle } from 'lucide-react';
import { Airport, FlightOption } from '../types';
import { POPULAR_AIRPORTS, generateMockFlights } from '../data';

interface FlightSearchProps {
  btcPrice: number;
  onSelectFlight: (flight: FlightOption, paymentMethod: 'BTC' | 'MILES') => void;
}

export default function FlightSearch({ btcPrice, onSelectFlight }: FlightSearchProps) {
  const [activeTab, setActiveTab] = useState<'BOOK' | 'AWARD_TRAVEL' | 'PAY_WITH_BTC'>('BOOK');
  const [fromAirport, setFromAirport] = useState('JFK');
  const [toAirport, setToAirport] = useState('LAX');
  const [departDate, setDepartDate] = useState('2026-06-25');
  const [returnDate, setReturnDate] = useState('2026-06-30');
  const [passengers, setPassengers] = useState(1);
  const [searched, setSearched] = useState(false);
  const [searchResults, setSearchResults] = useState<FlightOption[]>([]);
  const [loading, setLoading] = useState(false);

  // Swap airports helper
  const handleSwapAirports = () => {
    const temp = fromAirport;
    setFromAirport(toAirport);
    setToAirport(temp);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    
    // Simulate real database lookup
    setTimeout(() => {
      const results = generateMockFlights(fromAirport, toAirport);
      setSearchResults(results);
      setLoading(false);
    }, 800);
  };

  return (
    <div id="book" className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
      {/* Booking Widget Wrapper */}
      <div className="bg-[#0b1329]/75 border border-gray-800/80 backdrop-blur-md rounded-xl shadow-2xl overflow-hidden">
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-800 bg-black/20">
          <button
            onClick={() => { setActiveTab('BOOK'); setSearched(false); }}
            className={`flex-1 sm:flex-none uppercase text-xs font-mono font-medium tracking-widest px-6 py-4 border-b-2 transition-all cursor-pointer ${
              activeTab === 'BOOK' 
                ? 'border-[#f2a900] text-white bg-white/5' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            BOOK
          </button>
          <button
            onClick={() => { setActiveTab('AWARD_TRAVEL'); setSearched(false); }}
            className={`flex-1 sm:flex-none uppercase text-xs font-mono font-medium tracking-widest px-6 py-4 border-b-2 transition-all cursor-pointer ${
              activeTab === 'AWARD_TRAVEL' 
                ? 'border-[#2563eb] text-white bg-[#2563eb]/5' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            AWARD TRAVEL (MILES)
          </button>
          <button
            onClick={() => { setActiveTab('PAY_WITH_BTC'); setSearched(false); }}
            className={`flex-1 sm:flex-none uppercase text-xs font-mono font-medium tracking-widest px-6 py-4 border-b-2 transition-all cursor-pointer ${
              activeTab === 'PAY_WITH_BTC' 
                ? 'border-[#f2a900] text-white bg-[#f2a900]/5' 
                : 'border-transparent text-gray-400 hover:text-[#f2a900]'
            }`}
          >
            <span className="flex items-center justify-center space-x-1.5">
              <span>PAY WITH ₿ITCOIN</span>
              <span className="inline-block w-1.5 h-1.5 bg-[#f2a900] rounded-full animate-ping" />
            </span>
          </button>
        </div>

        {/* Search Parameter Inputs form */}
        <form onSubmit={handleSearch} className="p-6 lg:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-end">
            
            {/* FROM Select */}
            <div className="lg:col-span-3 text-left">
              <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-2">FROM</label>
              <div className="relative">
                <select 
                  value={fromAirport}
                  onChange={(e) => setFromAirport(e.target.value)}
                  className="w-full bg-[#050b18] border border-gray-805 text-white rounded-lg p-3 text-sm font-mono focus:outline-none focus:border-[#f2a900] appearance-none"
                >
                  {POPULAR_AIRPORTS.map(ap => (
                    <option key={ap.code} value={ap.code} disabled={ap.code === toAirport}>
                      {ap.city} ({ap.code}) - {ap.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-3.5 pointer-events-none text-gray-400 text-xs">▼</div>
              </div>
            </div>

            {/* SWAP BUTTON */}
            <div className="lg:col-span-1 flex justify-center pb-1">
              <button
                type="button"
                onClick={handleSwapAirports}
                className="p-2.5 rounded-lg border border-gray-800 bg-gray-900/60 text-gray-400 hover:text-white hover:border-gray-600 transition-colors cursor-pointer"
                title="Swap Locations"
              >
                <ArrowLeftRight className="w-4 h-4 transform rotate-90 lg:rotate-0" />
              </button>
            </div>

            {/* TO Select */}
            <div className="lg:col-span-3 text-left">
              <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-2">TO</label>
              <div className="relative">
                <select 
                  value={toAirport}
                  onChange={(e) => setToAirport(e.target.value)}
                  className="w-full bg-[#050b18] border border-gray-805 text-white rounded-lg p-3 text-sm font-mono focus:outline-none focus:border-[#f2a900] appearance-none"
                >
                  {POPULAR_AIRPORTS.map(ap => (
                    <option key={ap.code} value={ap.code} disabled={ap.code === fromAirport}>
                      {ap.city} ({ap.code}) - {ap.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-3.5 pointer-events-none text-gray-400 text-xs">▼</div>
              </div>
            </div>

            {/* DEPART DATE */}
            <div className="lg:col-span-2 text-left">
              <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-2 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-gray-500" />
                <span>DEPART</span>
              </label>
              <input 
                type="date"
                value={departDate}
                onChange={(e) => setDepartDate(e.target.value)}
                min="2026-06-09"
                className="w-full bg-[#050b18] border border-gray-805 text-white rounded-lg p-3 text-sm font-mono focus:outline-none focus:border-[#f2a900]"
              />
            </div>

            {/* RETURN DATE */}
            <div className="lg:col-span-2 text-left">
              <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-2 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-gray-500" />
                <span>RETURN</span>
              </label>
              <input 
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={departDate}
                className="w-full bg-[#050b18] border border-gray-805 text-white rounded-lg p-3 text-sm font-mono focus:outline-none focus:border-[#f2a900]"
              />
            </div>

            {/* PASSENGERS */}
            <div className="md:col-span-1 lg:col-span-1 text-left">
              <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-2 flex items-center space-x-1">
                <Users className="w-3.5 h-3.5 text-gray-500" />
                <span>PAX</span>
              </label>
              <select
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="w-full bg-[#050b18] border border-gray-850 text-white rounded-lg p-3 text-sm font-mono focus:outline-none focus:border-[#f2a900]"
              >
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            {/* SEARCH BUTTON */}
            <div className="md:col-span-2 lg:col-span-12 mt-4 lg:mt-0 flex justify-end">
              <button
                type="submit"
                className="w-full lg:w-auto bg-white hover:bg-neutral-100 text-slate-950 font-bold px-8 py-3.5 rounded-lg text-xs tracking-widest uppercase transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>SEARCH FLIGHTS</span>
                <span>→</span>
              </button>
            </div>

          </div>
        </form>

        {/* Dynamic Flight Search Outputs List */}
        <AnimatePresence>
          {searched && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-gray-800/80 bg-[#070b15] p-6 lg:p-8 text-left"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-mono font-bold tracking-widest text-white uppercase">
                    Available Tokenized Flights
                  </h3>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">
                    {fromAirport} to {toAirport} • {departDate}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-gray-500 bg-gray-900 border border-gray-800 px-3 py-1 rounded-full uppercase">
                    API Status: Decentralized Node Online
                  </span>
                </div>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-12 space-y-3">
                  <div className="w-8 h-8 rounded-full border-2 border-t-[#f2a900] border-gray-800 animate-spin" />
                  <p className="text-xs font-mono text-gray-400">Consulting on-chain flight schedules...</p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-4">
                  {searchResults.map((flight) => {
                    // Price calculations based on select tab
                    const btcAmount = flight.basePriceUsd / btcPrice;
                    const milesAmount = flight.basePriceUsd * 75; // mock rate: 75 miles per USD
                    const isMilesMode = activeTab === 'AWARD_TRAVEL';
                    const isBtcMode = activeTab === 'PAY_WITH_BTC';

                    return (
                      <div 
                        key={flight.id}
                        className="bg-[#0e1629]/90 border border-gray-800/80 rounded-xl p-5 hover:border-gray-700 transition-all grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                      >
                        {/* Carrier Info */}
                        <div className="md:col-span-3 flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-slate-900/80 border border-gray-800 flex items-center justify-center text-white">
                            <Plane className="w-5 h-5 text-[#f2a900] transform -rotate-45" />
                          </div>
                          <div>
                            <span className="font-mono text-xs font-bold text-white block">{flight.carrier}</span>
                            <span className="font-mono text-[10px] text-gray-500 block">{flight.flightNo}</span>
                          </div>
                        </div>

                        {/* Times Segment */}
                        <div className="md:col-span-4 grid grid-cols-3 gap-2 text-center md:text-left items-center">
                          <div className="text-right">
                            <span className="font-display font-bold text-sm text-white block">{flight.departureTime}</span>
                            <span className="text-[9px] font-mono text-gray-400 block">{flight.from}</span>
                          </div>
                          <div className="flex flex-col items-center justify-center">
                            <span className="text-[9px] font-mono text-[#f2a900] uppercase font-bold">
                              {flight.stops === 0 ? 'NON-STOP' : `${flight.stops} STOP`}
                            </span>
                            <div className="w-16 h-[1.5px] bg-gray-800 relative my-1">
                              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#f2a900]" />
                            </div>
                            <span className="text-[8px] font-mono text-gray-500 block">{flight.duration}</span>
                          </div>
                          <div className="text-left">
                            <span className="font-display font-bold text-sm text-white block">{flight.arrivalTime}</span>
                            <span className="text-[9px] font-mono text-gray-400 block">{flight.to}</span>
                          </div>
                        </div>

                        {/* Eco Advantage */}
                        <div className="md:col-span-2 hidden md:block text-center border-l border-r border-gray-850 px-2">
                          <span className="text-[9px] font-mono text-emerald-400 uppercase font-bold block">SAVINGS GWP</span>
                          <span className="font-display font-bold text-sm text-emerald-300 block">-{flight.co2SavingsKg} kg Co2</span>
                          <span className="text-[8px] font-mono text-gray-400 block">carbon offset-ed</span>
                        </div>

                        {/* Price & Primary CTA Selection */}
                        <div className="md:col-span-3 flex items-center justify-between md:justify-end md:space-x-4">
                          <div className="text-left md:text-right">
                            {isMilesMode ? (
                              <>
                                <span className="font-display font-black text-lg text-blue-400 block">
                                  {milesAmount.toLocaleString()}
                                </span>
                                <span className="text-[9px] font-mono text-gray-400 block">
                                  + $5.60 Security Taxes
                                </span>
                              </>
                            ) : isBtcMode ? (
                              <>
                                <span className="font-mono font-black text-sm text-[#f2a900] block">
                                  {btcAmount.toFixed(6)} BTC
                                </span>
                                <span className="text-[9px] font-mono text-gray-400 block">
                                  ≈ ${flight.basePriceUsd.toLocaleString()} USD
                                </span>
                              </>
                            ) : (
                              <>
                                <span className="font-display font-black text-lg text-white block">
                                  ${flight.basePriceUsd.toFixed(2)}
                                </span>
                                <span className="text-[9px] font-mono text-gray-400 block">
                                  {btcAmount.toFixed(5)} ₿ (Lightning)
                                </span>
                              </>
                            )}
                          </div>

                          <button
                            onClick={() => onSelectFlight(flight, isMilesMode ? 'MILES' : 'BTC')}
                            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                              isMilesMode 
                                ? 'bg-blue-600 hover:bg-blue-500 text-white' 
                                : 'bg-[#f2a900] hover:bg-amber-500 text-slate-950'
                            }`}
                          >
                            SELECT
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <AlertCircle className="w-8 h-8 text-amber-500 mb-3" />
                  <p className="text-sm font-mono text-white">No Direct Flight Found</p>
                  <p className="text-xs text-gray-500 font-mono max-w-sm mt-1">
                    Try another route combo inside our premium test server. JFK, LAX, and DFW support full scheduling grids.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
