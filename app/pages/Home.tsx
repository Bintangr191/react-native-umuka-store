import {
  View,
  Text,
  FlatList,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";

import { products } from "../../src/data/Products";
import { Product } from "../../src/types/Product";
import ProductCard from "../../src/components/ProductCard";
import styles from "../../src/styles/HomeStyle";
import { useProduct } from "../../src/context/ProductContext";

export default function Home() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const numColumns = width < 500 ? 1 : width < 900 ? 2 : 3;

  return (
    <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>UMUKA Store</Text>
            <Text style={styles.subtitle}>Katalog Produk Multi-platform</Text>
        </View>

      <FlatList<Product>
        data={products}
        numColumns={numColumns}
        key={numColumns}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() =>
              router.push({
                pathname: "/pages/Detail",
                params: {
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  description: item.description,
                  image: item.image,
                },
              })
            }
          />
        )}
      />
    </View>
  );
}