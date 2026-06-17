// app/(tabs)/index.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TextInput, ScrollView, FlatList, Image, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { router } from 'expo-router';

// Expanded Mock Data with specific categories for filtration
const ALL_HOTELS = [
  { id: '1', name: 'The St. Regis Maldives', location: 'Vommuli Island, Maldives', price: 1849.52, rating: '4.9', category: 'Near You', image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600', distance: '2.5 km' },
  { id: '2', name: 'The Ritz-Carlton', location: 'Fari Islands, Maldives', price: 1650.00, rating: '4.8', category: 'Near You', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600', distance: '3.1 km' },
  { id: '3', name: 'Radisson Blu Resort', location: 'Alifu Dhaalu Atoll', price: 849.00, rating: '4.7', category: 'Best Offer', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600', distance: '5.0 km' },
  { id: '4', name: 'Hard Rock Hotel', location: 'Akasdhoo, Maldives', price: 574.79, rating: '4.5', category: 'Top Rates', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600', distance: '1.2 km' },
  { id: '5', name: 'Soneva Jani Luxury Resort', location: 'Noonu Atoll, Maldives', price: 2100.00, rating: '5.0', category: 'Popular', image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=600', distance: '4.5 km' }
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('Near You');
  const [showAllBestForYou, setShowAllBestForYou] = useState(false);

  const navigateToDetails = (hotel) => {
    router.push({
      pathname: '/(tabs)/home',
      params: { 
        id: hotel.id,
        name: hotel.name, 
        price: hotel.price.toString(), 
        image: hotel.image, 
        location: hotel.location, 
        rating: hotel.rating 
      }
    });
  };

  // 1. Dynamic Filtering for "Near from you" horizontal list based on ACTIVE TAG
  const horizontalFilteredHotels = ALL_HOTELS.filter(hotel => {
    const matchesSearch = hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          hotel.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = hotel.category === activeTag;
    return matchesSearch && matchesTag;
  });

  // 2. Dynamic Filtration for vertical "Best for you" list
  const verticalFilteredHotels = ALL_HOTELS.filter(hotel => {
    // If user searches, show everything matching search, else show standard items
    if (searchQuery) {
      return hotel.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true; // Default shows all for vertical list
  });

  // Handle See More toggle functionality
  const handleSeeMoreVertical = () => {
    setShowAllBestForYou(!showAllBestForYou);
  };

  const handleSeeMoreHorizontal = () => {
    Alert.alert("Redirecting", `Showing all items listed under '${activeTag}' category.`);
  };

  return (
    <SafeAreaView style={styles.outerWrapper}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        
        {/* Top Location bar */}
        <Text style={styles.subHeading}>Location</Text>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.locationSelector}>
            <Text style={styles.locationText}>Vommuli, Maldives</Text>
            <Ionicons name="chevron-down" size={16} color={Colors.primaryBlue} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationBadge}>
            <Ionicons name="notifications-outline" size={20} color="#FF453A" />
          </TouchableOpacity>
        </View>

        {/* Search Input Box */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={18} color={Colors.textMuted} style={{ marginRight: 10 }} />
            <TextInput 
              placeholder="Search Hotel..." 
              placeholderTextColor={Colors.textMuted} 
              style={styles.input} 
              value={searchQuery} 
              onChangeText={setSearchQuery} 
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={16} color={Colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Tags horizontal list - NOW FULLY FUNCTIONAL */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsScroll}>
          {['Near You', 'Best Offer', 'Top Rates', 'Popular'].map((tag) => (
            <TouchableOpacity 
              key={tag} 
              style={[styles.tag, activeTag === tag && styles.activeTag]} 
              onPress={() => setActiveTag(tag)}
            >
              <Text style={[styles.tagText, activeTag === tag && styles.activeTagText]}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Near From You Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {searchQuery ? `Results for "${activeTag}"` : `${activeTag} Selection`}
          </Text>
          <TouchableOpacity onPress={handleSeeMoreHorizontal}>
            <Text style={styles.seeMore}>See more</Text>
          </TouchableOpacity>
        </View>

        {horizontalFilteredHotels.length > 0 ? (
          <FlatList
            data={horizontalFilteredHotels}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.horizontalCard} onPress={() => navigateToDetails(item)}>
                <Image source={{ uri: item.image }} style={styles.cardImg} />
                <View style={styles.distanceBadge}>
                  <Ionicons name="location" size={10} color="#FFFFFF" />
                  <Text style={styles.distanceTxt}>{item.distance}</Text>
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.hotelName} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.hotelLoc} numberOfLines={1}>{item.location}</Text>
                  <View style={styles.ratingBox}>
                    <Ionicons name="star" size={12} color="#FFD700" />
                    <Text style={styles.ratingTxt}>{item.rating}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No hotels found under this category.</Text>
          </View>
        )}

        {/* Best For You Section */}
        <View style={[styles.sectionHeader, { marginTop: 25 }]}>
          <Text style={styles.sectionTitle}>Best for you</Text>
          <TouchableOpacity onPress={handleSeeMoreVertical}>
            <Text style={styles.seeMore}>{showAllBestForYou ? "Show less" : "See more"}</Text>
          </TouchableOpacity>
        </View>

        {/* Renders limited items initially, expands fully on clicking See More */}
        {verticalFilteredHotels
          .slice(0, showAllBestForYou ? verticalFilteredHotels.length : 2)
          .map((item) => (
            <TouchableOpacity key={item.id} style={styles.verticalCard} onPress={() => navigateToDetails(item)}>
              <Image source={{ uri: item.image }} style={styles.vCardImg} />
              <View style={styles.vCardBody}>
                <Text style={styles.vCardName}>{item.name}</Text>
                <Text style={styles.vCardPrice}>${item.price.toFixed(2)} <Text style={styles.vCardPer}>/ Night</Text></Text>
                <View style={styles.starsRow}>
                  {[1, 2, 3, 4, 5].map((s) => <Ionicons key={s} name="star" size={10} color="#FFD700" style={{ marginRight: 2 }} />)}
                </View>
              </View>
            </TouchableOpacity>
          ))
        }

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outerWrapper: { flex: 1, backgroundColor: Colors.background },
  container: { paddingBottom: 30, maxWidth: 450, width: '100%', alignSelf: 'center', paddingHorizontal: 20, paddingTop: 20 },
  subHeading: { color: Colors.textMuted, fontSize: 11, fontWeight: '500' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  locationSelector: { flexDirection: 'row', alignItems: 'center' },
  locationText: { color: Colors.textPrimary, fontSize: 16, fontWeight: '700', marginRight: 4 },
  notificationBadge: { width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  searchRow: { flexDirection: 'row', marginTop: 20, justifyContent: 'space-between' },
  searchBar: { flex: 1, height: 46, backgroundColor: Colors.surface, borderRadius: 12, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, borderWidth: 1, borderColor: Colors.border, marginRight: 10 },
  input: { flex: 1, color: Colors.textPrimary, fontSize: 14 },
  filterButton: { width: 46, height: 46, backgroundColor: Colors.primaryBlue, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  tagsScroll: { flexDirection: 'row', marginVertical: 15 },
  tag: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, backgroundColor: Colors.surface, marginRight: 8, borderWidth: 1, borderColor: Colors.border },
  activeTag: { backgroundColor: Colors.primaryBlue, borderColor: Colors.primaryBlue },
  tagText: { color: Colors.textMuted, fontSize: 13, fontWeight: '500' },
  activeTagText: { color: '#FFFFFF', fontWeight: '600' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: Colors.textPrimary, fontSize: 16, fontWeight: '700' },
  seeMore: { color: Colors.primaryBlue, fontSize: 12, fontWeight: '600' },
  horizontalCard: { width: 190, backgroundColor: Colors.surface, borderRadius: 16, marginRight: 15, padding: 8, borderWidth: 1, borderColor: Colors.border, position: 'relative' },
  cardImg: { width: '100%', height: 120, borderRadius: 12 },
  distanceBadge: { position: 'absolute', top: 15, right: 15, backgroundColor: 'rgba(0,0,0,0.4)', paddingHorizontal: 6, paddingVertical: 3, borderRadius: 12, flexDirection: 'row', alignItems: 'center' },
  distanceTxt: { color: '#FFFFFF', fontSize: 10, marginLeft: 2, fontWeight: '500' },
  cardContent: { marginTop: 8, paddingHorizontal: 2 },
  hotelName: { color: Colors.textPrimary, fontSize: 14, fontWeight: '700' },
  hotelLoc: { color: Colors.textMuted, fontSize: 11, marginTop: 1 },
  ratingBox: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  ratingTxt: { color: Colors.textPrimary, fontSize: 11, fontWeight: '600', marginLeft: 3 },
  verticalCard: { flexDirection: 'row', backgroundColor: Colors.surface, padding: 10, borderRadius: 16, marginBottom: 10, borderWidth: 1, borderColor: Colors.border, alignItems: 'center' },
  vCardImg: { width: 65, height: 65, borderRadius: 12 },
  vCardBody: { flex: 1, marginLeft: 12 },
  vCardName: { color: Colors.textPrimary, fontSize: 14, fontWeight: '600' },
  vCardPrice: { color: Colors.primaryBlue, fontSize: 14, fontWeight: '700', marginTop: 2 },
  vCardPer: { color: Colors.textMuted, fontSize: 11, fontWeight: '400' },
  starsRow: { flexDirection: 'row', marginTop: 4 },
  emptyBox: { padding: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.surface, borderRadius: 16, borderStyle: 'dashed', borderWidth: 1, borderColor: Colors.textMuted, height: 100, marginRight: 15, width: 300 },
  emptyText: { color: Colors.textMuted, fontSize: 13, fontWeight: '500' }
});