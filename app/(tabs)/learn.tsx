import {
    Book,
    CheckCircle,
    Lock,
    PlayCircle,
} from "lucide-react-native";
import React from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

type LessonStatus = "completed" | "inprogress" | "locked";

const modules = [
  {
    title: "Module 1: Principles of Flight",
    lessons: [
      { title: "Aircraft Parts & Functions", status: "completed" as LessonStatus },
      { title: "The Four Forces of Flight", status: "completed" as LessonStatus },
      { title: "Axes of Rotation & Control Surfaces", status: "completed" as LessonStatus },
    ],
  },
  {
    title: "Module 2: Aerodynamics",
    lessons: [
      { title: "Understanding Lift & Drag", status: "inprogress" as LessonStatus },
      { title: "Stalls and Spins", status: "locked" as LessonStatus },
      { title: "High-Lift Devices", status: "locked" as LessonStatus },
    ],
  },
  {
    title: "Module 3: Weather",
    lessons: [
      { title: "Atmospheric Conditions", status: "locked" as LessonStatus },
      { title: "Weather Charts & Forecasts", status: "locked" as LessonStatus },
      { title: "Aviation Weather Hazards", status: "locked" as LessonStatus },
    ],
  },
];

const getStatusIcon = (status: LessonStatus) => {
  switch (status) {
    case "completed":
      return <CheckCircle size={24} color="#22C55E" />;
    case "inprogress":
      return <PlayCircle size={24} color="#7C3AED" />;
    case "locked":
    default:
      return <Lock size={24} color="#9CA3AF" />;
  }
};

export default function LearnScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={{ paddingTop: 16, paddingBottom: 12 }}>
          <Text style={styles.title}>Learn</Text>
          <Text style={styles.subtitle}>Follow your flight plan to success.</Text>
        </View>

        {/* Modules */}
        <View style={{ gap: 16 }}>
          {modules.map((module, idx) => (
            <View key={idx} style={styles.card}>
              <View style={styles.cardHeader}>
                <Book size={18} color="#7C3AED" style={{ marginRight: 8 }} />
                <Text style={styles.cardHeaderText}>{module.title}</Text>
              </View>

              <View style={{ gap: 10 }}>
                {module.lessons.map((lesson, i) => {
                  const isInProgress = lesson.status === "inprogress";
                  const isLocked = lesson.status === "locked";
                  return (
                    <View
                      key={i}
                      style={[
                        styles.lessonRow,
                        isInProgress
                          ? { backgroundColor: "#F5F3FF", borderColor: "#DDD6FE", borderWidth: 1 }
                          : { backgroundColor: "#F9FAFB" },
                      ]}
                    >
                      <View style={{ marginRight: 12 }}>{getStatusIcon(lesson.status)}</View>
                      <Text
                        style={[
                          styles.lessonTitle,
                          isLocked ? { color: "#6B7280" } : { color: "#111827" },
                        ]}
                      >
                        {lesson.title}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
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
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  cardHeaderText: { fontSize: 16, fontWeight: "800", color: "#111827" },
  lessonRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
  },
  lessonTitle: { flex: 1, fontSize: 15, fontWeight: "600" },
});
