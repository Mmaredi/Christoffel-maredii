import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { useColorScheme } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerTitleAlign: "center" }}>
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="chef" options={{ title: "Chef Menu" }} />
        <Stack.Screen name="guest-menu" options={{ title: "Guest Menu" }} />
        <Stack.Screen name="order" options={{ title: "Place Order" }} />
        <Stack.Screen
          name="confirmation"
          options={{ title: "Order Confirmation", headerShown: false }}
        />
      </Stack>
    </ThemeProvider>
  );
}