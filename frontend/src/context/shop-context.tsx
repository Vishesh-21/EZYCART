import { createContext } from "react";
import type { AllProductsType } from "../types/product-data";
import { products } from "../utils/product-data";

export const ShopContext = createContext({});

export const ShopContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const currency = "$";
  const delivery_fee = 10;
  const value: AllProductsType = { products, currency, delivery_fee };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};
