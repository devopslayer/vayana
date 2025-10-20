import React from "react";
import { View, Text, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  header: {
    position: "absolute",
    top: 20,
    left: 38,
    right: 38,
    height: 50,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  logoBlock: {
    textAlign: "left",
  },
  logoText: {
    fontSize: 18,
    fontWeight: 700,
    color: "#0097A7",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  tagline: {
    fontSize: 8,
    color: "#6b6b6b",
    lineHeight: 1.2,
  },
});

export default function HeaderPDF() {
  return (
    <View style={styles.header}>
      <View style={styles.logoBlock}>
        <Text style={styles.logoText}>VAYANA</Text>
        <Text style={styles.tagline}>Redefining Travel.</Text>
      </View>
    </View>
  );
}
