import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";

import { Apple } from 'lucide-react';
import FAQAccordion from '../components/Accordition';
import Footer from '../components/Footer';
import Navbar from "../components/Navbar";
import { X, Newspaper } from "lucide-react";
import { Button, Stack, useTheme, useMediaQuery } from "@mui/material";

import { useNavigate } from "react-router-dom";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import LaunchButton from "../components/Buttons/LaunchButton";
import TVWidget from "../components/TVwidget"

import { useSwapContext } from "../context/SwapContext";

import Section3 from "../containers/Section3";

const Home = () => {

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [isVisible, setIsVisible] = useState(true);

  const [priceData, setPriceData] = useState({});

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
      title: "FireSwap Market Update (2025-02-10)",
      href: "https://www.binance.com/en/square/post/02-10-2025-binance-market-update-2025-02-10-20115963059665"
    },
    {
      id: "3",
      title: "Entrepreneurs Discuss Open Source Technology in Live Broadcast",
      href: "https://www.binance.com/en/square/post/02-10-2025-entrepreneurs-discuss-open-source-technology-in-live-broadcast-20115269416969"
    },
    {
      id: "4",
      title: "FireSwap Square Official",
      href: "https://www.binance.com/en/square/profile/binance_square_official"
    },
    {
      id: "5",
      title: "Trump Imposes 25% Tariff on Steel and Aluminum, Leads to Market Crash",
      href: "https://www.binance.com/en/square/post/20112170743138"
    },
  ];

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
    <div>
      <Navbar />
      <section className={` pt-20 ${isDark ? "bg-[#111827] text-white" : "bg-white text-[#222222"} `}>

        <div className=" flex md:flex-row flex-col p-0">
          <div className="">
            <div className={`text-center mt-8 mb-8 ${isDark ? "text-white" : "text-[#111111]"} px-10`}>
              <h1 className="text-[37px] my-3 font-bold text-left">Buy, Sell & Trade Cryptocurrencies</h1>
              <h1 className={`text-[17px] text-left flex ${isDark ? "text-gray-300" : "text-gray-600"} font-exo`}>
                FireSwap finds the lowest price for your trade across all exchanges and aggregators, such as Uniswap and 1inch - and protects you from MEV, unlike the others.
              </h1>
            </div>

            <Stack
              style={{ padding: "10px", zIndex: "9999" }}
              alignItems="center"
              spacing={4}
            >
              <LaunchButton
                fullWidth={isSmallScreen}
                sx={{ height: 40, px: 2 }}
              />
            </Stack>
          </div>

          <img
              src={isDark ? "motion_dark.gif" : "motion_light.gif"}
              className="relative w-full h-full max-w-[700px] mx-auto object-cover opacity-50 rounded-3xl"
              alt="phone interface"
            />


          {/* <div className="relative max-w-[600px] aspect-video mx-auto overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-10 z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-10 z-10" />

            <video
              autoPlay
              loop
              muted
              className="absolute inset-0 w-full h-full object-cover opacity-90 rounded-3xl"
            >
              <source src="/fire.MP4" />
              fire effect
            </video>

            <img
              src={isDark ? "motion_dark.gif" : "motion_light.gif"}
              className="relative w-full h-full object-cover opacity-70 rounded-3xl"
              alt="phone interface"
            />
          </div>
          <style>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-15px); }
            }
          `}</style> */}

        </div>

        {/* <div className="h-[400px]">
          <TVWidget theme={isDark ? 'dark' : 'light'} symbol={'COINBASE:BTCUSD'} />
        </div> */}

        <div className="bg-[#111827] rounded-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <div className="flex gap-6">
            </div>
          </div>

          <div className="space-y-6">
            {Object.entries(priceData).map(([symbol, data]) => (
              <div key={symbol} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={data.icon} alt={data.name} className="w-8 h-8" />
                  <div>
                    <span className="font-medium">{data.name}</span>
                    <span className="text-gray-500 ml-2">{data.symbol}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div>${data.price?.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}</div>
                  <div className={getChangeColor(data.change)}>
                    {formatPercentage(data.change)}
                    {data.change >= 0 ? ' ↑' : ' ↓'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-2">
            <Section3 />

          {/* <div className={`${isDark ? "bg-[#1E2329]" : "bg-[#cbcbcb]"} mt-11 rounded-lg p-4 max-w-[700px] w-full mx-auto`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className={` ${isDark ? "text-gray-300" : "text-black"} font-medium flex`}>
                <Newspaper className={`w-4 h-4 my-auto`} />
                &nbsp;News
              </h3>
              <button onClick={() => { window.location.href = "https://accounts.binance.com/en/register?" }} className={`text-sm ${isDark ? "text-gray-400" : "text-black"} `}>View All News ›</button>
            </div>
            <div className="space-y-4">
              {newsItems.map((news, index) => (
                <a href={news.href} key={index} className="flex" >
                  <div className={`text-sm ${isDark ? "text-gray-300 hover:text-yellow-400" : "text-gray-700 hover:text-yellow-950"} cursor-pointer transition-colors`}>
                    {news.title}
                  </div>
                </a>
              ))}
            </div>
          </div> */}
        </div>

      </section >

      {/* section 2 */}
      < section className={`${isDark ? "bg-[#111827]" : "bg-white text-black"} pt-36 w-full flex flex-wrap justify-center items-center gap-20`} >
        {/* <div className="bg-[#1E2329] rounded-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <div className="flex gap-6">
              <button className="font-medium text-white">Popular</button>
              <button className="font-medium text-gray-500">New Listing</button>
            </div>
            <button className="text-sm text-gray-400">View All 350+ Coins ›</button>
          </div>

          <div className="space-y-6">
            {cryptoData.map((crypto) => (
              <div key={crypto.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={crypto.icon} alt={crypto.name} className="w-8 h-8" />
                  <div>
                    <span className="font-medium">{crypto.name}</span>
                    <span className="text-gray-500 ml-2">{crypto.fullName}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div>${crypto.price}</div>
                  <div className="text-red-500">{crypto.change}%</div>
                </div>
              </div>
            ))}
          </div>
        </div> */}



        <div className='flex flex-col gap-10 justify-center items-center '>
          <p className='text-5xl text-center  font-bold'> Trade on the go. Anywhere, <br /> anytime.</p>
          <div>
            <div className='flex justify-center items-center gap-3'>
              <div className=''><img src="./qrcode.png" alt="" /></div>

              <div className='hidden md:flex flex-col'>
                <p className='text-sm font-thin text-gray-500'>Scan to Download App</p>
                <p className='text-md  '>iOS and Android</p>
              </div>
            </div>
          </div>
          <div className='flex gap-10'>
            <div className='flex flex-col gap-1 p-4  rounded-lg hover:bg-gray-800 transition-colors'>
              <img className='w-14 h-14 object-contain' src="https://imgs.search.brave.com/VR4gIt2FgXK7RitVmVkdwI8GU1LDfWjK8eYuWQrXHyk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE2LzEw/L0FxdWEtdGhlbWVk/LWFwcGxlLWxvZ28t/NTAweDMxMy5wbmc" alt="" />
              <p>Macos</p>
            </div>
            <div className='flex flex-col gap-1  p-4  rounded-lg hover:bg-gray-800 transition-colors'>
              <img className='w-14 h-14 object-contain' src="https://imgs.search.brave.com/xL5-YcXo4PizHJAQqe7cARP8PgVrHtmrNdXOX6i_KCs/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9tYWls/bWV0ZW9yLmNvbS9s/b2dvcy9hc3NldHMv/UE5HL01pY3Jvc29m/dF9Mb2dvXzEyOHB4/LnBuZw" alt="" />
              <p>Windows</p>
            </div>
            <div className='flex flex-col gap-1 p-4  rounded-lg hover:bg-gray-800 transition-colors'>
              <img className='w-14 h-14 object-contain' src="https://imgs.search.brave.com/es91XeGf_tHLoaXckCj5manJ5Vfs9CWgRokrZ0_Uqlk/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE3LzAz/L0xJTlVYLUxPR08t/NDUzeDUwMC5wbmc" alt="" />
              Linux
            </div>
          </div>
        </div>
      </section >

      < div >
        <FAQAccordion />
      </div >

      {/* section 4 */}
      {/* < div className={`${isDark ? "bg-[#1e2329]" : "bg-white text-black"} w-full pt-12 pb-12 flex flex-col gap-6`} >
        <h1 className='text-center text-3xl'>Start earning today</h1>
        <button className='flex justify-center items-center bg-yellow-400 rounded-md w-44 m-auto h-12 text-black'>Sign Up Now</button>
      </div > */}
      {/* {section} */}
      < Footer />
      {isVisible && <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[98%] bg-[#0C111B] bg-opacity-90 rounded-lg p-4 text-white">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-2 right-2 text-gray-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <img
              src="/cookies.webp"
              alt="Cookie icon"
              className="w-10 h-10 rounded-full"
            />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm mb-1">
              We use cookies to ensure that we give you the best experience on our website.
            </p>
            <p className="text-sm text-blue-400">
              For more info read <span className="cursor-pointer hover:underline">Privacy Policy</span>
            </p>

            <div className="mt-3 flex space-x-3">
              <button
                onClick={() => setIsVisible(false)}
                className="px-8 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
              >
                I agree
              </button>

              <button
                onClick={() => setIsVisible(false)}
                className="px-6 py-1 bg-gray-800 text-white rounded hover:bg-gray-700 text-sm"
              >
                Decline
              </button>
            </div>
          </div>
        </div>
      </div>}
    </div >
  );
};

export default Home;
