// app/(tabs)/home.js
import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { router, useLocalSearchParams } from 'expo-router';

export default function DetailsScreen() {
  // Yeh hook first screen se aane wale dynamic data ko live catch karta hai
  const params = useLocalSearchParams();
  
  // Dynamic variables with fallback defaults
  const hotelName = params.name || 'The St. Regis Maldives';
  const hotelPrice = params.price ? parseFloat(params.price) : 1849.52;
  const hotelImg = params.image || 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600';
  const hotelLoc = params.location || 'Vommuli Island, Maldives';
  const hotelRating = params.rating || '4.9';

  // Dynamic gallery images based on selected hotel
  const galleryItems = [
    hotelImg, // Main image as first item
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=150',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=150',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=150',
  ];

  return (
    <SafeAreaView style={styles.outerWrapper}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        
        {/* Top Navigation Row */}
        <View style={styles.topNavRow}>
          <TouchableOpacity style={styles.circleBtn} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={20} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.centerHeaderTitle}>Details</Text>
          <TouchableOpacity style={styles.circleBtn}>
            <Ionicons name="bookmark-outline" size={18} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Big Premium Header Card Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: hotelImg }} style={styles.mainImage} />
          <View style={styles.overlayTextDetails}>
            <Text style={styles.overlayTitle}>{hotelName}</Text>
            <Text style={styles.overlayLoc}>
              <Ionicons name="location" size={12} color={Colors.primaryBlue} /> {hotelLoc}
            </Text>
            <View style={styles.starsBoxRow}>
              {[1,2,3,4,5].map(s => <Ionicons key={s} name="star" size={12} color="#FFD700" style={{marginRight:2}} />)}
              <Text style={styles.starRatingVal}>{hotelRating} / 5.0</Text>
            </View>
          </View>
        </View>

        {/* Description Section */}
        <Text style={styles.sectLabel}>Description</Text>
        <Text style={styles.descriptionBody}>
          Welcome to {hotelName}. Experience world-class hospitality, luxury amenities, and pristine views right from your private suite. Located beautifully at {hotelLoc}, offering a signature premium stay with dedicated 24/7 client servicing... <Text style={styles.showMoreLink}>Show More</Text>
        </Text>

        {/* Amenities Rows */}
        <Text style={styles.sectLabel}>Amenities</Text>
        <View style={styles.amenitiesGrid}>
          <View style={styles.amenityBadge}><Ionicons name="wifi-outline" size={14} color={Colors.primaryBlue} /><Text style={styles.amenityText}>Free Wifi</Text></View>
          <View style={styles.amenityBadge}><Ionicons name="thermometer-outline" size={14} color={Colors.primaryBlue} /><Text style={styles.amenityText}>AC</Text></View>
          <View style={styles.amenityBadge}><Ionicons name="water-outline" size={14} color={Colors.primaryBlue} /><Text style={styles.amenityText}>Bath</Text></View>
          <View style={styles.amenityBadge}><Ionicons name="restaurant-outline" size={14} color={Colors.primaryBlue} /><Text style={styles.amenityText}>BBQ</Text></View>
        </View>

        {/* Gallery Carousel Row Grid */}
        <Text style={styles.sectLabel}>Gallery</Text>
        <View style={styles.galleryWrapperRow}>
          {galleryItems.map((img, idx) => (
            <View key={idx} style={styles.galleryImgBox}>
              <Image source={{ uri: img }} style={styles.galleryImageItem} />
              {idx === 3 && (
                <View style={styles.galleryMoreOverlay}><Text style={styles.moreImgText}>+24</Text></View>
              )}
            </View>
          ))}
        </View>

        {/* Sticky Action Footer Block */}
        <View style={styles.actionFooter}>
          <View style={styles.priceColumn}>
            <Text style={styles.priceFooterLabel}>Price</Text>
            <Text style={styles.priceFooterVal}>${hotelPrice.toFixed(2)} <Text style={styles.perNightSpan}>/ Night</Text></Text>
          </View>
          <TouchableOpacity 
            style={styles.bookNowBtn}
            onPress={() => router.push({
              pathname: '/(tabs)/bookings', // Passes data forward to Calendar Screen
              params: { hotelName, hotelPrice: hotelPrice.toString() }
            })}
          >
            <Text style={styles.bookNowText}>Book Now</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outerWrapper: { flex: 1, backgroundColor: Colors.background },
  container: { paddingBottom: 30, maxWidth: 450, width: '100%', alignSelf: 'center', paddingHorizontal: 20, paddingTop: 15 },
  topNavRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  centerHeaderTitle: { color: Colors.textPrimary, fontSize: 16, fontWeight: '700' },
  circleBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  imageContainer: { width: '100%', height: 240, borderRadius: 24, overflow: 'hidden', position: 'relative', marginBottom: 15 },
  mainImage: { width: '100%', height: '100%' },
  overlayTextDetails: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(26, 43, 50, 0.75)', padding: 15 },
  overlayTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  overlayLoc: { color: '#EBF2F5', fontSize: 12, marginTop: 4, flexDirection: 'row', alignItems: 'center' },
  starsBoxRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  starRatingVal: { color: '#FFFFFF', fontSize: 11, fontWeight: '600', marginLeft: 6 },
  sectLabel: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700', marginTop: 18, marginBottom: 8 },
  descriptionBody: { color: Colors.textMuted, fontSize: 12, lineHeight: 18 },
  showMoreLink: { color: Colors.primaryBlue, fontWeight: '600' },
  amenitiesGrid: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  amenityBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, paddingHorizontal: 8, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, width: '23%', justifyContent: 'center' },
  amenityText: { color: Colors.textMuted, fontSize: 10, fontWeight: '500', marginLeft: 4 },
  galleryWrapperRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  galleryImgBox: { width: '23%', height: 55, borderRadius: 10, overflow: 'hidden', position: 'relative' },
  galleryImageItem: { width: '100%', height: '100%' },
  galleryMoreOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  moreImgText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  actionFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 25, backgroundColor: Colors.surface, padding: 12, borderRadius: 18, borderWidth: 1, borderColor: Colors.border },
  priceColumn: { justifyContent: 'center' },
  priceFooterLabel: { color: Colors.textMuted, fontSize: 11 },
  priceFooterVal: { color: Colors.textPrimary, fontSize: 16, fontWeight: '800', marginTop: 2 },
  perNightSpan: { color: Colors.textMuted, fontSize: 11, fontWeight: '400' },
  bookNowBtn: { backgroundColor: Colors.primaryBlue, paddingHorizontal: 28, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  bookNowText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' }
});