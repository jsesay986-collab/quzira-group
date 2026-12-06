"use client";

import Script from "next/script";

declare global {
  interface Window {
    chatwootSDK?: {
      run: (options: { websiteToken: string; baseUrl: string }) => void;
    };
  }
}

const BASE_URL = "https://app.chatwoot.com";
const WEBSITE_TOKEN = "4Xqw67eyfhTXMPYVf4Vwqo2U";

export default function ChatwootWidget() {
  return (
    <Script
      id="chatwoot-sdk"
      src={`${BASE_URL}/packs/js/sdk.js`}
      strategy="afterInteractive"
      onLoad={() => {
        if (!window.chatwootSDK) {
          console.error("Chatwoot SDK loaded without exposing chatwootSDK.");
          return;
        }

        window.chatwootSDK.run({
          websiteToken: WEBSITE_TOKEN,
          baseUrl: BASE_URL,
        });
      }}
      onError={(error) => {
        console.error("Chatwoot SDK failed to load:", error);
      }}
    />
  );
}
