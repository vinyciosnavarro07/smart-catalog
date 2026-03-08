import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { styles } from "./styles";

interface ProductCardProps {
  product: any;
  onPress: () => void;
}

export default function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />

      <View style={styles.divider} />

      <View style={styles.cardContent}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.description}>
          {product.description.length > 100
            ? product.description.slice(0, 100) + "..."
            : product.description}
        </Text>
        <Text style={styles.price}>R$ {product.price}</Text>
      </View>
    </TouchableOpacity>
  );
}