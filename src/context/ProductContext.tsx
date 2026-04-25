// src/context/ProductContext.tsx
import React, { createContext, useContext, useState } from "react";

type ProductState = {
  liked: boolean;
  qty: number;
};

type ContextType = {
  states: Record<string, ProductState>;
  toggleLike: (id: string) => void;
  changeQty: (id: string, value: number) => void;
  initProduct: (id: string) => void;
};

const ProductContext = createContext<ContextType | null>(null);

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
  const [states, setStates] = useState<Record<string, ProductState>>({});

  const initProduct = (id: string) => {
    setStates((prev) => {
      if (prev[id]) return prev;
      return {
        ...prev,
        [id]: { liked: false, qty: 1 },
      };
    });
  };

  const toggleLike = (id: string) => {
    setStates((prev) => ({
      ...prev,
      [id]: {
        liked: !prev[id]?.liked,
        qty: prev[id]?.qty ?? 1,
      },
    }));
  };

  const changeQty = (id: string, value: number) => {
    setStates((prev) => ({
      ...prev,
      [id]: {
        liked: prev[id]?.liked ?? false,
        qty: Math.max(1, value),
      },
    }));
  };

  return (
    <ProductContext.Provider
      value={{ states, toggleLike, changeQty, initProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) {
    throw new Error("useProduct must be used inside ProductProvider");
  }
  return ctx;
};