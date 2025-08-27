import { Clock, FileText, History, Target } from "lucide-react-native";
import React from "react";
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function TestScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={{ paddingTop: 16, paddingBottom: 12 }}>
          <Text style={styles.title}>Mock Exams</Text>
          <Text style={styles.subtitle}>
            Validate your knowledge for the real test.
          </Text>
        </View>

        {/* Main Mock Exam Card */}
        <View style={styles.mainExam}>
          <View style={styles.row}>
            <FileText size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.mainTitle}>Full PPL Mock Exam</Text>
          </View>
          <Text style={styles.mainDesc}>
            A comprehensive test designed to simulate the official exam. Includes
            60 questions across all topics.
          </Text>

          <View style={[styles.row, { marginBottom: 16 }]}>
            <Clock size={16} color="#DDD6FE" style={{ marginRight: 6 }} />
            <Text style={styles.mainLimit}>90 minute time limit</Text>
          </View>

          <Pressable style={styles.beginBtn}>
            <Text style={styles.beginBtnText}>Begin Full Exam</Text>
          </Pressable>
        </View>

        {/* Mini & Topic Tests */}
        <View style={styles.grid}>
          <View style={styles.smallCard}>
            <Target size={32} color="#8B5CF6" style={{ marginBottom: 8 }} />
            <Text style={styles.smallTitle}>Mini-Test</Text>
            <Text style={styles.smallDesc}>15 questions</Text>
            <Pressable style={styles.outlineBtn}>
              <Text style={styles.outlineBtnText}>Start</Text>
            </Pressable>
          </View>

          <View style={styles.smallCard}>
            <Target size={32} color="#8B5CF6" style={{ marginBottom: 8 }} />
            <Text style={styles.smallTitle}>Topic Test</Text>
            <Text style={styles.smallDesc}>Focus on one area</Text>
            <Pressable style={styles.outlineBtn}>
              <Text style={styles.outlineBtnText}>Select Topic</Text>
            </Pressable>
          </View>
        </View>

        {/* Test History */}
        <View style={styles.historyCard}>
          <View style={styles.row}>
            <History size={18} color="#7C3AED" style={{ marginRight: 8 }} />
            <Text style={styles.historyTitle}>Recent Scores</Text>
          </View>

          <View style={{ gap: 12 }}>
            <View style={styles.historyRow}>
              <View>
                <Text style={styles.historyItemTitle}>Full Mock Exam</Text>
                <Text style={styles.historyItemSub}>Completed yesterday</Text>
              </View>
              <Text style={[styles.score, { color: "#16A34A" }]}>92%</Text>
            </View>

            <View style={styles.historyRow}>
              <View>
                <Text style={styles.historyItemTitle}>Weather Topic Test</Text>
                <Text style={styles.historyItemSub}>Completed 3 days ago</Text>
              </View>
              <Text style={[styles.score, { color: "#D97706" }]}>78%</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 24 },

  // Header
  title: { fontSize: 28, fontWeight: "800", color: "#111827", marginBottom: 6 },
  subtitle: { fontSize: 16, color: "#4B5563" },

  // Main exam card
  mainExam: {
    backgroundColor: "#7C3AED",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#C4B5FD",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  row: { flexDirection: "row", alignItems: "center" },
  mainTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },
  mainDesc: { color: "#DDD6FE", marginVertical: 12 },
  mainLimit: { color: "#DDD6FE", fontSize: 14 },
  beginBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  beginBtnText: {
    color: "#7C3AED",
    fontWeight: "800",
    fontSize: 16,
  },

  // Grid
  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    gap: 12,
  },
  smallCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  smallTitle: { fontSize: 15, fontWeight: "700", color: "#1F2937", marginBottom: 2 },
  smallDesc: { fontSize: 12, color: "#6B7280", marginBottom: 8 },
  outlineBtn: {
    width: "100%",
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#DDD6FE",
    alignItems: "center",
    justifyContent: "center",
  },
  outlineBtnText: { color: "#7C3AED", fontWeight: "600", fontSize: 14 },

  // History
  historyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  historyTitle: { fontSize: 16, fontWeight: "800", color: "#111827" },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 12,
  },
  historyItemTitle: { fontWeight: "600", fontSize: 15, color: "#1F2937" },
  historyItemSub: { fontSize: 13, color: "#6B7280" },
  score: { fontSize: 18, fontWeight: "800" },
});
