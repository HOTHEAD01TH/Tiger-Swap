import React from "react";
import { Twitter, MessageCircle, Send, Github, Globe, Shield, Users, Zap } from "lucide-react";

const Footer = () => {
  const footerSections = [
    {
      title: 'Protocols',
      links: ['Swap', 'Liquidity', 'Staking', 'Governance', 'Analytics']
    },
    {
      title: 'Developers',
      links: ['API Docs', 'SDK', 'GitHub', 'Bug Bounty', 'Grants']
    },
    {
      title: 'Support',
      links: ['Help Center', 'Community', 'Status', 'Contact', 'FAQ']
    },
    {
      title: 'Resources',
      links: ['Blog', 'Academy', 'Research', 'Security', 'Legal']
    }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Discord', icon: MessageCircle, href: 'https://discord.gg' },
    { name: 'Telegram', icon: Send, href: 'https://t.me' },
    { name: 'GitHub', icon: Github, href: 'https://github.com' },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#0f1419] to-[#1a2333] text-white py-12 border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">🐯</span>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-600 bg-clip-text text-transparent font-crypto">
                TigerSwap
              </span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md text-lg">
              The future of decentralized trading. Swap tokens, provide liquidity, and earn rewards across multiple chains with advanced security and lightning-fast execution.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gray-800/50 text-gray-400 hover:bg-yellow-500/20 hover:text-yellow-400 border border-gray-700/50 rounded-2xl flex items-center justify-center transition-all duration-300 group"
                >
                  <social.icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-lg mb-4 text-white flex items-center gap-2">
                {section.title === 'Protocols' && <Zap className="w-5 h-5 text-yellow-400" />}
                {section.title === 'Developers' && <Globe className="w-5 h-5 text-blue-400" />}
                {section.title === 'Support' && <Users className="w-5 h-5 text-green-400" />}
                {section.title === 'Resources' && <Shield className="w-5 h-5 text-purple-400" />}
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a 
                      href="#" 
                      className="text-gray-300 hover:text-yellow-400 text-sm transition-colors duration-200 cursor-pointer hover:translate-x-1 inline-block transition-transform duration-200"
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
            <div className="text-gray-400 text-sm">
              © 2025 TigerSwap. All rights reserved. Built with ❤️ for the DeFi community.
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <span>💲 USD</span>
              <span>🌐 English</span>
              <span>🔒 Privacy Policy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
