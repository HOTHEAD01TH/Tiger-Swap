'use client'
import { useState } from 'react';
import { ChevronDown, ChevronRight, Headphones, Globe, DollarSign, Bitcoin, BarChart2, ArrowLeftRight, Coins, Users, Download, X, Menu } from 'lucide-react';

import { useNavigate } from "react-router-dom";;

import { useSwapContext } from '../context/SwapContext';

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const [isShowDropDown, setIsShowDropDown] = useState(false);

  const [expandedItems, setExpandedItems] = useState({});

  const {isDark} = useSwapContext();

  const navigate = useNavigate();

  const toggleItem = (title) => {
    setExpandedItems(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const menuItems = [
    {
      title: 'Buy Crypto',
      icon: <Bitcoin className="w-5 h-5" />,
      subItems: [
        { title: 'Buy Crypto via Bank Card', link: 'https://www.binance.com/en-GB/crypto/buy/GBP/BTC' },
        { title: 'Buy Crypto via P2P', link: 'https://p2p.binance.com/en-GB/trade/all-payments/USDT?fiat=GBP' },
        { title: 'Buy NFTs', link: 'https://www.binance.com/en-GB/nft/home' }
      ]
    },
    {
      title: 'Markets',
      icon: <BarChart2 className="w-5 h-5" />,
      subItems: []
    },
    {
      title: 'Trade',
      icon: <ArrowLeftRight className="w-5 h-5" />,
      subItems: [
        // {title: 'Convert', },
        // {'Spot Exchange'},
        // {'Margin Exchange'},
        // {'Trading Bots'}
      ]
    },
    {
      title: 'Earn',
      icon: <Coins className="w-5 h-5" />,
      subItems: [
        { title: 'Launch Platform', link: "https://launchpad.binance.com/en-GB" },
        { title: 'Auto-Invest', link: "https://www.binance.com/en-GB/earn/auto-invest" }
      ]
    },
    {
      title: 'Support',
      icon: <Users className="w-5 h-5" />,
      subItems: [
        { title: 'Submit Live Chat', link: "https://www.binance.com/en-GB/chat" },
        { title: 'Support Centre', link: "https://www.binance.com/en-GB/support" },
        { title: 'Trading Fees', link: "https://www.binance.com/en-GB/fee/trading" },
        { title: 'Trading Rule', link: "https://www.binance.com/en-GB/trade-rule" }
      ]
    },
    {
      title: '24/7 Chat Support',
      icon: <Headphones className='w-5 h-5' />,
      link: "https://www.binance.com/en-GB/chat?sourceEntry=4",
      subItems: []
    },
    {
      title: 'Download',
      icon: <Download className="w-5 h-5" />,
      link: "https://www.binance.com/en-GB/download",
      subItems: []
    },
    {
      title: 'USD',
      icon: <DollarSign className="w-5 h-5" />,
      subItems: []
    },
  ];

  const navItems = {
    'Buy Crypto': null,
    'Markets': null,
    'Trade': {
      columns: 2,
      content: [
        {
          section: 'Basic',
          items: [
            { title: 'Spot', description: 'Buy and sell on the Spot market with advanced tools' },
            { title: 'Margin', description: 'Increase your profits with leverage' },
            { title: 'P2P', description: 'Buy & sell cryptocurrencies using bank transfer and 800+ options' },
            { title: 'Convert & Block Trade', description: 'The easiest way to trade at all sizes' },
          ]
        },
        {
          section: 'Advanced',
          items: [
            { title: 'Trading Bots', description: 'Trade smarter with our various automated strategies - easy, fast and reliable' },
            { title: 'Copy Trading', description: 'Follow the most popular traders' },
            { title: 'APIs', description: 'Unlimited opportunities with one key' },
          ]
        }
      ]
    },
    'Futures': {
      columns: 1,
      content: [
        { title: 'USDⓈ-M Futures', description: 'Contracts settled in USDT and USDC' },
        { title: 'COIN-M Futures', description: 'Contracts settled in cryptocurrency' },
        { title: 'Options', description: 'USDT Options with limited downside and affordable entry' },
      ]
    },
    'Earn': {
      columns: 1,
      content: [
        { title: 'Overview', description: 'One-stop portal for all Earn products' },
        { title: 'Simple Earn', description: 'Earn passive income on 300+ crypto assets with flexible and locked terms' },
        { title: 'Advanced Earn', description: 'Maximize your returns with our advanced yield investment products' },
        { title: 'Loans', description: 'Access quick and easy loans with competitive rates' },
      ]
    },
    'Square': {
      columns: 1,
      content: [
        { title: 'Square', description: 'Stay informed with everything crypto' },
        { title: 'Academy (Learn & Earn)', description: 'Earn crypto by learning about blockchain' },
        { title: 'Blog', description: 'Expand your knowledge and get the latest insights' },
        { title: 'Research', description: 'Institutional-grade analysis, in-depth insights, and more' },
      ]
    },
    'More': {
      columns: 2,
      content: [
        {
          section: 'VIP & Institutional',
          items: [
            { title: 'Launchpool', description: 'Discover and gain access to new token launches' },
            { title: 'Megadrop', description: 'Lock your BNB and complete Web3 quests for boosted airdrop rewards' },
            { title: 'Mining Pool', description: 'Mine more rewards by connecting to the pool' },
            { title: 'Pay', description: 'Send, receive and spend crypto' },
          ]
        },
        {
          section: 'NFT',
          items: [
            { title: 'Fan Token', description: 'Discover an all-new fandom and unlock unlimited fan experiences' },
            { title: 'Binance Wallet', description: 'Access and Navigate Web3 Effortlessly' },
            { title: 'BNB Chain', description: 'The most popular blockchain to build your own dApp' },
            { title: 'Charity', description: 'Blockchain empowers charity to be more transparent, efficient, and traceable' },
          ]
        }
      ]
    },
  };

  const handleItemClick = (title, cnt, link) => {
    if (title === 'Trade') {
      navigate('/swap');
      return;
    }
    if (title === 'Markets') {
      navigate('/market');
      return;
    }
    if (menuItems.find(item => item.title === title)?.subItems.length > 0) {
      toggleItem(title);
    } else {
    }
  };

  return (
    <div className="z-50 fixed top-0 left-0 w-full bg-[#151924]/95 backdrop-blur-md border-b border-[#181c26]/50">
      <nav className="relative">
        <div className="flex justify-between items-center px-6 h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <img 
                className="h-10 w-auto" 
                src="/src/assets/images/loader-logo1.png" 
                alt="TigerSwap Logo" 
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-600 bg-clip-text text-transparent font-crypto">
                TigerSwap
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-8 ml-12">
              {Object.entries(navItems).map(([key, config]) => (
                <div key={key} className="relative group">
                  <button className="flex items-center text-gray-300 hover:text-white transition-colors duration-200 py-2 font-medium font-crypto">
                    {key}
                    {config?.content && <ChevronDown className="ml-1 h-4 w-4" />}
                  </button>

                  {config?.content && (
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-[#181c26]/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-gray-800/50 min-w-[400px]">
                        {config.columns === 2 ? (
                          <div className="flex gap-8">
                            {config.content.map((section, index) => (
                              <div key={index} className="flex-1">
                                <h3 className="text-sm font-semibold mb-4 text-gray-400 uppercase tracking-wider">{section.section}</h3>
                                {section.items.map((item, itemIndex) => (
                                  <div key={itemIndex} className="group p-3 hover:bg-[#151924]/50 rounded-xl transition-all duration-300 mb-2">
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <p className="font-medium text-white group-hover:text-blue-400 transition-colors">{item.title}</p>
                                        <p className="text-sm text-gray-400 mt-1 leading-relaxed">{item.description}</p>
                                      </div>
                                      <ChevronRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {config.content.map((item, index) => (
                              <div key={index} className="group p-3 hover:bg-[#151924]/50 rounded-xl transition-all duration-300">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <p className="font-medium text-white group-hover:text-blue-400 transition-colors">{item.title}</p>
                                    <p className="text-sm text-gray-400 mt-1 leading-relaxed">{item.description}</p>
                                  </div>
                                  <ChevronRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Connect Wallet Button */}
                         <button className="hidden md:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-medium hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl font-crypto">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              Connect Wallet
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden flex items-center justify-center w-12 h-12 bg-[#181c26]/50 rounded-xl border border-gray-800/50 hover:bg-[#181c26]/80 transition-all duration-300"
              onClick={() => setIsShowDropDown(!isShowDropDown)}
            >
              <Menu className="w-6 h-6 text-gray-300" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isShowDropDown && (
        <div className="fixed inset-0 w-full h-full flex items-start justify-center z-50">
          <div className="bg-[#151924]/98 backdrop-blur-md w-full h-full rounded-lg shadow-2xl overflow-hidden border border-gray-800/50">
            <div className="py-8 px-6 space-y-6">
              {/* Close button */}
              <button
                onClick={() => setIsShowDropDown(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Mobile Logo */}
              <div className="flex items-center gap-3 mb-8">
                <img 
                  className="h-8 w-auto" 
                  src="/src/assets/images/logo-small.svg" 
                  alt="TigerSwap Logo" 
                />
                                 <span className="text-xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-600 bg-clip-text text-transparent">
                   TigerSwap
                 </span>
              </div>

              {/* Connect Wallet Button for Mobile */}
                             <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-medium hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 shadow-lg">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                Connect Wallet
              </button>

              {/* Menu items */}
              <div className="space-y-4">
                {menuItems.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div
                      onClick={() => handleItemClick(item.title, item.subItems.length, item.link)}
                      className="flex items-center text-[16px] justify-between px-4 py-3 text-gray-200 hover:bg-[#181c26]/50 rounded-xl cursor-pointer transition-all duration-300"
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span className="font-medium">{item.title}</span>
                      </div>
                      {item.subItems.length > 0 && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${expandedItems[item.title] ? 'rotate-180' : ''}`}
                        />
                      )}
                    </div>
                    {item.subItems.length > 0 && expandedItems[item.title] && (
                      <div className="ml-11 space-y-2 text-[15px]">
                        {item.subItems.map((subItem, subIndex) => (
                          <div
                            key={subIndex}
                            className="text-gray-400 hover:text-gray-200 py-2 px-4 cursor-pointer transition-colors"
                          >
                            {subItem.title}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;