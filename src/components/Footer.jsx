'use client';
import React, { useState } from 'react';
import { useSwapContext } from '../context/SwapContext';
import { Twitter, MessageCircle, Send, Github, Globe, Download, Shield, Users } from 'lucide-react';

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);
  const { isDark, setIsDark } = useSwapContext();

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  const footerData = [
    {
      title: 'Product',
      links: ['Swap', 'Liquidity', 'Staking', 'Launchpad', 'Analytics'],
    },
    {
      title: 'Developers',
      links: ['API Docs', 'SDK', 'GitHub', 'Bug Bounty', 'Grants'],
    },
    {
      title: 'Support',
      links: ['Help Center', 'Community', 'Status', 'Contact', 'FAQ'],
    },
    {
      title: 'Company',
      links: ['About', 'Careers', 'Blog', 'Press', 'Legal'],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Discord', icon: MessageCircle, href: 'https://discord.gg' },
    { name: 'Telegram', icon: Send, href: 'https://t.me' },
    { name: 'GitHub', icon: Github, href: 'https://github.com' },
  ];

  return (
    <footer className={`${isDark ? "bg-gradient-to-br from-[#0f1419] to-[#1a2333]" : "bg-gradient-to-br from-gray-50 to-gray-100"} py-12 border-t ${isDark ? 'border-gray-800/50' : 'border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">🐯</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-600 bg-clip-text text-transparent font-crypto">
                TigerSwap
              </span>
            </div>
            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mb-4 max-w-md`}>
              The future of decentralized trading. Swap tokens, provide liquidity, and earn rewards across multiple chains.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isDark 
                      ? 'bg-gray-800/50 text-gray-400 hover:bg-yellow-500/20 hover:text-yellow-400 border border-gray-700/50' 
                      : 'bg-white text-gray-600 hover:bg-yellow-50 hover:text-yellow-600 border border-gray-200 shadow-sm'
                  }`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerData.map((section, index) => (
            <div key={index}>
              <h3 className={`font-bold text-lg mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a 
                      href="#" 
                      className={`${isDark ? "hover:text-yellow-400 text-gray-300" : "hover:text-yellow-600 text-gray-600"} text-sm transition-colors duration-200 cursor-pointer`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-800/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Left Side */}
            <div className="flex items-center gap-6">
              <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>💲 USD</span>
              <div className="flex items-center gap-2">
                <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Theme</span>
                <button
                  onClick={() => setIsDark(!isDark)}
                  className={`w-10 h-5 rounded-full relative transition-all duration-300 ease-in-out ${
                    isDark
                      ? "bg-gray-600 border-2 border-gray-400"
                      : "bg-yellow-400 border-2 border-yellow-600"
                  }`}
                >
                  <div
                    className={`w-4 h-3 bg-white rounded-full absolute top-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out ${
                      isDark ? "left-1" : "left-5"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Right Side */}
            <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} text-center`}>
              © 2025 TigerSwap. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
