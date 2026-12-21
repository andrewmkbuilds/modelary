import { createContext, useContext, useState } from "react";
import LaunchDialog from "@/components/site/LaunchDialog";

const LaunchContext = createContext({ openLaunch: () => {} });

export const useLaunch = () => useContext(LaunchContext);

export default function LaunchProvider({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <LaunchContext.Provider value={{ openLaunch: () => setOpen(true) }}>
      {children}
      <LaunchDialog open={open} onOpenChange={setOpen} />
    </LaunchContext.Provider>
  );
}