import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface DeviceContextType {
  isPortrait: boolean;
  isDesktop: boolean;
}

const DeviceContext = createContext<DeviceContextType>({
  isPortrait: false,
  isDesktop: true,
});

export const DeviceProvider = ({ children }: { children: ReactNode }) => {
  const getDeviceState = () => {
    if (typeof window === "undefined") {
      return { isPortrait: false, isDesktop: true };
    }
    const portrait =
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(orientation: portrait)").matches &&
        window.innerWidth < 1024;

    return {
      isPortrait: portrait,
      isDesktop: !portrait && window.innerWidth >= 1024,
    };
  };

  const [device, setDevice] = useState<DeviceContextType>(getDeviceState);

  useEffect(() => {
    const handleChange = () => setDevice(getDeviceState());

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const orientationQuery = window.matchMedia("(orientation: portrait)");

    mobileQuery.addEventListener("change", handleChange);
    orientationQuery.addEventListener("change", handleChange);
    window.addEventListener("resize", handleChange);

    return () => {
      mobileQuery.removeEventListener("change", handleChange);
      orientationQuery.removeEventListener("change", handleChange);
      window.removeEventListener("resize", handleChange);
    };
  }, []);

  return (
    <DeviceContext.Provider value={device}>{children}</DeviceContext.Provider>
  );
};

export const useDevice = () => useContext(DeviceContext);