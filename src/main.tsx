import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Buffer } from "buffer";
import React from "react";
import ReactDOM from "react-dom/client";
import { useAccount, WagmiProvider } from "wagmi";

import { config } from "./wagmi.ts";

import Account from "./components/connect-wallet/Account.tsx";
import { WalletOptions } from "./components/connect-wallet/WalletOptions.tsx";
import "./index.css";

globalThis.Buffer = Buffer;

const queryClient = new QueryClient();

function ConnectWallet() {
  const { isConnected } = useAccount();
  if (isConnected) return <Account />;
  return <WalletOptions />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <ConnectWallet />
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>
);
