import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  

} from "react-native";

import API from "./api";
import * as Location from "expo-location";
import { LinearGradient } from "expo-linear-gradient";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Ionicons } from "@expo/vector-icons";

import DiscussionsScreen from "./screens/DiscussionsScreen";
import DiscussionDetailsScreen from "./screens/DiscussionDetailsScreen";
import ClubDetailsScreen from "./screens/ClubDetailsScreen";
import { Linking } from "react-native";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import LogoutScreen from "./screens/LogoutScreen";
import SplashScreen from "./screens/SplashScreen";
import AboutScreen from "./screens/AboutScreen";
import ProfileScreen from "./screens/ProfileScreen";
import { createDrawerNavigator } from "@react-navigation/drawer";
import "react-native-gesture-handler";
//import MapView, { Marker } from "react-native-maps";
/* ================= NAV ================= */

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
/* ================= BACKEND URL ================= */
// 🔥 CHANGE THIS TO YOUR IP


/* ================= HOME ================= */

function HomeScreen({ navigation }) {
  return (
    <LinearGradient colors={["#F8FAFC", "#E0E7FF"]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.logo}>SmartHub</Text>

        <LinearGradient 
          colors={["#667EEA", "#764BA2"]} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <Text style={styles.heroTitle}>Welcome to SmartHub 🎓</Text>
          <Text style={styles.heroText}>
            SmartHub is a smart campus platform designed to improve student life.
            It provides navigation across campuses, real-time announcements,
            student clubs, library access, and discussion forums — all in one app.
          </Text>
        </LinearGradient>

        <Text style={styles.sectionTitle}>Explore Features</Text>

        <View style={styles.grid}>
          <TouchableOpacity 
            style={styles.gridCard}
            onPress={() => navigation.navigate("Navigation")}
          >
            <LinearGradient 
              colors={["#FF6B6B", "#EE5A6F"]}
              style={styles.gradientBox}
            >
              <Text style={styles.gridIcon}>📍</Text>
            </LinearGradient>
            <Text style={styles.gridText}>Navigation</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.gridCard}
            onPress={() => navigation.navigate("Announcements")}
          >
            <LinearGradient 
              colors={["#4ECDC4", "#44A08D"]}
              style={styles.gradientBox}
            >
              <Text style={styles.gridIcon}>📢</Text>
            </LinearGradient>
            <Text style={styles.gridText}>Announcements</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.gridCard}
            onPress={() => navigation.navigate("Clubs")}
          >
            <LinearGradient 
              colors={["#F093FB", "#F5576C"]}
              style={styles.gradientBox}
            >
              <Text style={styles.gridIcon}>👥</Text>
            </LinearGradient>
            <Text style={styles.gridText}>Clubs</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.gridCard}
            onPress={() => navigation.navigate("Library")}
          >
            <LinearGradient 
              colors={["#4FACFE", "#00F2FE"]}
              style={styles.gradientBox}
            >
              <Text style={styles.gridIcon}>📚</Text>
            </LinearGradient>
            <Text style={styles.gridText}>Library</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.gridCard}
            onPress={() => navigation.navigate("Discussions")}
          >
            <LinearGradient 
              colors={["#FA709A", "#FEE140"]}
              style={styles.gradientBox}
            >
              <Text style={styles.gridIcon}>💬</Text>
            </LinearGradient>
            <Text style={styles.gridText}>Discussions</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

/* ================= ANNOUNCEMENTS (BACKEND) ================= */

function AnnouncementScreen() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await API.get("/announcements");
      setAnnouncements(res.data);
    } catch (err) {
      console.log("Announcement error:", err);
    }
  };

  return (
    <LinearGradient colors={["#F8FAFC", "#E0E7FF"]} style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.screenTitle}>Announcements</Text>

        <FlatList
          data={announcements}
          keyExtractor={(item) => item._id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardText}>{item.desc}</Text>

              {item.category && (
                <View style={{ marginTop: 12, flexDirection: "row", alignItems: "center" }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: "#667EEA", marginRight: 8 }} />
                  <Text style={{ color: "#667EEA", fontWeight: "700", fontSize: 13 }}>
                    {item.category}
                  </Text>
                </View>
              )}

              {item.campus && (
                <View style={{ marginTop: 8, flexDirection: "row", alignItems: "center" }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: "#10B981", marginRight: 8 }} />
                  <Text style={{ color: "#10B981", fontWeight: "700", fontSize: 13 }}>
                    {item.campus}
                  </Text>
                </View>
              )}

              {item.fileUrl && (
                <TouchableOpacity
                  style={{
                    marginTop: 15,
                    backgroundColor: "#667EEA",
                    padding: 12,
                    borderRadius: 12,
                  }}
                  onPress={() => Linking.openURL(item.fileUrl)}
                >
                  <Text style={{ color: "white", textAlign: "center", fontWeight: "700", fontSize: 14 }}>
                    Open Attachment
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      </View>
    </LinearGradient>
  );
}

/* ================= CLUBS (BACKEND) ================= */

function ClubsScreen({ navigation }) {
  const [clubs, setClubs] = useState([]);

  useEffect(() => {
    fetchClubs();
  }, []);

  const fetchClubs = async () => {
    try {
      const res = await API.get("/clubs");
      console.log("CLUBS DATA:", res.data);
      setClubs(res.data);
    } catch (err) {
      console.log("Clubs error:", err);
    }
  };

  const gradients = [
    ["#667EEA", "#764BA2"],
    ["#F093FB", "#F5576C"],
    ["#4FACFE", "#00F2FE"],
    ["#FA709A", "#FEE140"],
    ["#FF6B6B", "#EE5A6F"],
    ["#4ECDC4", "#44A08D"],
  ];

  return (
    <LinearGradient colors={["#F8FAFC", "#E0E7FF"]} style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.screenTitle}>Student Clubs</Text>
        <Text style={{ color: "#718096", fontSize: 14, fontWeight: "600", marginBottom: 15, paddingHorizontal: 20 }}>
          {clubs.length} Clubs Available
        </Text>
        <FlatList
          data={clubs}
          keyExtractor={(item, index) => item._id || index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("ClubDetails", {
                  club: item,
                })
              }
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={gradients[index % gradients.length]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.clubCard}
              >
                <View style={{ width: 50, height: 50, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.3)", justifyContent: "center", alignItems: "center" }}>
                  <Ionicons name="people" size={28} color="white" />
                </View>
                <Text style={styles.clubText}>{item.name}</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        />
      </View>
    </LinearGradient>
  );
}

/* ================= LIBRARY (BOOKS BACKEND) ================= */

function LibraryScreen() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.log("Books error:", err);
    }
  };

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <LinearGradient colors={["#F8FAFC", "#E0E7FF"]} style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.screenTitle}>Library</Text>

        <TextInput
          placeholder="Search books..."
          placeholderTextColor="#A0AEC0"
          style={styles.input}
          value={search}
          onChangeText={setSearch}
        />

        <FlatList
          data={filteredBooks}
          keyExtractor={(item) => item._id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>

              {item.fileUrl && (
                <TouchableOpacity
                  onPress={() => Linking.openURL(item.fileUrl)}
                  style={{
                    marginTop: 12,
                    backgroundColor: "#667EEA",
                    padding: 12,
                    borderRadius: 12,
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      textAlign: "center",
                      fontWeight: "700",
                      fontSize: 14,
                    }}
                  >
                    📄 Open PDF
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      </View>
    </LinearGradient>
  );
}

/* ================= NAVIGATION SCREEN ================= */

function NavigationScreen() {
  const [location, setLocation] = useState(null);
  const [selectedCampus, setSelectedCampus] = useState("main");

  const campuses = {
    main: {
      name: "Main Campus",
      places: [
        { name: "J.F Kenedy Library", latitude: 9.047589937681112, longitude: 38.76038773233502 },
        { name: "Registration office", latitude: 9.044764199711206, longitude: 38.75809300931745 },
        { name: "Main cafe", latitude: 9.048108514387645, longitude: 38.75892548448052 },
        { name: "Law School", latitude: 9.045563049701672, longitude: 38.758462351644766 },
      ],
    },

    science: {
      name: "CNCS Campus",
      places: [
        { name: "Department of Chemistry", latitude: 9.03420590485834, longitude: 38.76598454268812 },
        { name: " GraduateLibrary", latitude: 9.033224539892132, longitude: 38.76622038557129 },
      ],
    },

    kazanchis: {
      name: " 5 killo Campus",
      places: [
        { name: "Library", latitude: 9.041027115670692, longitude: 38.763001935732404 },
        { name: "Football court", latitude: 9.040183061023708, longitude: 38.763849010367615 },
      ],
    },
  };

  const places = campuses[selectedCampus].places;

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Location permission denied");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);
  };

  const navigateToPlace = (place) => {
    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`
    );
  };

  if (!location) {
    return (
      <View style={styles.container}>
        <Text>Loading Map...</Text>
      </View>
    );
  }

  return (
    <LinearGradient colors={["#F8FAFC", "#E0E7FF"]} style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {/* CAMPUS SWITCHER */}
        <View style={{ flexDirection: "row", justifyContent: "space-around", paddingVertical: 12, paddingHorizontal: 10, backgroundColor: "white", elevation: 3 }}>
          {Object.keys(campuses).map((key) => (
            <TouchableOpacity
              key={key}
              onPress={() => setSelectedCampus(key)}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 8,
                backgroundColor: selectedCampus === key ? "#667EEA" : "#E2E8F0",
                borderRadius: 10,
              }}
            >
              <Text style={{ color: selectedCampus === key ? "white" : "#4A5568", fontWeight: "700", fontSize: 12 }}>
                {campuses[key].name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* MAP */}
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 20 }}>
          <View style={{ backgroundColor: "rgba(102, 126, 234, 0.1)", padding: 20, borderRadius: 15, alignItems: "center" }}>
            <Ionicons name="map" size={48} color="#667EEA" />
            <Text style={{ color: "#4A5568", fontWeight: "600", marginTop: 12 }}>Map feature coming soon</Text>
          </View>
        </View>

        {/* LIST */}
        <View style={{ backgroundColor: "white", padding: 15, elevation: 10, borderTopLeftRadius: 25, borderTopRightRadius: 25 }}>
          <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 12, color: "#1A202C" }}>
            📍 Tap to Navigate
          </Text>

          {places.map((place, index) => (
            <TouchableOpacity
              key={index}
              style={{
                backgroundColor: "#667EEA",
                padding: 14,
                borderRadius: 12,
                marginBottom: 10,
                elevation: 3,
              }}
              onPress={() => navigateToPlace(place)}
            >
              <Text style={{ color: "white", textAlign: "center", fontWeight: "700", fontSize: 14 }}>
                {place.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </LinearGradient>
  );
}


/* ================= TABS ================= */

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#667EEA",
        tabBarInactiveTintColor: "#CBD5E0",
        tabBarStyle: {
          backgroundColor: "white",
          borderTopWidth: 0,
          elevation: 10,
          paddingBottom: 8,
          paddingTop: 8,
          height: 65,
        },
        tabBarIcon: ({ color, size }) => {
          let icon;

          if (route.name === "Home") icon = "home";
          else if (route.name === "Navigation") icon = "map";
          else if (route.name === "Announcements") icon = "notifications";
          else if (route.name === "Clubs") icon = "people";
          else if (route.name === "Library") icon = "library";
          else if (route.name === "Discussions") icon = "chatbubbles";

          return <Ionicons name={icon} size={size + 2} color={color} />;
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginTop: 4,
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ tabBarLabel: "Home" }}
      />
      <Tab.Screen 
        name="Navigation" 
        component={NavigationScreen}
        options={{ tabBarLabel: "Navigate" }}
      />
      <Tab.Screen 
        name="Announcements" 
        component={AnnouncementScreen}
        options={{ tabBarLabel: "News" }}
      />
      <Tab.Screen 
        name="Clubs" 
        component={ClubsScreen}
        options={{ tabBarLabel: "Clubs" }}
      />
      <Tab.Screen 
        name="Library" 
        component={LibraryScreen}
        options={{ tabBarLabel: "Library" }}
      />
      <Tab.Screen 
        name="Discussions" 
        component={DiscussionsScreen}
        options={{ tabBarLabel: "Discuss" }}
      />
    </Tab.Navigator>
  );
}
function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="About" component={AboutScreen} />
      <Drawer.Screen name="Login" component={LoginScreen}/>
      <Drawer.Screen name="Profile" component={ProfileScreen} />  
      <Drawer.Screen name="Logout" component={LogoutScreen} />
    </Drawer.Navigator>
  );
}


/* ================= APP STACK ================= */

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Splash">


         <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{
          headerShown:false
          }}
         />
  
          <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ headerShown: false }}
           />
           <Stack.Screen
            name="Main"
            component={DrawerNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{headerShown:false}}
          />


          {/* MAIN SCREENS */}
          <Stack.Screen name="Navigation" component={NavigationScreen} />
          <Stack.Screen name="Announcements" component={AnnouncementScreen} />
          <Stack.Screen name="Clubs" component={ClubsScreen} />
          <Stack.Screen name="Library" component={LibraryScreen} />
          <Stack.Screen name="Discussions" component={DiscussionsScreen} />

          {/* DETAILS SCREENS */}
          <Stack.Screen name="ClubDetails" component={ClubDetailsScreen} />
          <Stack.Screen name="DiscussionDetails" component={DiscussionDetailsScreen} />

        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}
/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  logo: {
    fontSize: 36,
    fontWeight: "800",
    color: "#667EEA",
    marginTop: 10,
    marginBottom: 5,
    paddingHorizontal: 20,
  },

  heroCard: {
    padding: 25,
    borderRadius: 25,
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 25,
    elevation: 8,
    shadowColor: "#667EEA",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  heroTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 10,
  },

  heroText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "500",
  },

  screenTitle: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
    color: "#1A202C",
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 15,
    marginBottom: 15,
    color: "#2D3748",
    paddingHorizontal: 20,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  gridCard: {
    width: "48%",
    backgroundColor: "white",
    borderRadius: 20,
    marginBottom: 20,
    alignItems: "center",
    paddingVertical: 15,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    overflow: "hidden",
  },

  gradientBox: {
    width: 70,
    height: 70,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    elevation: 4,
  },

  gridIcon: {
    fontSize: 32,
  },

  gridText: {
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
    color: "#2D3748",
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    borderLeftWidth: 4,
    borderLeftColor: "#667EEA",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1A202C",
    marginBottom: 8,
  },

  cardText: {
    fontSize: 14,
    color: "#4A5568",
    lineHeight: 21,
    fontWeight: "500",
  },

  clubCard: {
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    overflow: "hidden",
  },

  clubText: {
    color: "white",
    marginLeft: 15,
    fontSize: 17,
    fontWeight: "700",
  },

  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 16,
    marginBottom: 20,
    fontSize: 15,
    color: "#1A202C",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
});