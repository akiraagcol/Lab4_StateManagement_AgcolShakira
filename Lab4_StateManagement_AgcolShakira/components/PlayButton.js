import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { styles } from "../styles/styles";

export default function PlayButton({ isPlaying, setIsPlaying }) {
  return (
    <TouchableOpacity
      style={[styles.playBtn, { backgroundColor: "#FB6F92" }]}
      onPress={() => setIsPlaying(!isPlaying)}
    >
      <Text style={styles.playText}>
        {isPlaying ? "⏸ pause podcast" : "▶ play podcast"}
      </Text>
    </TouchableOpacity>
  );
}
