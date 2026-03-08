import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { useState } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from '@expo/vector-icons'; // ícone padrão

export default function LoginScreen() {

  const router = useRouter();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // controla visibilidade da senha
  const [errors, setErrors] = useState<{ userName?: boolean; password?: boolean }>({});

  const handleLogin = async () => {
    let newErrors: { userName?: boolean; password?: boolean } = {};
    if (!userName) newErrors.userName = true;
    if (!password) newErrors.password = true;
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const user = { userName };
    await AsyncStorage.setItem("user", JSON.stringify(user));
    router.replace("/products");
  };

  return (
    <View style={styles.container}>

      <View style={styles.halfBlue} />
      <View style={styles.halfWhite} />

      <View style={styles.welcomeContainer}>
        <Text style={styles.title}>Bem-vindo de volta!</Text>
        <Text style={styles.subtitle}>Insira seus dados para entrar na sua conta.</Text>
      </View>

      <View style={styles.loginCard}>

        {/* Username */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Username</Text>
          <TextInput
            style={[styles.input, errors.userName && styles.inputError]}
            value={userName}
            onChangeText={setUserName}
            autoCapitalize="none"
          />
          {errors.userName && (
            <View style={styles.errorContainer}>
              <MaterialIcons name="error-outline" size={16} color="red" />
              <Text style={styles.errorText}>Campo obrigatório</Text>
            </View>
          )}
        </View>

        {/* Password */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Senha</Text>
          <View style={{ position: "relative" }}>
            <TextInput
              style={[styles.input, errors.password && styles.inputError]}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              <MaterialIcons
                name={showPassword ? "visibility" : "visibility-off"}
                size={24}
                color="#555"
              />
            </TouchableOpacity>
          </View>
          {errors.password && (
            <View style={styles.errorContainer}>
              <MaterialIcons name="error-outline" size={16} color="red" />
              <Text style={styles.errorText}>Campo obrigatório</Text>
            </View>
          )}
        </View>

        <TouchableOpacity onPress={handleLogin} style={styles.button}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}