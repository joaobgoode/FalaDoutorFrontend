"use client";

import { createContext, useContext, useState } from "react";
import { MenuState } from "@/types/Menu";

type MenuContextType = {
  currentState: MenuState;
  setCurrentState: React.Dispatch<React.SetStateAction<MenuState>>;
};

const MenuContext = createContext<MenuContextType | null>(null);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [currentState, setCurrentState] = useState<MenuState>(MenuState.HOME);

  return (
    <MenuContext.Provider value={{ currentState, setCurrentState }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) {
    throw new Error("useMenu must be used inside <MenuProvider>");
  }
  return ctx;
}
