import { Stack } from "expo-router";
import { ProductProvider } from "../src/context/ProductContext";

export default function Layout() {
  return (
    <ProductProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ProductProvider>
  );
}