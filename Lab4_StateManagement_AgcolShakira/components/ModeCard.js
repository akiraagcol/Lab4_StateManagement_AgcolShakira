import React from "react";
import { View, Text } from "react-native";
import { styles } from "../styles/styles";

export default function ModeCard({ title, desc }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{desc}</Text>
    </View>
  );
}
