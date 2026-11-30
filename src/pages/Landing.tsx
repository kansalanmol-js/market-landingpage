import { useState } from "react";
import Header from "../components/Header";
import MarqueeTicker from "../components/MarqueeTicker";
import MarketTabs, { type MarketType } from "../components/MarketTabs";
import Footer from "../components/Footer";
import ForexSection from "../components/markets/ForexSection";
import CryptoSection from "../components/markets/CryptoSection";
import IndianMarketSection from "../components/markets/IndianMarketSection";
import PropFirmSection from "../components/markets/PropFirmSection";
import VipStatusCard from "../components/sidebar/VipStatusCard";
import HelpCard from "../components/sidebar/HelpCard";
import LiveTradesCard from "../components/sidebar/LiveTradesCard";
import PropFirmInfo from "../components/sidebar/PropFirmInfo";

function renderMainContent(market: MarketType) {
  switch (market) {
    case "FOREX":
      return <ForexSection />;
    case "CRYPTO":
      return <CryptoSection />;
    case "INDIAN MARKET":
      return <IndianMarketSection />;
    case "PROP FIRM":
      return <PropFirmSection />;
  }
}

function renderSidebar(market: MarketType) {
  switch (market) {
    case "FOREX":
      return (
        <>
          <VipStatusCard market="FOREX" />
          <HelpCard market="FOREX" />
          <LiveTradesCard />
        </>
      );
    case "CRYPTO":
      return <HelpCard market="CRYPTO" />;
    case "INDIAN MARKET":
      return (
        <>
          <VipStatusCard market="INDIAN MARKET" />
          <HelpCard market="INDIAN MARKET" />
        </>
      );
    case "PROP FIRM":
      return (
        <>
          <HelpCard market="PROP FIRM" />
          <PropFirmInfo />
        </>
      );
  }
}

const Landing = () => {
  const [activeMarket, setActiveMarket] = useState<MarketType>("FOREX");

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-337.5 flex-col px-4 sm:px-6 lg:px-8">
      <Header />
      {/* <MarqueeTicker /> */}

      {/* <main className="w-full flex-1 py-6">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_480px]">
          <div className="flex min-w-0 flex-col gap-6">
            <MarketTabs active={activeMarket} onChange={setActiveMarket} />
            {renderMainContent(activeMarket)}
          </div>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-6">
            {renderSidebar(activeMarket)}
          </aside>
        </div>
      </main> */}

      {/* <Footer /> */}
    </div>
  );
};

export default Landing;
