import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import axios from "axios";
import { useRouter } from "expo-router";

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

      const allProducts = responses.flatMap(
        (response) => response.data.products
      );

      setProducts(allProducts);

    } catch (error) {
      console.log(error);
    }

  };

  useEffect(() => {
    getProducts();
  }, []);

  return (

    <FlatList
      data={products}
      keyExtractor={(item:any) => item.id.toString()}
      renderItem={({item}:any) => (

        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/productsDetails",
              params: { id: item.id }
            })
          }
        >

          <Image
            source={{ uri: item.thumbnail }}
            style={styles.image}
          />

          <View>
            <Text style={styles.title}>{item.title}</Text>
            <Text>R$ {item.price}</Text>
            <Text>⭐ {item.rating}</Text>
            <Text>Marca: {item.brand}</Text>
          </View>

        </TouchableOpacity>

      )}
    />

  );

}

const styles = StyleSheet.create({
  card:{
    flexDirection:"row",
    padding:10,
    borderBottomWidth:1,
    alignItems:"center"
  },
  image:{
    width:80,
    height:80,
    marginRight:10
  },
  title:{
    fontWeight:"bold"
  }
});