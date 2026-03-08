import { Button, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";


export default function LogoutButton() {

  const router = useRouter();

  const handleLogout = async () => {

    await AsyncStorage.removeItem("user");

    router.replace("/");

  };

  return (
    <View style={{ marginRight: 10 }}>
      <Button
        title="Sair"
        onPress={handleLogout}
      />
    </View>
  );

}