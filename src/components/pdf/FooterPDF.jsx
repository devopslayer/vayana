import React from "react";
import { View, Text, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  footerContainer: {
    position: "absolute",
    bottom: 20,
    left: 40,
    right: 40,
    fontSize: 9,
    color: "#4A4A4A",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "flex-start",
    borderTopWidth: 0.8,
    borderTopColor: "#e0e0e0",
    paddingTop: 6,
  },
  column: {
    flex: 1,
    paddingHorizontal: 6,
  },
  leftColumn: {
    flex: 1.2,
    textAlign: "left",
  },
  centerColumn: {
    flex: 1,
    textAlign: "left",
  },
  rightColumn: {
    flex: 0.5,
    textAlign: "left",
  },
  companyName: {
    fontSize: 10,
    fontWeight: 700,
    marginBottom: 2,
  },
  text: {
    lineHeight: 0.65,
  },
  logoText: {
    fontSize: 18,
    fontWeight: 700,
    color: "#0097A7",
  },
  tagline: {
    fontSize: 8,
    color: "#6b6b6b",
    lineHeight: 1.2,
  },
});

export default function FooterPDF() {
  return (
    <View style={styles.footerContainer}>
      <View style={[styles.column, styles.leftColumn]}>
        <Text style={styles.companyName}>Vayana Travel Pvt. Ltd.</Text>
        <Text style={styles.text}>
          Registered Office: Hd-109 Cinnabar Hills, Links Business Park,
          Karnataka, India.
        </Text>
      </View>

      <View style={[styles.column, styles.centerColumn]}>
        <Text style={styles.text}>
          <Text style={{ fontWeight: "bold" }}>Phone:</Text> +91-XXXXXXXXXX
        </Text>
        <Text style={styles.text}>
          <Text style={{ fontWeight: "bold" }}>Email ID:</Text> hello@vayana.com
        </Text>
        <Text style={styles.text}>
          <Text style={{ fontWeight: "bold" }}>CIN:</Text> XXXXXXXXXXXXXXX
        </Text>
      </View>

      <View style={[styles.column, styles.rightColumn]}>
        <Text style={styles.logoText}>VAYANA</Text>
        <Text style={styles.tagline}>Redefining Travel.</Text>
      </View>
    </View>
  );
}
