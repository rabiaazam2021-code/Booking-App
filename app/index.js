// app/index.js
import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, Image } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../constants/Colors';
import CallButton from '../components/CallButton';

export default function ActiveCallingScreen() {
  return (
    <SafeAreaView style={styles.outerWrapper}>
      <View style={styles.container}>
        {/* Profile/Avatar Section */}
        <View style={styles.headerContainer}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500' }} // Premium Restaurant Image
              style={styles.avatar} 
            />
            <View style={styles.pulseRing} />
          </View>
          <Text style={styles.title}>Restaurant</Text>
          <Text style={styles.status}>Calling...</Text>
        </View>

        <View style={styles.spacer} />

        {/* Buttons Grid */}
        <View style={styles.gridContainer}>
          <CallButton iconName="volume-high" label="speaker" />
          <CallButton 
            iconName="keypad" 
            label="keypad" 
            onPress={() => router.push('/(tabs)')} // Keypad click karne par live transcript tab khulega
          />
          <CallButton iconName="mic-off" label="mute" />
          <CallButton iconName="add" label="add" />
          <CallButton iconName="close" label="end" isRed={true} />
          <CallButton iconName="videocam" label="video" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outerWrapper: { flex: 1, backgroundColor: '#000000' },
  container: {
    flex: 1,
    backgroundColor: '#0F0F10',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    maxWidth: 450,
    width: '100%',
    alignSelf: 'center',
  },
  headerContainer: { alignItems: 'center', marginTop: 50 },
  avatarContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 2, borderColor: '#1F1F21' },
  pulseRing: {
    position: 'absolute',
    width: 115,
    height: 115,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: Colors.accentBlue || '#007AFF',
    opacity: 0.4,
  },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  status: { color: '#8E8E93', fontSize: 15, marginTop: 6 },
  spacer: { flex: 1 },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    width: '100%',
  },
});