import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';


export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{
            headerShown: false
          }} />
        <Stack.Screen name="products" options={{ headerShown: false }} />
        <Stack.Screen name="productsDetails" options={{headerShown: true, title: ""}} />
        <Stack.Screen name="settings" options={{headerShown: false}} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}