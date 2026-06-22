import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function ClubDetailsScreen({ route }) {
  const { club } = route.params;

  const openLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={["#667EEA", "#764BA2"]}
        style={styles.hero}
      >
        <Text style={styles.title}>{club.name}</Text>
        <Text style={styles.subtitle}>Campus Club Details</Text>
      </LinearGradient>

      <View style={styles.contentCard}>
        <Text style={styles.section}>About the Club</Text>
        <Text style={styles.desc}>{club.description}</Text>

        <Text style={styles.section}>Follow Us</Text>
        <TouchableOpacity
          style={[styles.linkCard, styles.telegramCard]}
          onPress={() => openLink(club.links.telegram)}
        >
          <Ionicons name="paper-plane" size={24} color="#fff" />
          <Text style={styles.linkText}>Telegram</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.linkCard, styles.linkedinCard]}
          onPress={() => openLink(club.links.linkedin)}
        >
          <Ionicons name="logo-linkedin" size={24} color="#fff" />
          <Text style={styles.linkText}>LinkedIn</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.linkCard, styles.youtubeCard]}
          onPress={() => openLink(club.links.youtube)}
        >
          <Ionicons name="logo-youtube" size={24} color="#fff" />
          <Text style={styles.linkText}>YouTube</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.linkCard, styles.tiktokCard]}
          onPress={() => openLink(club.links.tiktok)}
        >
          <Ionicons name="musical-notes" size={24} color="#fff" />
          <Text style={styles.linkText}>TikTok</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F5FF",
  },
  hero: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "white",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
  },
  contentCard: {
    backgroundColor: "white",
    borderRadius: 26,
    marginTop: -24,
    marginHorizontal: 18,
    padding: 24,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
  },
  section: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1A202C",
    marginBottom: 14,
  },
  desc: {
    fontSize: 15,
    color: "#4A5568",
    lineHeight: 24,
    marginBottom: 24,
  },
  linkCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 20,
    marginBottom: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  linkText: {
    marginLeft: 16,
    fontSize: 16,
    fontWeight: "700",
    color: "white",
  },
  telegramCard: {
    backgroundColor: "#0088CC",
  },
  linkedinCard: {
    backgroundColor: "#0A66C2",
  },
  youtubeCard: {
    backgroundColor: "#FF0000",
  },
  tiktokCard: {
    backgroundColor: "#010101",
  },
});