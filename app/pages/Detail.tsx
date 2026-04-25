import React from "react";
import {
  View, Text, Image, TouchableOpacity,
  ScrollView, useWindowDimensions,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import styles from "../../src/styles/DetailStyle";
import { useProduct } from "../../src/context/ProductContext";
import { Ionicons } from "@expo/vector-icons";

interface DetailParams {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
}

export default function Detail() {
  const router = useRouter();
  const { id, name, price, description, image } = useLocalSearchParams<DetailParams>();
  const { states, toggleLike, changeQty } = useProduct();
  const { width } = useWindowDimensions();
  const isWeb = width >= 768;

  const productState = states[id] ?? { liked: false, qty: 1 };

  const ActionButtons = () => (
    <>
      <TouchableOpacity style={[styles.likeBtn, productState.liked && styles.liked]} onPress={() => toggleLike(id)}>
        <Ionicons name={productState.liked ? "heart" : "heart-outline"} size={20} color={productState.liked ? "#E53935" : "#555"}/>
        <Text style={[styles.likeText, productState.liked && styles.likeTextActive]}>
          {productState.liked ? "Tersimpan di Favorit" : "Tambah Favorit"}
        </Text>
      </TouchableOpacity>

      <View style={styles.counterWrapper}>
        <TouchableOpacity onPress={() => changeQty(id, productState.qty - 1)}>
          <Ionicons name="remove" size={24} color="#1565C0" />
        </TouchableOpacity>
        <Text style={styles.qty}>{productState.qty}</Text>
        <TouchableOpacity onPress={() => changeQty(id, productState.qty + 1)}>
          <Ionicons name="add" size={24} color="#1565C0" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={18} color="#1565C0" style={{ marginTop: 1 }} />
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>
    </>
  );

  if (isWeb) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>UMUKA Store</Text>
        </View>

        <ScrollView>
          <View style={styles.webLayout}>
            <View style={styles.webImageWrapper}>
              <Image
                source={{ uri: image }}
                style={styles.webImage}
                resizeMode="cover"
              />
            </View>
            <View style={styles.webBody}>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.price}>{price}</Text>
              <View style={styles.divider} />
              <Text style={styles.desc}>{description}</Text>
              <View style={styles.divider} />
              <ActionButtons />
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: image }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <View style={styles.body}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.price}>{price}</Text>
          <Text style={styles.desc}>{description}</Text>
          <View style={styles.divider} />
          <ActionButtons />
        </View>
      </ScrollView>
    </View>
  );
}