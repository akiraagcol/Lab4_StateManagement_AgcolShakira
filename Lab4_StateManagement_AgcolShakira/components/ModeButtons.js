import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { styles } from "../styles/styles";

export default function ModeButtons({ modes, currentMode, setCurrentMode }) {
  return (
    <View style={styles.buttonRow}>
      {Object.keys(modes).map((key) => (
        <TouchableOpacity
          key={key}
          style={[styles.btn, currentMode === key && styles.activeBtn]}
          onPress={() => setCurrentMode(key)}
        >
          <Text style={styles.btnText}>{key}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
