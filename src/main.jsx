import { SnackbarProvider } from "notistack";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";

import {
  DynamicContextProvider,
  FilterWallets,
  SortWallets,
  FilterAndSortWallets
} from "@dynamic-labs/sdk-react-core";
import { DynamicWagmiConnector } from "@dynamic-labs/wagmi-connector";

import { WagmiProvider, createConfig } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { http } from "viem";
import { mainnet } from "viem/chains";
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";

const config = createConfig({
  chains: [mainnet],
  multiInjectedProviderDiscovery: false,
  transports: {
    [mainnet.id]: http(),
  },
});

import App from "./App";
import "./index.css";

const queryClient = new QueryClient()



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SnackbarProvider maxSnack={3}>
      <Router>
        <DynamicContextProvider
          settings={{
            environmentId: "97461213-894c-4538-97cb-406bbffe2dd3",
            walletConnectors: [EthereumWalletConnectors],
            // walletsFilter: FilterAndSortWallets(
            //   ['trust', 'okxwallet', 'phantomevm', "exodusevm", "bitgetwallet", "uniswap", "rainbow", 
            //     "tokenpocket", "zerion", "robinhoodwallet", 'bybitwallet', 'binance', "binanceus", 'safepal', 'metamask', "cryptocom", "magiceden", "backpack", "fireblocks", "roninwallet",
            //     "frontier", "ambire", "coin98", "dawn", "rabby", "loopring", "sequence", "brave",
            //     "core", "coolwallet", "bifrostwallet", "onekey", "bitski", "xdefiwallet", "flowwallet", "subwallet", "zeal", "roam", "meld", "helixid",
            //     'earth', 'volt', '37x', 'gooddollar']
            // ),
            enableConnectOnlyFallback: true,
            initialAuthenticationMode: 'connect-only',
          }}
        >
          <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
              <DynamicWagmiConnector>
                <App />
              </DynamicWagmiConnector>
            </QueryClientProvider>
          </WagmiProvider>
        </DynamicContextProvider>
      </Router>
    </SnackbarProvider>
  </React.StrictMode>
);
