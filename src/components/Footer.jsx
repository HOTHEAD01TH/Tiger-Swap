'use client';
import React, { useState } from 'react';

import { useSwapContext } from '../context/SwapContext';

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const { isDark, setIsDark } = useSwapContext();

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  const footerData = [
    {
      title: 'About Us',
      links: ['About', 'Careers', 'Announcements', 'News', 'Press', 'Legal', 'Terms', 'Privacy', 'Building Trust', 'Blog', 'Community', 'Risk Warning', 'Notices', 'Downloads', 'Desktop Application'],
    },
    {
      title: 'Products',
      links: ['Exchange', 'Buy Crypto', 'Pay', 'Academy', 'Live', 'Tax', 'Fift Card', 'Launchpool', 'Auto-Invest', 'ETH Staking', 'NFT', 'BABT', 'Research', 'Charity'],
    },
    {
      title: 'Business',
      links: ['P2P Merchant Application', 'P2Pro Merchant Application', 'Listing Application', 'Institutional & VIP Services', 'Labs', 'Binance Connect'],
    },
    {
      title: 'Learn',
      links: ["Learn & Earn", "Browse Crypto Prices", "Bitcoin Price", "Ethereum Price", "Browse Crypto Price Predictions", "Bitcoin Price Prediction", "Ethereum Price Prediction", "Ethereum Upgrade (Pectra)", "Buy Bitcoin", "Buy BNB", "Buy XRP", "Buy Dogecoin", "Buy Ethereum", "Buy Tradable Altcoins"],
    },
    {
      title: 'Service',
      links: ['Affiliate', 'Referral', 'OTC Trading', 'Historical Market Data', 'Trading Insight', 'Proof of Reserves'],
    },
    {
      title: 'Support',
      links: ["24/7 Chat Support", "Support Center", "Product Feedback & Suggestions", "Fees", "APIs", "Binance Verify", "Trading Rules", "Binance Airdrop Portal", "Law Enforcement Requests"],
    },
  ];

  // const socialIcons = [
  //   { name: "discord", icon: MessageCircle },
  //   { name: "telegram", icon: Send },
  //   { name: "tiktok", icon: PhoneCall },  // Lucide doesn't have a TikTok icon; replace with a suitable one
  //   { name: "facebook", icon: Facebook },
  //   { name: "x", icon: Twitter },  // "X" is Twitter
  //   { name: "reddit", icon: Reddit },
  //   { name: "instagram", icon: Instagram },
  //   { name: "coinmarketcap", icon: MessageCircle }, // No exact match, pick a relevant icon
  //   { name: "youtube", icon: Youtube },
  //   { name: "whatsapp", icon: MessageCircle },  // Replace with a close match
  // ];

  return (<>
    <footer className={`${isDark ? "bg-[#1A2333] text-white" : "bg-white text-black"} py-10`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Large Screen Layout */}
        <div className="hidden md:grid grid-cols-6 gap-8 mb-10">
          {footerData.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-lg mb-4">{section.title}</h3>
              <ul className="space-y-2 ">
                {section.links.map((link, i) => (
                  <li key={i} className={`${isDark ? "hover:text-gray-600 text-gray-200" : "hover:text-gray-700"} text-xs cursor-pointer`}>{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Accordion Layout */}
        <div className="md:hidden space-y-4 mb-10">
          {footerData.map((section, index) => (
            <div key={index} className="">
              <button
                className="w-full flex justify-between items-center py-3 text-left font-medium focus:outline-none"
                onClick={() => toggleSection(index)}
              >
                {section.title}
                {openSection === index ? <div className='text-2xl'>&#8722;</div> : <span className='text-2xl'>&#43;</span>}
                {/* <ChevronDown className={`transform transition-transform ${openSection === index ? 'rotate-180' : ''}`} /> */}
              </button>
              <ul className={`overflow-hidden transition-max-h duration-300 ${openSection === index ? 'max-h-96' : 'max-h-0'}`}>
                {section.links.map((link, i) => (
                  <li key={i} className={`pl-4 py-2 ${isDark ? "hover:text-white" : "hover:text-gray-700"} cursor-pointer`}>{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media Icons */}
        {/* <div className="flex justify-center space-x-4 mb-6">
      {socialIcons.map(({ name, icon: Icon }, i) => (
        <div key={i} className="text-gray-400 hover:text-white text-2xl cursor-pointer">
          <Icon size={28} />
        </div>
      ))}
    </div> */}

        {/* Language, Currency, Theme */}
        <div className="flex justify-center items-center space-x-6 ">
          <span>💲 USD</span>
          <div className="flex items-center">
            <span className="mr-2">Theme</span>
            <button
              onClick={() => setIsDark(!isDark)}
              className={`w-10 h-5 rounded-full relative transition-all duration-300 ease-in-out ${isDark
                  ? "bg-gray-600 border-2 border-white"
                  : "bg-blue-400 border-2 border-blue-700"
                }`}
            >
              <div
                className={`w-4 h-3 bg-white rounded-full absolute top-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out ${isDark ? "left-1" : "left-5"
                  }`}
              />
            </button>
          </div>
        </div>
      </div><hr className='text-gray-800 w-[90%] m-auto mt-7' />
      <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-800"} text-center mt-3`}>Binance© 2025Cookie &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Preferences</div>
    </footer>
  </>
  );
};

export default Footer;
