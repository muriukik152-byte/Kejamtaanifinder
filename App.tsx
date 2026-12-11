import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Listing = {
  id: number;
  title: string;
  area: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  type: "House" | "Apartment";
  accent: string;
  emoji: string;
};

const listings: Listing[] = [
  {
    id: 1,
    title: "Modern family home",
    area: "Westlands",
    price: "KES 85,000/mo",
    bedrooms: 3,
    bathrooms: 2,
    type: "House",
    accent: "#DDE8D7",
    emoji: "🏡",
  },
  {
    id: 2,
    title: "Bright city apartment",
    area: "Kilimani",
    price: "KES 62,000/mo",
    bedrooms: 2,
    bathrooms: 2,
    type: "Apartment",
    accent: "#E3DDF4",
    emoji: "🏢",
  },
  {
    id: 3,
    title: "Garden bungalow",
    area: "Karen",
    price: "KES 120,000/mo",
    bedrooms: 4,
    bathrooms: 3,
    type: "House",
    accent: "#F2DFC9",
    emoji: "🏠",
  },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const visibleListings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return listings.filter((listing) => {
      const matchesFilter = filter === "All" || listing.type === filter;
      const matchesQuery =
        !normalizedQuery ||
        listing.title.toLowerCase().includes(normalizedQuery) ||
        listing.area.toLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <View style={styles.page}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>Find your next home</Text>
            <Text style={styles.heading}>Kejamtaani</Text>
          </View>
          <TouchableOpacity style={styles.avatar} accessibilityLabel="Open profile">
            <Text style={styles.avatarText}>M</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search location or property"
              placeholderTextColor="#8A9286"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterButton} accessibilityLabel="Open filters">
            <Text style={styles.filterIcon}>≡</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {["All", "House", "Apartment"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.chip, filter === item && styles.activeChip]}
              onPress={() => setFilter(item)}
            >
              <Text style={[styles.chipText, filter === item && styles.activeChipText]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Homes near you</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        {visibleListings.length ? (
          visibleListings.map((listing) => (
            <TouchableOpacity key={listing.id} style={styles.card}>
              <View style={[styles.propertyVisual, { backgroundColor: listing.accent }]}>
                <View style={styles.typeBadge}>
                  <Text style={styles.typeBadgeText}>{listing.type}</Text>
                </View>
                <Text style={styles.propertyEmoji}>{listing.emoji}</Text>
                <TouchableOpacity style={styles.favorite} accessibilityLabel="Save property">
                  <Text style={styles.favoriteText}>♡</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.cardBody}>
                <View style={styles.cardCopy}>
                  <Text style={styles.propertyTitle}>{listing.title}</Text>
                  <Text style={styles.location}>⌖  {listing.area}</Text>
                </View>
                <Text style={styles.price}>{listing.price}</Text>
                <View style={styles.details}>
                  <Text style={styles.detailText}>🛏  {listing.bedrooms} beds</Text>
                  <Text style={styles.detailText}>🚿  {listing.bathrooms} baths</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>⌕</Text>
            <Text style={styles.emptyTitle}>No homes found</Text>
            <Text style={styles.emptyText}>Try another location or property type.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F7F8F3",
  },
  container: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 54,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  eyebrow: {
    color: "#747C70",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 3,
  },
  heading: {
    color: "#17352A",
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#17352A",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  searchRow: {
    flexDirection: "row",
    gap: 10,
  },
  searchBox: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#E8EBE4",
  },
  searchIcon: {
    color: "#17352A",
    fontSize: 24,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: "#17352A",
    fontSize: 15,
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#17352A",
    justifyContent: "center",
    alignItems: "center",
  },
  filterIcon: {
    color: "#FFFFFF",
    fontSize: 24,
  },
  filters: {
    gap: 8,
    paddingVertical: 18,
  },
  chip: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E3E7DE",
    justifyContent: "center",
  },
  activeChip: {
    backgroundColor: "#E4F06D",
    borderColor: "#E4F06D",
  },
  chipText: {
    color: "#5F685B",
    fontWeight: "700",
  },
  activeChipText: {
    color: "#17352A",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#17352A",
    fontSize: 20,
    fontWeight: "800",
  },
  seeAll: {
    color: "#66715F",
    fontSize: 14,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    overflow: "hidden",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ECEFE8",
  },
  propertyVisual: {
    height: 178,
    justifyContent: "center",
    alignItems: "center",
  },
  propertyEmoji: {
    fontSize: 78,
  },
  typeBadge: {
    position: "absolute",
    left: 14,
    top: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  typeBadgeText: {
    color: "#17352A",
    fontSize: 12,
    fontWeight: "800",
  },
  favorite: {
    position: "absolute",
    right: 14,
    top: 14,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  favoriteText: {
    color: "#17352A",
    fontSize: 24,
  },
  cardBody: {
    padding: 16,
  },
  cardCopy: {
    marginBottom: 8,
  },
  propertyTitle: {
    color: "#17352A",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 4,
  },
  location: {
    color: "#7A8275",
    fontSize: 13,
  },
  price: {
    color: "#17352A",
    fontSize: 16,
    fontWeight: "800",
  },
  details: {
    flexDirection: "row",
    gap: 16,
    marginTop: 12,
  },
  detailText: {
    color: "#66715F",
    fontSize: 13,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyEmoji: {
    color: "#17352A",
    fontSize: 42,
  },
  emptyTitle: {
    color: "#17352A",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 10,
  },
  emptyText: {
    color: "#7A8275",
    marginTop: 4,
  },
});
