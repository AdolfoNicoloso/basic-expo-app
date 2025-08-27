import { LinearGradient } from "expo-linear-gradient";
import {
    ArrowRight,
    BrainCircuit,
    HelpCircle,
    Layers,
    Zap,
} from "lucide-react-native";
import React from "react";
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

type Mode = {
  title: string;
  description: string;
  Icon: React.ComponentType<any>;
  gradient: [string, string];
  shadowColor: string;
};

const practiceModes: Mode[] = [
  {
    title: "Flashcards",
    description: "Quick recall for key terms.",
    Icon: Layers,
    gradient: ["#60A5FA", "#2563EB"], // blue-400 -> blue-600
    shadowColor: "rgba(96,165,250,0.35)",
  },
  {
    title: "Chapter Quizzes",
    description: "Test your knowledge by module.",
    Icon: HelpCircle,
    gradient: ["#34D399", "#059669"], // green-400 -> green-600
    shadowColor: "rgba(52,211,153,0.35)",
  },
  {
    title: "Adaptive Drill",
    description: "Focus on your weak areas.",
    Icon: BrainCircuit,
    gradient: ["#FB923C", "#EA580C"], // orange-400 -> orange-600
    shadowColor: "rgba(251,146,60,0.35)",
  },
  {
    title: "Timed Challenge",
    description: "Race against the clock.",
    Icon: Zap,
    gradient: ["#F87171", "#DC2626"], // red-400 -> red-600
    shadowColor: "rgba(248,113,113,0.35)",
  },
];

export default function PracticeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={{ paddingTop: 16, paddingBottom: 12 }}>
          <Text style={styles.title}>Practice</Text>
          <Text style={styles.subtitle}>Hone your skills for mastery.</Text>
        </View>

        {/* Mode cards */}
        <View style={{ gap: 12 }}>
          {practiceModes.map((mode) => (
            <LinearGradient
              key={mode.title}
              colors={mode.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.modeCard, { shadowColor: mode.shadowColor }]}
            >
              {/* Decorative big icon */}
              <mode.Icon
                size={96}
                color="rgba(255,255,255,0.15)"
                style={styles.bigIcon}
              />

              <View style={{ zIndex: 1 }}>
                <Text style={styles.modeTitle}>{mode.title}</Text>
                <Text style={styles.modeDesc}>{mode.description}</Text>

                <Pressable
                  style={({ pressed }) => [
                    styles.cta,
                    pressed && { backgroundColor: "rgba(255,255,255,0.35)" },
                  ]}
                  accessibilityRole="button"
                >
                  <Text style={styles.ctaText}>Start Practice</Text>
                  <ArrowRight size={16} color="#FFFFFF" style={{ marginLeft: 8 }} />
                </Pressable>
              </View>
            </LinearGradient>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 24 },
  title: { fontSize: 28, fontWeight: "800", color: "#111827", marginBottom: 6 },
  subtitle: { fontSize: 16, color: "#4B5563" },

  modeCard: {
    position: "relative",
    borderRadius: 24,
    padding: 20,
    overflow: "hidden",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  bigIcon: {
    position: "absolute",
    right: -12,
    bottom: -12,
  },
  modeTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "800", marginBottom: 6 },
  modeDesc: { color: "rgba(255,255,255,0.85)", marginBottom: 12 },
  cta: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  ctaText: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },
});