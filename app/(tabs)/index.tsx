import { LinearGradient } from "expo-linear-gradient";
import {
  Award,
  BarChart3,
  Megaphone,
  PlayCircle,
  Settings,
  User,
  X,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const progressData = [
  { subject: "Aero", score: 92 },
  { subject: "Weather", score: 78 },
  { subject: "Nav", score: 85 },
  { subject: "Regs", score: 95 },
  { subject: "Systems", score: 81 },
];

export default function HomeScreen() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 24 }}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Cockpit</Text>
            <Text style={styles.subtitle}>Welcome back, John!</Text>
          </View>

          <View style={styles.headerActions}>
            <Pressable style={styles.iconPill} accessibilityLabel="Profile">
              <User size={24} color="#4B5563" />
            </Pressable>
            <Pressable style={styles.iconPill} accessibilityLabel="Settings">
              <Settings size={24} color="#4B5563" />
            </Pressable>
          </View>
        </View>

        {/* Quick Resume */}
        <View style={styles.quickCard}>
          <View style={styles.quickHeader}>
            <Text style={styles.quickHeaderText}>Continue Learning</Text>
            <PlayCircle size={22} color="#FFFFFF" />
          </View>

          <Text style={styles.quickSub}>Module 2: Aerodynamics</Text>
          <Text style={styles.quickTitle}>Understanding Lift &amp; Drag</Text>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: "60%" }]} />
          </View>
          <Text style={styles.progressPercent}>60% Complete</Text>
        </View>

        {/* Progress Overview */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <BarChart3 size={18} color="#7C3AED" style={{ marginRight: 8 }} />
            <Text style={styles.cardHeaderText}>Progress Overview</Text>
          </View>

          <View style={styles.progressGrid}>
            {progressData.map((d) => (
              <View key={d.subject} style={styles.progressItem}>
                <Text style={styles.progressScore}>{d.score}%</Text>
                <View style={styles.miniTrack}>
                  <View
                    style={[styles.miniFill, { width: `${d.score}%` }]}
                  />
                </View>
                <Text style={styles.progressLabel}>{d.subject}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Daily Goal */}
        <View style={styles.card}>
          <View style={styles.goalHeaderRow}>
            <Text style={styles.goalTitle}>Daily Goal</Text>

            <View style={styles.streakPill}>
              <Award size={14} color="#B45309" style={{ marginRight: 6 }} />
              <Text style={styles.streakText}>5 Day Streak!</Text>
            </View>
          </View>

          <Text style={styles.goalDesc}>
            Complete 1 lesson and 1 practice quiz to keep your streak alive.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.outlineButton,
              pressed && { backgroundColor: "#F5F3FF" },
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.outlineButtonText}>Start Quiz</Text>
          </Pressable>
        </View>

        {/* Achievements */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Award size={18} color="#7C3AED" style={{ marginRight: 8 }} />
            <Text style={styles.cardHeaderText}>Achievements</Text>
          </View>

          <View style={styles.achievementsGrid}>
            <View style={styles.achievementItem}>
              <View style={[styles.badge, { backgroundColor: "#F59E0B" }]}>
                <Text style={styles.badgeEmoji}>✈️</Text>
              </View>
              <Text style={styles.achLabel}>First Flight</Text>
            </View>

            <View style={styles.achievementItem}>
              <View style={[styles.badge, { backgroundColor: "#3B82F6" }]}>
                <Text style={styles.badgeEmoji}>📚</Text>
              </View>
              <Text style={styles.achLabel}>Module 1</Text>
            </View>

            <View style={styles.achievementItem}>
              <View style={[styles.badge, { backgroundColor: "#22C55E" }]}>
                <Text style={styles.badgeEmoji}>✅</Text>
              </View>
              <Text style={styles.achLabel}>First Quiz</Text>
            </View>

            <View style={styles.achievementItem}>
              <View style={[styles.badge, { backgroundColor: "#D1D5DB" }]} />
              <Text style={[styles.achLabel, { color: "#9CA3AF" }]}>
                Locked
              </Text>
            </View>
          </View>
        </View>

        {/* Announcements */}
        {showAnnouncement && (
          <View style={{ position: "relative", marginBottom: 24 }}>
            <LinearGradient
              colors={["#1F2937", "#111827"]}
              style={styles.announce}
            >
              <Megaphone size={18} color="#A78BFA" style={styles.announceIcon} />
              <Text style={styles.announceText}>
                New mock exam questions for the 2024 syllabus are now available!
              </Text>

              <Pressable
                hitSlop={8}
                onPress={() => setShowAnnouncement(false)}
                style={styles.closeBtn}
                accessibilityLabel="Dismiss announcement"
              >
                <X size={16} color="#FFFFFF" />
              </Pressable>
            </LinearGradient>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const PURPLE_600 = "#7C3AED";
const PURPLE_500 = "#8B5CF6";
const PURPLE_100 = "#E9D5FF";
const GRAY_50 = "#F9FAFB";
const GRAY_100 = "#F3F4F6";
const GRAY_200 = "#E5E7EB";
const GRAY_400 = "#9CA3AF";
const GRAY_500 = "#6B7280";
const GRAY_800 = "#1F2937";
const WHITE = "#FFFFFF";
const AMBER_100 = "#FEF3C7";
const AMBER_600 = "#B45309";

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: WHITE },
  container: { flex: 1 },
  headerRow: {
    paddingTop: 8,
    paddingBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 28, fontWeight: "800", color: "#111827", marginBottom: 4 },
  subtitle: { fontSize: 16, color: "#4B5563" },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  iconPill: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: GRAY_100,
    alignItems: "center",
    justifyContent: "center",
  },

  // Quick card
  quickCard: {
    backgroundColor: PURPLE_600,
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    shadowColor: PURPLE_500,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  quickHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  quickHeaderText: { color: WHITE, fontWeight: "700", fontSize: 16 },
  quickSub: { color: "#DDD6FE", marginBottom: 4 },
  quickTitle: { color: WHITE, fontWeight: "800", fontSize: 18, marginBottom: 12 },
  progressTrack: {
    width: "100%",
    height: 8,
    borderRadius: 999,
    backgroundColor: PURPLE_500,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: 8,
    borderRadius: 999,
    backgroundColor: WHITE,
  },
  progressPercent: { color: "#DDD6FE", textAlign: "right", fontSize: 12 },

  // Generic card
  card: {
    backgroundColor: WHITE,
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: GRAY_100,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  cardHeaderText: { fontSize: 16, fontWeight: "800", color: "#111827" },

  // Progress overview grid
  progressGrid: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 8,
  },
  progressItem: { flex: 1, alignItems: "center", justifyContent: "flex-end" },
  progressScore: { fontSize: 13, fontWeight: "600", color: "#1F2937" },
  miniTrack: {
    width: "100%",
    height: 8,
    backgroundColor: PURPLE_100,
    borderRadius: 8,
    marginTop: 6,
    overflow: "hidden",
  },
  miniFill: { height: "100%", backgroundColor: PURPLE_500 },
  progressLabel: { marginTop: 6, fontSize: 12, color: GRAY_500 },

  // Daily goal
  goalHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  goalTitle: { fontSize: 18, fontWeight: "700", color: "#111827" },
  streakPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: AMBER_100,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  streakText: { fontSize: 13, fontWeight: "600", color: AMBER_600 },
  goalDesc: { color: "#4B5563", marginBottom: 14 },
  outlineButton: {
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDD6FE",
    alignItems: "center",
    justifyContent: "center",
  },
  outlineButtonText: { color: PURPLE_600, fontWeight: "700", fontSize: 16 },

  // Achievements
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "space-between",
  },
  achievementItem: { width: "22%", alignItems: "center" },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeEmoji: { fontSize: 22, color: WHITE },
  achLabel: { fontSize: 12, marginTop: 6, color: "#4B5563", textAlign: "center" },

  // Announcement
  announce: {
    borderRadius: 18,
    padding: 14,
    paddingRight: 40,
    minHeight: 56,
    justifyContent: "center",
  },
  announceIcon: { position: "absolute", top: 12, left: 12 },
  announceText: { color: WHITE, fontSize: 14, marginLeft: 28 },
  closeBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
});