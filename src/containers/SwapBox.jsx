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
            boxShadow: isDark ? "0px 0px 7px #E2E9F6" : "0px 0px 7px #333333",
            display: "flex",
            flexDirection: "column",
            bgcolor: isDark ? "" : "#f0f0f0",
            color: isDark ? "" : "black",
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
                  color: `${isDark ? theme.palette.text.primary + "!important" : "black"}`,
                },
              })}
            >
              <Tab label="Swap" sx={{ minWidth: 0 }} />
              {/* <Tab label="Limit" sx={{ minWidth: 0 }}  />
            <Tab label="P2P" sx={{ minWidth: 0 }}  /> */}
            </Tabs>

            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton size="small" onClick={() => {
                setQuantity(0.0)
              }}>
                <RefreshIcon className={`${isDark || "text-black"}`} fontSize="small" />
              </IconButton>

              {/* <IconButton size="small">
              <AddIcon fontSize="small" />
            </IconButton> */}

              <IconButton size="small" onClick={() => {
                setShowSlippage(true);
              }}>
                <DragHandleIcon className={`${isDark || "text-black"}`} fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>

          {/* Content */}
          <Stack spacing={1.5} sx={{ flex: 1, mb: 3 }} alignItems="center">
            <PriceBox style="background" maxButton type="from" />

            <IconButton
              onClick={switchTokens}
              sx={{
                border: "1px solid",
                borderColor: "#777777",
                height: 25,
                width: 25,
                mt: "-10px!important",
                mb: "-20px!important",
                bgcolor: isDark || "#aaaaaa",
                ":hover": {
                  bgcolor: isDark || '#888888',
                },
                boxShadow:
                  "0 0 4px rgba(71, 73, 79, .1), 0 1px 2px rgba(71, 73, 79, .25)",
              }}
            >
              <FlipCameraAndroidIcon
                sx={{ fontSize: 16, color: isDark ? "#ffffff" : "#000000" }}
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
                bgcolor: "primary.grey1",
                borderRadius: 3,
                py: 1.5,
                px: 1,
                width: "100%",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <InfoOutlinedIcon sx={{ fontSize: 15, mr: 0.5, color: isDark || "black" }} />
                <Box component="span" sx={{ color: isDark ? "text.primary" : "black", mr: 0.4 }}>
                  {quantity} {fromToken?.name} = {(Number(fromToken.price)*Number(quantity)/Number(toToken.price)).toFixed(5)} {toToken?.name}
                </Box>
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "flex", alignItems: "center", color: isDark || "black" }}
              >
                <LocalGasStationOutlinedIcon
                  sx={{ fontSize: 18, mr: 0.5, color: isDark ? "primary.main" : "black" }}
                />
                No fee Ξ
              </Typography>
            </Stack>
          </Stack>

          <SwapButton
            wallet
            sx={{ borderRadius: 2, height: 48, fontWeight: 500 }}
          />

          <div className={`rounded-xl p-3 mt-10 text-[15px] ${isDark ? `border-[2px] border-[#222222]` : `border-[2px] border-[#999999]`}`}>
            <div className="flex justify-between">
              <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"}`}>Route</p>
              <div className="flex">
                <img src="/bsc.png" className="w-7 my-auto" />&nbsp;
                <p className="my-auto bg-[#ffff00] bg-opacity-20 p-[1px] px-[3px] rounded-lg">Accurate</p>
                <div className="relative w-16 flex ml-2" ref={dropdownRef}>
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-left my-auto rounded-md shadow-sm flex items-center"
                  >
                    <p className={`my-auto ${isDark ? "text-[#aaaaaa]" : "text-[#222222]"}`}>{selected}</p>
                    <ChevronDown className={`w-4 h-4 my-auto flex transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className={`absolute w-full mt-1 ${isDark ? "bg-[#454545]" : "bg-white"} border border-gray-300 rounded-md shadow-lg z-10`}>
                      <ul className="py-1">
                        {timeOptions.map((time) => (
                          <li
                            key={time}
                            onClick={() => {
                              setSelected(time);
                              setIsOpen(false);
                            }}
                            className={`py-2 ${isDark ? "hover:bg-[#333333] text-gray-300 hover:text-white" : "hover:bg-[#999999] text-gray-700 hover:text-white"}  text-center cursor-pointer `}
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
            <hr className={`my-3 ${isDark ? `border-[1px] border-[#222222]` : `border-[1px] border-[#999999]`}`} />
            <div className="flex justify-between my-3">
              <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} text-[13px]`}>Minimum Received</p>
              <div className="flex">
                <p className=" text-[13px]">{(Number(fromToken.price)*Number(quantity)/Number(toToken.price)).toFixed(5)} {toToken?.name} (1%)</p>
                <Pencil className={`w-4 h-4 my-auto ml-1 flex}`} />
              </div>
            </div>
            <div className="flex justify-between my-3">
              <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} text-[13px]`}>Rate</p>
              <div className="flex">
                <p className=" text-[13px]">1 {fromToken?.name} ≈ {(Number(fromToken.price)/Number(toToken.price)).toFixed(5)} { toToken?.name }</p>
                <ArrowLeftRight className={`w-4 h-4 my-auto ml-1 flex`}/>
              </div>
            </div>
            <div className="flex justify-between my-3">
              <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222]"} text-[13px]`}>Network Fee</p>
              <div className="flex">
                <p>$0.0</p>
              </div>
            </div>
            <div className="flex justify-between my-3">
              <p className={`${isDark ? "text-[#aaaaaa]" : "text-[#222222] border-[#222222]"} border-b-[1px] border-dotted text-[13px]`}>Trading Fee</p>
              <div className="flex">
                <p>FREE</p>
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
            boxShadow: isDark ? "0px 0px 7px #E2E9F6" : "0px 0px 7px #333333",
            display: "flex",
            flexDirection: "column",
            bgcolor: isDark ? "" : "#f0f0f0",
            color: isDark ? "" : "black",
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
              }} >
                <ArrowLeft className={isDark || "text-black"} fontSize="small" />
              </IconButton>
              <p className="flex w-full text-center justify-center">Swap settings</p>
            </Stack>
          </Stack>

          {/* Content */}
          <div className="flex justify-between text-[15px]">
            <div className="flex my-auto">
              <IconButton size="small" >
                <Menu fontSize="small" className={isDark || "text-black"} />
              </IconButton>
              <p className="my-auto">Slippage tolerance</p>
            </div>
            <div className="flex my-auto">Auto</div>
          </div>

          <div className={`flex rounded-lg my-3 ${isDark ? "bg-[#333333]" : "bg-[#aaaaaa]"} p-1 max-w-md`}>
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedOption(option.value)}
                className={`
            flex-1 px-4 py-2 text-sm rounded-md transition-all duration-200
            ${selectedOption === option.value
                    ? isDark ? 'bg-[#111111] text-white shadow-sm' : 'bg-[#777777] text-white shadow-sm'
                    : isDark ? 'text-gray-300 hover:bg-[#222222]' : 'text-gray-800 hover:bg-[#666666]'
                  }
          `}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex justify-between my-5 text-[15px]">
            <div className="flex my-auto">
              <IconButton size="small" >
                <CircleOutlined className={isDark || "text-black"} fontSize="small" />
              </IconButton>
              <p className="my-auto">Custom tokens</p>
            </div>
            <div className="flex my-auto">0</div>
          </div>

          <div className="flex flex-col py-2 bg-[#555555] bg-opacity-40 justify-center rounded-lg">
            <img className="w-[70px] mx-auto my-3" src="/support/setting.png" />
            <p className="mx-auto text-[15px] my-1 text-[#eeeeee]">For extended settings</p>
            <p className="mx-auto text-[15px] my-1 text-[#338aee]">Open advanced mode</p>
          </div>

        </Paper>
      }
    </Container>
  );
};

export default SwapBox;
