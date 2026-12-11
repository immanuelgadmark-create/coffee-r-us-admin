import { createContext, useContext } from "react";

export const CoffeeContext = createContext(null);

// Custom hook: components call useCoffee() instead of useContext(CoffeeContext).
export default function useCoffee() {
  const context = useContext(CoffeeContext);
  if (context === null) {
    throw new Error("useCoffee must be used inside <CoffeeProvider>");
  }
  return context;
}
