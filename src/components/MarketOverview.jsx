import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const MarketOverview = () => {
  const [marketData, setMarketData] = useState([]);
  const [topGainers, setTopGainers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const coinIds = [
    'bitcoin', 'ethereum', 'ripple', 'tether', 'solana', 
    'binancecoin', 'usd-coin', 'dogecoin', 'cardano', 'tron',
    'stellar', 'shiba-inu', 'wrapped-bitcoin', 'chainlink',
    'avalanche-2', 'sui', 'litecoin', 'toncoin', 'hedera-hashgraph',
    'polkadot', 'mantra-dao', 'bitcoin-cash', 'uniswap',
    'wrapped-beacon-eth', 'dai', 'pepe', 'near', 'aave',
    'vechain'
  ];

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coinIds.join(',')}&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h`
        );
        const data = await response.json();
        
        const sortedByGains = [...data]
          .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
          .filter(coin => coin.price_change_percentage_24h > 0)
          .slice(0, 3);

        setMarketData(data);
        setTopGainers(sortedByGains);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching market data:', error);
        setIsLoading(false);
      }
    };

    fetchMarketData();
    const interval = setInterval(fetchMarketData, 60000);
    return () => clearInterval(interval);
  }, []);

  const openInNewTab = (url) => {
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer')
    if (newWindow) newWindow.opener = null
  }

  const formatPrice = (price) => {
    if (price >= 1) return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return price.toLocaleString('en-US', { minimumFractionDigits: 5, maximumFractionDigits: 5 });
  };

  const formatVolume = (volume) => {
    if (volume >= 1e9) return `$${(volume / 1e9).toFixed(2)}B`;
    if (volume >= 1e6) return `$${(volume / 1e6).toFixed(2)}M`;
    return `$${volume.toFixed(2)}`;
  };

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-xl">Loading market data...</div>
      </div>
    );
  }

  return (
    <div className={`w-full bg-gray-900 text-white ${isMobile ? "p-1" : "p-3"}`}>
      {/* Market Overview Header */}
      <div className="flex items-center gap-4 mt-5 mb-2">
        <h1 className="text-xl font-bold">Markets Overview</h1>
        <span className="text-gray-400 text-lg">Trading Data</span>
      </div>

      {/* Top Stats Cards - Only show on desktop */}
      {!isMobile && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Most Traded */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-gray-400 mb-3">Most Traded</h3>
            <div className="space-y-2">
              {marketData.slice(0, 3).map((coin) => (
                <div key={coin.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
                    <span className="font-medium">{coin.symbol.toUpperCase()}</span>
                  </div>
                  <span className={coin.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}>
                    {coin.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Gainers */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-gray-400 mb-3">Top Gainer Coin</h3>
            <div className="space-y-2">
              {topGainers.map((coin) => (
                <div key={coin.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
                    <span className="font-medium">{coin.symbol.toUpperCase()}</span>
                  </div>
                  <span className="text-green-500">
                    +{coin.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Token List */}
      <div className="bg-gray-800 rounded-lg p-2">
        <h2 className="text-xl font-bold mb-4">Top Tokens by Market Capitalization</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700">
                <th className="text-left p-3">Name</th>
                {isMobile ? (
                  <>
                    <th className="text-right p-3 text-sm">Price/24h Change</th>
                    <th className="text-right p-3 text-sm">Volume/Market Cap</th>
                  </>
                ) : (
                  <>
                    <th className="text-right p-3">Price</th>
                    <th className="text-right p-3">24h Change</th>
                    <th className="text-right p-3">24h Volume</th>
                    <th className="text-right p-3">Market Cap</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {marketData.map((coin) => (
                <tr key={coin.id} onClick={() => openInNewTab('https://www.binance.com/en-GB/')} className="border-b cursor-pointer border-gray-700 hover:bg-gray-700">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
                      <span className={`font-medium ${isMobile ? 'text-sm' : ''}`}>{coin.name}</span>
                      <span className={`text-gray-400 ${isMobile ? 'text-sm' : ''}`}>{coin.symbol.toUpperCase()}</span>
                    </div>
                  </td>
                  {isMobile ? (
                    <>
                      <td className="text-right p-3 text-sm">
                        <div>${formatPrice(coin.current_price)}</div>
                        <div className={coin.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}>
                          {coin.price_change_percentage_24h.toFixed(2)}%
                        </div>
                      </td>
                      <td className="text-right p-3 text-sm">
                        <p>{formatVolume(coin.total_volume)}</p>
                        <p>{formatVolume(coin.market_cap)}</p>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="text-right p-3">${formatPrice(coin.current_price)}</td>
                      <td className={`text-right p-3 ${coin.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {coin.price_change_percentage_24h >= 0 ? 
                          <ArrowUp className="inline h-4 w-4" /> : 
                          <ArrowDown className="inline h-4 w-4" />}
                        {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                      </td>
                      <td className="text-right p-3">{formatVolume(coin.total_volume)}</td>
                      <td className="text-right p-3">{formatVolume(coin.market_cap)}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MarketOverview;