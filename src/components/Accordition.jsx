import React, { useState } from 'react';

import { useSwapContext } from '../context/SwapContext';

const FAQAccordion = () => {
  const [openItem, setOpenItem] = useState(null);

  const {isDark} = useSwapContext();

  const faqData = [
    { 
      title: "What is a cryptocurrency exchange?",
      content: (<><span className="text-yellow-400">Cryptocurrency</span> exchanges are digital marketplaces that enable users to buy and sell cryptocurrencies like <span className="text-yellow-400">Bitcoin</span>, <span className="text-yellow-400">Ethereum</span>, and <span className="text-yellow-400">Tether</span>. The Binance exchange is the largest crypto exchange by trade volume.</>)
    },
    { title: "What products does Binance provide?", 
      content: (<>
        <div>
          <p>
            Binance is the world's leading cryptocurrency exchange, catering to 235 million registered users in over 180 countries. With low fees and over 350 cryptocurrencies to trade, Binance is the preferred exchange to trade Bitcoin, Altcoins, and other virtual assets.
          </p>
          
          <p className="mt-4">With Binance users can:</p>

          <ul className="list-disc pl-5">
            <li>Trade hundreds of cryptocurrencies on <span className="text-yellow-400">Spot</span>, <span className="text-yellow-400">Margin</span>, and <span className="text-yellow-400">Futures</span> markets.</li>
            <li>Buy and sell cryptocurrencies with <span className="text-yellow-400">Binance P2P</span>.</li>
            <li>Earn interest on your crypto with <span className="text-yellow-400">Binance Earn</span>.</li>
            <li>Buy or earn new tokens on <span className="text-yellow-400">Binance Launchpad</span>.</li>
            <li>Trade, stake, and loan NFTs on <span className="text-yellow-400">Binance NFT</span> marketplace.</li>
          </ul>
        </div>
      </>)
    },
    { title: "How to buy Bitcoin and other cryptocurrencies on Binance",
      content: (<>There are several ways to buy cryptocurrencies on Binance. You can use a credit/debit card, cash balance, or Apple Pay/Google Pay to <span className="text-yellow-400">purchase crypto</span> on Binance. Before getting started, please make sure you've completed <span className="text-yellow-400">Identity Verification</span> for your Binance account.</>)
    },
    { title: "How to track cryptocurrency prices", 
      content: (<>The easiest way to track the latest cryptocurrency prices, trading volumes, trending altcoins, and market cap is the <span className="text-yellow-400">Binance Cryptocurrency Directory</span>. Click on the coins to know historical coin prices, 24-hour trading volume, and the price of cryptocurrencies like <span className="text-yellow-400">Bitcoin</span>, <span className="text-yellow-400">Ethereum</span>, <span className="text-yellow-400">BNB</span>, and others in real-time.</>)
    },
    { title: "How to trade cryptocurrencies on Binance",
      content: (<>You can trade hundreds of cryptocurrencies on Binance via the <span className="text-yellow-400">Spot</span>, <span className="text-yellow-400">Margin</span>, <span className="text-yellow-400">Futures</span>, and <span className="text-yellow-400">Options</span> markets. To <span className="text-yellow-400">begin trading</span>, users need to register an account, complete identity verification, buy/deposit crypto, and start trading.</>)
    },
    { title: "How to earn from crypto on Binance",
      content: (<>Users can earn rewards on more than 180+ cryptocurrencies by using one of the products offered on <span className="text-yellow-400">Binance Earn</span>. Our platform offers dozens of digital assets like <span className="text-yellow-400">Bitcoin</span>, <span className="text-yellow-400">Ethereum</span>, and stablecoins.</>) 
    }
  ];

  return (
    <div className={`flex ${isDark ? "bg-[#111827] text-white" : "bg-white text-black"}`}>
      <div className="container mx-auto p-6 max-w-full">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4 w-[80%] m-auto">
          {faqData.map((item, index) => {
            const isOpen = openItem === index;
            return (
              <div key={index} className="group">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium focus:outline-none"
                  onClick={() => setOpenItem(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${index}`}
                >
                  <div className="flex items-center space-x-4">
                    <span className={`w-8 h-8 flex items-center justify-center rounded-lg border ${isDark ? "text-white" : "text-black"} font-semibold`}>
                      {index + 1}
                    </span>
                    <span className="text-lg">{item.title}</span>
                  </div>
                  <span className={`text-2xl transition-transform`}>
                    {isOpen ? (
                      <div className='rounded-full h-8 w-8 flex justify-center items-center bg-yellow-300 text-black'>&#8722;</div>
                    ) : (
                      <span className='group-hover:text-yellow-400'>&#43;</span>
                    )}
                  </span>
                </button>
                <div
                  id={`faq-content-${index}`}
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="text-base font-light text-gray-300 pb-4 pl-12">{item.content}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;