import Starfield from "./components/Starfield";
import { LanguageProvider } from "./context/LanguageContext";
import Landing from "./pages/Landing";

function App() {
  return (
    <LanguageProvider>
      <div className="cosmic-bg relative">
        {/* <Starfield /> */}
        <div className="relative z-10">
          <Landing />
        </div>
      </div>
    </LanguageProvider>
  );
}

export default App;
