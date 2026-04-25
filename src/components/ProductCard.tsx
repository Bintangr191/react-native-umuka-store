import { View, Text, Image, TouchableOpacity } from "react-native";
import { Product } from "../types/Product";
import styles from "../styles/HomeStyle";

interface Props {
  item: Product;
  onPress: () => void;
}

export default function ProductCard({ item, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </TouchableOpacity>
  );
}