import AddIcon from "@mui/icons-material/Add";
import DragHandleIcon from "@mui/icons-material/DragHandle";
import { ArrowLeft, Menu, CircleOutlined } from "@mui/icons-material";
import FlipCameraAndroidIcon from "@mui/icons-material/FlipCameraAndroid";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import { ChevronDown, Pencil, ArrowLeftRight} from 'lucide-react';

import {
  Box,
  Button,
  Container,
  IconButton,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import React, { useState, useRef, useEffect } from "react";
import ConnectButton from "../components/Buttons/ConnectButton";
import PriceBox from "../components/PriceBox";
import { useSwapContext } from "../context/SwapContext";
import SwapButton from "../components/Buttons/SwapButton";

const options = [
  { label: 'Auto', value: 'Auto' },
  { label: '0.1%', value: '0.1' },
  { label: '0.5%', value: '0.5' },
  { label: '1%', value: '1' },
  { label: 'Custom', value: 'Custom' }
];

const SwapBox = () => {
  const {
    address,
    switchTokens,
    quote,
    getQuote,
    quantity,
    fromToken,
    swapTokens,
    hasAllowance,
    setQuantity,
    toToken,
    isDark
  } = useSwapContext();

  const [tabValue, setTabValue] = useState(0);
  const [showSlippage, setShowSlippage] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Auto');

  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('1 min');
  const dropdownRef = useRef(null);

  const timeOptions = [
    '1 min',
    '2 min',
    '3 min',
    '4 min',
    '5 min',
    '6 min',
    '7 min'
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Container
      maxWidth="xs"
      sx={{ maxWidth: "480px!important", position: "relative" }}
    >
      {!showSlippage ?
        <Paper
          elevation={0}
          sx={{
            minHeight: 400,
            width: "100%",
            borderRadius: 5,
            pt: 1,
            pb: 2,
            px: 2,
            boxShadow: isDark ? "0px 0px 7px rgba(255, 193, 7, 0.3)" : "0px 0px 7px #333333",
            display: "flex",
            flexDirection: "column",
            bgcolor: isDark ? "rgba(26, 35, 51, 0.95)" : "#f0f0f0",
            color: isDark ? "" : "black",
            border: isDark ? "1px solid rgba(255, 193, 7, 0.2)" : "1px solid #e0e0e0",
          }}
        >
          {/* Tabs */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            justifyContent="space-between"
          >
            <Tabs
              value={tabValue}
              indicatorColor="transparent"
              sx={(theme) => ({
                "& .Mui-selected": {
                  color: `${isDark ? "#ffc107" + "!important" : "black"}`,
                },
                "& .MuiTab-root": {
                  color: isDark ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.7)",
                  "&:hover": {
                    color: isDark ? "#ffc107" : "black",
                  },
                },
              })}
            >
                             <Tab label="Swap" sx={{ minWidth: 0, fontFamily: "'Rajdhani', 'Orbitron', sans-serif" }} />
              {/* <Tab label="Limit" sx={{ minWidth: 0 }}  />
            <Tab label="P2P" sx={{ minWidth: 0 }}  /> */}
            </Tabs>

            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton size="small" onClick={() => {
                setQuantity(0.0)
              }}
              sx={{
                color: isDark ? "#ffc107" : "#333",
                "&:hover": {
                  backgroundColor: isDark ? "rgba(255, 193, 7, 0.1)" : "rgba(0, 0, 0, 0.1)",
                },
              }}>
                <RefreshIcon fontSize="small" />
              </IconButton>

              {/* <IconButton size="small">
              <AddIcon fontSize="small" />
            </IconButton> */}

              <IconButton size="small" onClick={() => {
                setShowSlippage(true);
              }}
              sx={{
                color: isDark ? "#ffc107" : "#333",
                "&:hover": {
                  backgroundColor: isDark ? "rgba(255, 193, 7, 0.1)" : "rgba(0, 0, 0, 0.1)",
                },
              }}>
                <DragHandleIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>

          {/* Content */}
          <Stack spacing={1.5} sx={{ flex: 1, mb: 3 }} alignItems="center">
            <PriceBox style="background" maxButton type="from" />

            <IconButton
              onClick={switchTokens}
              sx={{
                border: "2px solid",
                borderColor: isDark ? "#ffc107" : "#333",
                height: 30,
                width: 30,
                mt: "-10px!important",
                mb: "-20px!important",
                bgcolor: isDark ? "rgba(255, 193, 7, 0.1)" : "#f5f5f5",
                ":hover": {
                  bgcolor: isDark ? "rgba(255, 193, 7, 0.2)" : "#e0e0e0",
                  transform: "scale(1.1)",
                },
                transition: "all 0.2s ease-in-out",
                boxShadow:
                  "0 0 8px rgba(255, 193, 7, 0.3), 0 2px 4px rgba(0, 0, 0, 0.1)",
              }}
            >
              <FlipCameraAndroidIcon
                sx={{ fontSize: 18, color: isDark ? "#ffc107" : "#333" }}
              />
            </IconButton>

            <PriceBox style="border" type="to" />

            {/* Fees */}
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              flexWrap="wrap"
              spacing={1}
              sx={{
                bgcolor: isDark ? "rgba(255, 193, 7, 0.05)" : "rgba(0, 0, 0, 0.05)",
                borderRadius: 3,
                py: 1.5,
                px: 1,
                width: "100%",
                border: isDark ? "1px solid rgba(255, 193, 7, 0.1)" : "1px solid rgba(0, 0, 0, 0.1)",
              }}
            >
              <Typography
                variant="caption"
                sx={{ 
                  display: "flex", 
                  alignItems: "center",
                  color: isDark ? "rgba(255, 255, 255, 0.8)" : "rgba(0, 0, 0, 0.8)"
                }}
              >
                <InfoOutlinedIcon sx={{ fontSize: 15, mr: 0.5, color: isDark ? "#ffc107" : "#333" }} />
                <Box component="span" sx={{ color: isDark ? "#ffffff" : "#000000", mr: 0.4 }}>
                  {quantity} {fromToken?.name} = {(Number(fromToken.price)*Number(quantity)/Number(toToken.price)).toFixed(5)} {toToken?.name}
                </Box>
              </Typography>

              <Typography
                variant="caption"
                sx={{ 
                  display: "flex", 
                  alignItems: "center", 
                  color: isDark ? "rgba(255, 255, 255, 0.8)" : "rgba(0, 0, 0, 0.8)" 
                }}
              >
                <LocalGasStationOutlinedIcon
                  sx={{ fontSize: 18, mr: 0.5, color: isDark ? "#ffc107" : "#333" }}
                />
                No fee Ξ
              </Typography>
            </Stack>
          </Stack>

          <SwapButton
            wallet
            sx={{ 
              borderRadius: 2, 
              height: 48, 
              fontWeight: 500,
              background: isDark ? "linear-gradient(45deg, #ffc107, #ff8f00)" : "linear-gradient(45deg, #333, #666)",
              color: isDark ? "#000" : "#fff",
              "&:hover": {
                background: isDark ? "linear-gradient(45deg, #ff8f00, #ff6f00)" : "linear-gradient(45deg, #222, #555)",
                transform: "translateY(-1px)",
                boxShadow: "0 4px 12px rgba(255, 193, 7, 0.3)",
              },
              transition: "all 0.2s ease-in-out",
            }}
          />

          <div className={`rounded-xl p-3 mt-10 text-[15px] ${isDark ? `border-[2px] border-[#ffc107] bg-[#1a2333]/80` : `border-[2px] border-[#333] bg-[#f5f5f5]`}`}>
            <div className="flex justify-between">
                             <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} font-crypto`}>Route</p>
              <div className="flex">
                <img src="/bsc.png" className="w-7 my-auto" />&nbsp;
                <p className="my-auto bg-gradient-to-r from-yellow-500 to-orange-500 text-black p-[1px] px-[3px] rounded-lg font-medium">Accurate</p>
                <div className="relative w-16 flex ml-2" ref={dropdownRef}>
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-left my-auto rounded-md shadow-sm flex items-center"
                  >
                                         <p className={`my-auto ${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} font-crypto`}>{selected}</p>
                    <ChevronDown className={`w-4 h-4 my-auto flex transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className={`absolute w-full mt-1 ${isDark ? "bg-[#1a2333] border-[#ffc107]" : "bg-white border-[#333]"} border rounded-md shadow-lg z-10`}>
                      <ul className="py-1">
                        {timeOptions.map((time) => (
                          <li
                            key={time}
                            onClick={() => {
                              setSelected(time);
                              setIsOpen(false);
                            }}
                            className={`py-2 ${isDark ? "hover:bg-[#ffc107]/10 text-gray-300 hover:text-[#ffc107]" : "hover:bg-[#333]/10 text-gray-700 hover:text-[#333]"}  text-center cursor-pointer transition-colors`}
                          >
                            {time}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <hr className={`my-3 ${isDark ? `border-[1px] border-[#ffc107]/30` : `border-[1px] border-[#333]/30`}`} />
            <div className="flex justify-between my-3">
                             <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} text-[13px] font-crypto`}>Minimum Received</p>
              <div className="flex">
                                 <p className=" text-[13px] font-crypto">{(Number(fromToken.price)*Number(quantity)/Number(toToken.price)).toFixed(5)} {toToken?.name} (1%)</p>
                <Pencil className={`w-4 h-4 my-auto ml-1 flex}`} />
              </div>
            </div>
            <div className="flex justify-between my-3">
                             <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} text-[13px] font-crypto`}>Rate</p>
              <div className="flex">
                                 <p className=" text-[13px] font-crypto">1 {fromToken?.name} ≈ {(Number(fromToken.price)/Number(toToken.price)).toFixed(5)} { toToken?.name }</p>
                <ArrowLeftRight className={`w-4 h-4 my-auto ml-1 flex`}/>
              </div>
            </div>
            <div className="flex justify-between my-3">
                             <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} text-[13px] font-crypto`}>Network Fee</p>
              <div className="flex">
                                 <p className="font-crypto">$0.0</p>
              </div>
            </div>
            <div className="flex justify-between my-3">
                             <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} border-b-[1px] border-dotted text-[13px] font-crypto`}>Trading Fee</p>
              <div className="flex">
                                 <p className="font-crypto">FREE</p>
              </div>
            </div>   
          </div>
        </Paper>
        :
        <Paper
          elevation={0}
          sx={{
            minHeight: 400,
            width: "100%",
            borderRadius: 5,
            pt: 1,
            pb: 2,
            px: 2,
            boxShadow: isDark ? "0px 0px 7px rgba(255, 193, 7, 0.3)" : "0px 0px 7px #333333",
            display: "flex",
            flexDirection: "column",
            bgcolor: isDark ? "rgba(26, 35, 51, 0.95)" : "#f0f0f0",
            color: isDark ? "" : "black",
            border: isDark ? "1px solid rgba(255, 193, 7, 0.2)" : "1px solid #e0e0e0",
          }}
        >
          {/* Tabs */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            justifyContent="space-between"
            className="my-3"
          >
            <Stack direction="row" spacing={1} className="w-full" alignItems="center">
              <IconButton size="small" onClick={() => {
                setShowSlippage(false);
              }}
              sx={{
                color: isDark ? "#ffc107" : "#333",
                "&:hover": {
                  backgroundColor: isDark ? "rgba(255, 193, 7, 0.1)" : "rgba(0, 0, 0, 0.1)",
                },
              }}>
                <ArrowLeft fontSize="small" />
              </IconButton>
                             <p className="flex w-full text-center justify-center font-crypto">Swap settings</p>
            </Stack>
          </Stack>

          {/* Content */}
          <div className="flex justify-between text-[15px]">
            <div className="flex my-auto">
              <IconButton size="small"
              sx={{
                color: isDark ? "#ffc107" : "#333",
                "&:hover": {
                  backgroundColor: isDark ? "rgba(255, 193, 7, 0.1)" : "rgba(0, 0, 0, 0.1)",
                },
              }}>
                <Menu fontSize="small" />
              </IconButton>
                             <p className="my-auto font-crypto">Slippage tolerance</p>
            </div>
                         <div className="flex my-auto font-crypto">Auto</div>
          </div>

          <div className={`flex rounded-lg my-3 ${isDark ? "bg-[#1a2333] border border-[#ffc107]/20" : "bg-[#f5f5f5] border border-[#333]/20"} p-1 max-w-md`}>
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedOption(option.value)}
                className={`
            flex-1 px-4 py-2 text-sm rounded-md transition-all duration-200
            ${selectedOption === option.value
                    ? isDark ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-black shadow-sm' : 'bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-sm'
                    : isDark ? 'text-gray-300 hover:bg-[#ffc107]/10 hover:text-[#ffc107]' : 'text-gray-800 hover:bg-[#333]/10 hover:text-[#333]'
                  }
          `}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex justify-between my-5 text-[15px]">
            <div className="flex my-auto">
              <IconButton size="small"
              sx={{
                color: isDark ? "#ffc107" : "#333",
                "&:hover": {
                  backgroundColor: isDark ? "rgba(255, 193, 7, 0.1)" : "rgba(0, 0, 0, 0.1)",
                },
              }}>
                <CircleOutlined fontSize="small" />
              </IconButton>
                             <p className="my-auto font-crypto">Custom tokens</p>
            </div>
                         <div className="flex my-auto font-crypto">0</div>
          </div>

          <div className={`flex flex-col py-2 ${isDark ? "bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-[#ffc107]/20" : "bg-gradient-to-r from-gray-500/10 to-gray-600/10 border border-[#333]/20"} justify-center rounded-lg`}>
            <img className="w-[70px] mx-auto my-3" src="/support/setting.png" />
                         <p className="mx-auto text-[15px] my-1 text-[#eeeeee] font-crypto">For extended settings</p>
             <p className="mx-auto text-[15px] my-1 text-[#ffc107] font-crypto">Open advanced mode</p>
          </div>

        </Paper>
      }
    </Container>
  );
};

export default SwapBox;
