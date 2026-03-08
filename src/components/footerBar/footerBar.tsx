import { FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

export default function FooterBar() {
  const router = useRouter();

  return (
    <View style={styles.container}> 
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/products")}
      >
        <FontAwesome5 name="home" size={24} color="#333" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.replace("/settings")}>
        <FontAwesome5 name="cog" size={24} color="#333" />
      </TouchableOpacity>
    </View>
  );
}

