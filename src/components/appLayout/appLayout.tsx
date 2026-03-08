import React from "react";
import { View, StyleSheet } from "react-native";
import FooterBar from "@/src/components/footerBar/footerBar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <View style={styles.container}>
      {children}
      <FooterBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});