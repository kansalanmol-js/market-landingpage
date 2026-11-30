import Header from "../components/Header";
import MarqueeTicker from "../components/MarqueeTicker";
import Footer from "../components/Footer/Footer";

const Landing = () => {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-337.5 flex-col px-4 sm:px-6 lg:px-8">
      <Header />
      <MarqueeTicker />

      {/* Centered desktop 2-column / mobile 1-column main layout */}
      <main className="w-full flex-1 py-6">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_480px]">
          {/* Left Column: Market Tabs, Hero, Benefits, 3-Step Accordion, Zoom Card */}
          <div className="flex min-w-0 flex-col gap-6">
            <div className="surface-card p-6 text-sm text-(--muted)">
              Left column sections (Step 3)
            </div>
          </div>

          {/* Right Sticky Sidebar: VIP Status Checker, Help Card, Live Trades Preview */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-6">
            <div className="surface-card p-6 text-sm text-(--muted)">
              Right sticky sidebar (Step 4)
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;
