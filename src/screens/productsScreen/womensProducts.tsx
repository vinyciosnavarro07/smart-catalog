import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import axios from "axios";
import { useRouter } from "expo-router";
import ProductCard from "../../components/productsCards/productsCards";
import { styles } from "./styles";

export default function WomensProducts() {

  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);

  const categories = [
    "womens-bags",
    "womens-dresses",
    "womens-jewellery",
    "womens-shoes",
    "womens-watches"
  ];

  const getProducts = async () => {
    try {
      const requests = categories.map((category) =>
        axios.get(`https://dummyjson.com/products/category/${category}`)
      );
      const responses = await Promise.all(requests);
      const allProducts = responses.flatMap((r) => r.data.products);
      setProducts(allProducts);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={{ padding: 10 }}
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              router.push({ pathname: "/productsDetails", params: { id: item.id } })
            }
          />
        )}
      />
    </View>
  );

}