import React, { useState } from "react";
import { View, Text } from "react-native";
import { styles } from "./styles/styles";
import { modes } from "./data/modes";
import ModeCard from "./components/ModeCard";
import ModeButtons from "./components/ModeButtons";
import PlayButton from "./components/PlayButton";

export default function App() {
  const [currentMode, setCurrentMode] = useState("focus");
  const [isPlaying, setIsPlaying] = useState(false);
  const mode = modes[currentMode];

  return (
    <View style={[styles.container, { backgroundColor: mode.color }]}>
      <Text style={styles.header}>🎧 podclass</Text>

      <ModeCard title={mode.title} desc={mode.desc} />

      <ModeButtons
        modes={modes}
        currentMode={currentMode}
        setCurrentMode={setCurrentMode}
      />

      <PlayButton isPlaying={isPlaying} setIsPlaying={setIsPlaying} />

      <Text style={styles.footer}>
        {isPlaying
          ? "now playing... stay inspired 💗"
          : "press play to start your study vibe 🎶"}
      </Text>
    </View>
  );
}
