import { View, Text, Image, StyleSheet, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import { styles } from "./styles";

export default function ProductDetailsScreen() {

    const { id } = useLocalSearchParams();

    const [product, setProduct] = useState<any>(null);

    const getProduct = async () => {

        try {

            const response = await axios.get(
                `https://dummyjson.com/products/${id}`
            );

            setProduct(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {
        getProduct();
    }, []);

    if (!product) {
        return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
    }

    return (

        <View style={styles.container}>

            <Image
                source={{ uri: product.thumbnail }}
                style={styles.image}
            />

            <Text style={styles.title}>
                {product.title}
            </Text>

            <Text style={styles.description}>
                {product.description}
            </Text>

            <Text style={styles.price}>
                Preço: R$ {product.price}
            </Text>

            <Text style={styles.discount}>
                Desconto: {product.discountPercentage}%
            </Text>

            <Text style={styles.rating}>
                ⭐ Avaliação: {product.rating}
            </Text>

        </View>

    );

}