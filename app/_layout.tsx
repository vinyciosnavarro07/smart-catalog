import { ThemeProvider, DefaultTheme } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import LogoutButton from "@/src/components/logoutButton/logoutButton";

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{
          headerRight: () => <LogoutButton />
        }}>
        <Stack.Screen name="index" options={{
            headerShown: false
          }} />
        <Stack.Screen name="products" options={{title: "Produtos"}} />
        <Stack.Screen name="productsDetails" options={{title: "Detalhes do Produto"}} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}