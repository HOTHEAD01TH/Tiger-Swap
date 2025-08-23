import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";

import { Apple } from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from "../components/Navbar";
import { X, Newspaper, ArrowRight, Star, Shield, Zap, TrendingUp, Globe, Users, Award, Rocket } from "lucide-react";
import { Button, Stack, useTheme, useMediaQuery } from "@mui/material";

import { useNavigate } from "react-router-dom";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import LaunchButton from "../components/Buttons/LaunchButton";
import TVWidget from "../components/TVwidget"
import HeroCard from "../components/hero-card";
import CoolButton from "../components/cool-button";
import tigerimage from "../assets/hero.png";
import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.png";

import { useSwapContext } from "../context/SwapContext";

import Section3 from "../containers/Section3";

const Home = () => {

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [isVisible, setIsVisible] = useState(true);

  const [priceData, setPriceData] = useState({});
  
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const heroImages = [tigerimage, hero1, hero2];
  
  // Debug: Log image sources
  console.log('Image sources:', {
    tigerimage,
    hero1,
    hero2,
    heroImages
  });

  const navigate = useNavigate();

  const { isDark } = useSwapContext();

  const coinInfo = {
    btc: {
      id: 'bitcoin',
      name: 'Bitcoin',
      icon: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png'
    },
    eth: {
      id: 'ethereum',
      name: 'Ethereum',
      icon: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png'
    },
    bnb: {
      id: 'binancecoin',
      name: 'BNB',
      icon: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png'
    },
    xrp: {
      id: 'ripple',
      name: 'XRP',
      icon: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png'
    },
    sol: {
      id: 'solana',
      name: 'Solana',
      icon: 'https://assets.coingecko.com/coins/images/4128/large/solana.png'
    }
  };

  const newsItems = [
    {
      id: "1",
      title: "Bitcoin Offers A Unique Currency Backed by Mathematics, Says Advisor",
      href: "https://www.binance.com/en/square/post/02-10-2025-bitcoin-offe,;'.l;'l.rs-a-unique-currency-backed-by-mathematics-says-advisor-20115266405442"
    },
    {
      id: "2",
      title: "TigerSwap Market Update (2025-02-10)",
      href: "https://www.binance.com/en/square/post/02-10-2025-binance-market-update-2025-02-10-20115963059665"
    },
    {
      id: "3",
      title: "Entrepreneurs Discuss Open Source Technology in Live Broadcast",
      href: "https://www.binance.com/en/square/post/02-10-2025-entrepreneurs-discuss-open-source-technology-in-live-broadcast-20115269416969"
    },
    {
      id: "4",
      title: "TigerSwap Square Official",
      href: "https://www.binance.com/en/square/profile/binance_square_official"
    },
    {
      id: "5",
      title: "Trump Imposes 25% Tariff on Steel and Aluminum, Leads to Market Crash",
      href: "https://www.binance.com/en/square/post/20112170743138"
    },
  ];

  // Hero image transition effect
  useEffect(() => {
    console.log('Hero images loaded:', heroImages);
    console.log('Current hero image index:', currentHeroImage);
    
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [heroImages.length, currentHeroImage]);

  useEffect(() => {
    const fetchPriceData = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,binancecoin,ripple,solana&vs_currencies=usd&include_24hr_change=true'
        );
        const data = await response.json();

        const formattedData = {};
        Object.entries(coinInfo).forEach(([symbol, info]) => {
          formattedData[symbol] = {
            ...info,
            price: data[info.id].usd,
            change: data[info.id].usd_24h_change
          };
        });

        setPriceData(formattedData);
      } catch (error) {
        console.error('Error fetching price data:', error);
      }
    };

    fetchPriceData();
    const interval = setInterval(fetchPriceData, 90000);
    return () => clearInterval(interval);
  }, []);

  const formatPercentage = (value) => {
    if (!value) return '0.00%';
    return `${value.toFixed(2)}%`;
  };

  const getChangeColor = (change) => {
    if (!change) return 'text-gray-500';
    return change >= 0 ? 'text-green-500' : 'text-red-500';
  };

  const handleDownload = () => {
    // Detect iOS devices
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    // Detect Android devices
    const isAndroid = /Android/.test(navigator.userAgent);

    if (isIOS) {
      window.location.href = 'https://apps.apple.com/us/app/binance-buy-bitcoin-crypto/id1436799971';
    } else if (isAndroid) {
      window.location.href = 'https://play.google.com/store/apps/details?id=com.binance.dev';
    } else {
      window.location.href = 'https://www.binance.com/en/download';
    }
  };

  return (
    <div className="bg-[#151924] min-h-screen">
      {/* Diamond Background Pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-8 h-8 bg-[#181c26] transform rotate-45 opacity-20"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-[#181c26] transform rotate-45 opacity-15"></div>
        <div className="absolute top-80 left-1/4 w-10 h-10 bg-[#181c26] transform rotate-45 opacity-10"></div>
        <div className="absolute top-96 right-1/3 w-4 h-4 bg-[#181c26] transform rotate-45 opacity-25"></div>
        <div className="absolute top-[500px] left-1/2 w-8 h-8 bg-[#181c26] transform rotate-45 opacity-20"></div>
        <div className="absolute top-[600px] right-10 w-6 h-6 bg-[#181c26] transform rotate-45 opacity-15"></div>
        <div className="absolute top-[700px] left-20 w-10 h-10 bg-[#181c26] transform rotate-45 opacity-10"></div>
        <div className="absolute top-[800px] right-1/4 w-4 h-4 bg-[#181c26] transform rotate-45 opacity-25"></div>
      </div>

      <Navbar />
      
             {/* Hero Section */}
       <section className="relative pt-20 pb-16 lg:pb-32 overflow-hidden">
         <div className="container mx-auto px-6">
           <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
             {/* Left Content */}
             <div className="flex-1 text-center lg:text-left lg:ml-16 lg:mt-16 animate-bounce-in-down">
               <div className="mb-6 lg:mb-8">
                                   <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/30 rounded-full px-3 py-1 lg:px-4 lg:py-2 mb-4 lg:mb-6 mt-8 lg:mt-0">
                    <Star className="w-3 h-3 lg:w-4 lg:h-4 text-yellow-400" />
                    
                    <span className="text-xs lg:text-sm text-gray-300 font-crypto">Trusted by 10M+ users worldwide</span>
                  </div>
                 
                                   <h1 className="text-5xl sm:text-6xl lg:text-5xl xl:text-7xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent mb-4 lg:mb-6 leading-tight font-crypto">
                    The Future of
                    <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-600 bg-clip-text text-transparent">
                      Crypto Trading
                    </span>
                  </h1>
                 
                                   <p className="text-base lg:text-xl text-gray-400 mb-6 lg:mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-crypto">
                    <span className="block lg:hidden">
                      TigerSwap finds the lowest price for your trade across all exchanges and aggregators.
                    </span>
                    <span className="hidden lg:block">
                      TigerSwap finds the lowest price for your trade across all exchanges and aggregators, 
                      such as Uniswap and 1inch - and protects you from MEV, unlike the others.
                    </span>
                  </p>
               </div>

              {/* Features */}
              
                 
                 
                   
 

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <div className="w-full sm:w-auto flex justify-center">
                  <CoolButton />
                </div>
              </div>
            </div>

                         {/* Right Content - Tiger Image */}
             <div className="flex-1 relative flex justify-center lg:mt-16 animate-bounce-in-right">
               <div className="relative">
                                   <div className="relative overflow-hidden w-full max-w-[250px] sm:max-w-[300px] lg:max-w-[400px] xl:max-w-[450px] h-[250px] sm:h-[300px] lg:h-[400px] xl:h-[450px]">
                    {/* Show current hero image with fallback */}
                    <img 
                      src={heroImages[currentHeroImage]} 
                      alt="Tiger" 
                      className="w-full h-full object-contain transition-all duration-1000 ease-in-out animate-float"
                      key={currentHeroImage}
                      style={{
                        animation: 'heroImageChange 1s ease-in-out'
                      }}
                    />
                    
                    {/* Fade overlay - more visible with stronger gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent from-0% via-transparent via-30% to-[#151924] to-100% pointer-events-none"></div>
                    {/* Additional fade layer for better visibility */}
                    <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-32 bg-gradient-to-t from-[#151924] to-transparent pointer-events-none"></div>
                  </div>
               </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-xl"></div>
              
                             {/* Floating Cryptocurrency Coins */}
               {/* Bitcoin - Top Left */}
               <div className="absolute -top-4 -left-4 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shadow-lg animate-float">
                 <img src="https://assets.coingecko.com/coins/images/1/large/bitcoin.png" alt="BTC" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
               </div>
               
               {/* Ethereum - Top Right */}
               <div className="absolute -top-6 -right-4 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '0.5s'}}>
                 <img src="https://assets.coingecko.com/coins/images/279/large/ethereum.png" alt="ETH" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
               </div>
               
               {/* BNB - Bottom Left */}
               <div className="absolute -bottom-4 -left-6 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '1s'}}>
                 <img src="https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png" alt="BNB" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
               </div>
               
               {/* Solana - Bottom Right */}
               <div className="absolute -bottom-6 -right-4 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '1.5s'}}>
                 <img src="https://assets.coingecko.com/coins/images/4128/large/solana.png" alt="SOL" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
               </div>
               
               {/* XRP - Middle Left */}
               <div className="absolute top-1/2 -left-8 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '0.8s'}}>
                 <img src="https://assets.coingecko.com/coins/images/1094/standard/tron-logo.png" alt="XRP" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
               </div>
               
               {/* Avalanche - Middle Right */}
               <div className="absolute top-1/3 -right-8 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '1.2s'}}>
                 <img src="https://assets.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedWhite_Trans.png" alt="AVAX" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
               </div>
               
               {/* Polygon - Top Center */}
               <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '0.3s'}}>
                 <img src="https://assets.coingecko.com/coins/images/4713/large/matic-token-icon.png" alt="MATIC" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
               </div>
               
               {/* Uniswap - Bottom Center */}
               <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '0.7s'}}>
                 <img src="https://assets.coingecko.com/coins/images/12504/large/uniswap-uni.png" alt="UNI" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Overview Section */}
      <section className="py-20 bg-[#181c26]/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4 font-crypto">Live Market Overview</h2>
            <p className="text-gray-400 text-lg font-crypto">Track the latest cryptocurrency prices and trends</p>
          </div>
          
          <div className="bg-[#181c26]/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/50">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {Object.entries(priceData).map(([symbol, data]) => (
                <div key={symbol} className="bg-[#151924]/50 rounded-xl p-6 border border-gray-800/30 hover:border-gray-700/50 transition-all duration-300 hover:transform hover:scale-105">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={data.icon} alt={data.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <h3 className="font-semibold text-white font-crypto">{data.name}</h3>
                      <p className="text-sm text-gray-400 font-crypto">{symbol.toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-white font-crypto">
                      ${data.price?.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                    </div>
                    <div className={`text-sm font-medium ${getChangeColor(data.change)} font-crypto`}>
                      {formatPercentage(data.change)}
                      {data.change >= 0 ? ' ↗' : ' ↘'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 font-crypto">
                Trade on the go.
                <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Anywhere, anytime.
                </span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 font-crypto">
                Download our mobile app and take your trading with you wherever you go. 
                Available on iOS, Android, and desktop platforms.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <div className="flex items-center gap-3 p-4 bg-[#181c26]/50 rounded-xl border border-gray-800/50 hover:border-gray-700/50 transition-all duration-300 cursor-pointer">
                  <img className="w-12 h-12 object-contain" src="https://imgs.search.brave.com/VR4gIt2FgXK7RitVmVkdwI8GU1LDfWjK8eYuWQrXHyk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE2LzEw/L0FxdWEtdGhlbWVk/LWFwcGxlLWxvZ28t/NTAweDMxMy5wbmc" alt="macOS" />
                  <div className="text-left">
                    <p className="font-semibold text-white font-crypto">macOS</p>
                    <p className="text-sm text-gray-400 font-crypto">Download for Mac</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-[#181c26]/50 rounded-xl border border-gray-800/50 hover:border-gray-700/50 transition-all duration-300 cursor-pointer">
                  <img className="w-12 h-12 object-contain" src="https://imgs.search.brave.com/xL5-YcXo4PizHJAQqe7cARP8PgVrHtmrNdXOX6i_KCs/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9tYWls/bWV0ZW9yLmNvbS9s/b2dvcy9hc3NldHMv/UE5HL01pY3Jvc29m/dF9Mb2dvXzEyOHB4/LnBuZw" alt="Windows" />
                  <div className="text-left">
                    <p className="font-semibold text-white font-crypto">Windows</p>
                    <p className="text-sm text-gray-400 font-crypto">Download for PC</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-[#181c26]/50 rounded-xl border border-gray-800/50 hover:border-gray-700/50 transition-all duration-300 cursor-pointer">
                  <img className="w-12 h-12 object-contain" src="https://imgs.search.brave.com/es91XeGf_tHLoaXckCj5manJ5Vfs9CWgRokrZ0_Uqlk/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE3LzAz/L0xJTlVYLUxPR08t/NDUzeDUwMC5wbmc" alt="Linux" />
                  <div className="text-left">
                    <p className="font-semibold text-white font-crypto">Linux</p>
                    <p className="text-sm text-gray-400 font-crypto">Download for Linux</p>
                  </div>
                </div>
              </div>
              
             
            </div>
            
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
                <img
                  src={isDark ? "motion_dark.gif" : "motion_light.gif"}
                  className="relative w-full max-w-md mx-auto object-cover rounded-3xl"
                  alt="mobile app interface"
                />
              </div>
            </div>
          </div>
        </div>
      </section>




 {/* New Features Section */}
                 <section className="py-20 bg-gradient-to-br from-[#151924] to-[#1a1f2e]">
                  <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                      <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 font-crypto">
                        Why Choose
                        <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                          TigerSwap?
                        </span>
                      </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-crypto">
              Experience the next generation of decentralized trading with cutting-edge features designed for modern traders.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#181c26]/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/30 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-crypto">Multi-Chain Support</h3>
              <p className="text-gray-400 font-crypto">
                Trade across multiple blockchains including Ethereum, BSC, Polygon, and more with seamless cross-chain functionality.
              </p>
            </div>
            
            <div className="bg-[#181c26]/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/30 hover:border-green-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-crypto">Advanced Security</h3>
              <p className="text-gray-400 font-crypto">
                Built with enterprise-grade security protocols, MEV protection, and real-time threat detection to keep your assets safe.
              </p>
            </div>
            
            <div className="bg-[#181c26]/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/30 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Rocket className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-crypto">Lightning Speed</h3>
              <p className="text-gray-400 font-crypto">
                Execute trades in milliseconds with our optimized infrastructure and advanced routing algorithms.
              </p>
            </div>
            
            <div className="bg-[#181c26]/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/30 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-crypto">Best Execution</h3>
              <p className="text-gray-400 font-crypto">
                Get the best prices across all major DEXs and aggregators with our intelligent order routing system.
              </p>
            </div>
            
            <div className="bg-[#181c26]/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/30 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-crypto">Community Driven</h3>
              <p className="text-gray-400 font-crypto">
                Join our vibrant community of traders and developers. Your feedback shapes the future of TigerSwap.
              </p>
            </div>
            
            <div className="bg-[#181c26]/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800/30 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-crypto">Analytics & Insights</h3>
              <p className="text-gray-400 font-crypto">
                Advanced trading analytics, portfolio tracking, and market insights to help you make informed decisions.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Section3 */}
      <div className="px-6">
        <Section3 />
      </div>

     
<section>
  <br></br>
  <br></br>

  <br></br>

<Footer />
</section>
     
      
      {/* Cookie Banner */}
      {isVisible && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[98%] max-w-2xl bg-[#181c26]/95 backdrop-blur-sm rounded-2xl p-6 text-white border border-gray-800/50 shadow-2xl">
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <img
                src="/cookies.webp"
                alt="Cookie icon"
                className="w-12 h-12 rounded-full"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold mb-2 font-crypto">We use cookies</h3>
              <p className="text-sm text-gray-300 mb-4 font-crypto">
                We use cookies to ensure that we give you the best experience on our website.
                For more info read our <span className="text-blue-400 cursor-pointer hover:underline">Privacy Policy</span>
              </p>

              <div className="flex space-x-3">
                <button
                  onClick={() => setIsVisible(false)}
                  className="px-6 py-2 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/30 text-white rounded-lg hover:from-yellow-600/20 hover: to-orange-600/20 transition-all duration-300 text-sm font-medium font-crypto"
                >
                  I agree
                </button>

                <button
                  onClick={() => setIsVisible(false)}
                  className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium font-crypto"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
