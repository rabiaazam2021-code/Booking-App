// app/(tabs)/bookings.js
import React, { useState, useContext } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { router, useLocalSearchParams } from 'expo-router';

// Central Context Import
import { DatabaseSyncContext } from '../context/DatabaseContext';

export default function BookingsScreen() {
  const params = useLocalSearchParams();
  
  // Safe Hook Resolution to prevent destructuring undefined errors
  const contextData = useContext(DatabaseSyncContext);
  const syncedBookings = contextData ? contextData.syncedBookings : [];
  const insertNewBookingIntoCloud = contextData ? contextData.insertNewBookingIntoCloud : () => {};

  const hotelName = params.name || 'The St. Regis Maldives';
  const basePrice = params.price ? parseFloat(params.price) : 1849.52;
  const hotelImage = params.image || 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600';

  const [roomCount, setRoomCount] = useState(1);
  const [rangeStart, setRangeStart] = useState(10);
  const [rangeEnd, setRangeEnd] = useState(12);
  const [selectedCard, setSelectedCard] = useState('visa');

  const totalNights = rangeEnd && rangeStart ? (rangeEnd - rangeStart) : 1;
  const totalPrice = basePrice * roomCount * totalNights;
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleDatePress = (day) => {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day);
      setRangeEnd(null);
    } else if (rangeStart && !rangeEnd) {
      if (day < rangeStart) {
        setRangeStart(day);
      } else {
        setRangeEnd(day);
      }
    }
  };

  const handleProceedToVerification = () => {
    if (!rangeEnd) {
      Alert.alert("Error", "Please select your reservation check-out date range.");
      return;
    }

    const payload = {
      id: Math.random().toString(),
      hotelName,
      totalPrice,
      totalNights,
      checkIn: `Jan ${rangeStart}`,
      checkOut: `Jan ${rangeEnd}`,
      rooms: roomCount,
      image: hotelImage,
      timestamp: new Date().toLocaleTimeString()
    };

    insertNewBookingIntoCloud(payload);
    router.push('/(tabs)/explore');
  };

  return (
    <SafeAreaView style={styles.outerWrapper}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
          <View style={styles.headerTextTitleBox}>
            <Text style={styles.headerTitle} numberOfLines={1}>{hotelName}</Text>
            <Text style={styles.headerSubtitle}>Syncing State Channel Active</Text>
          </View>
        </View>

        <View style={styles.monthHeader}>
          <Text style={styles.monthText}>January 2026</Text>
        </View>

        <View style={styles.calendarGrid}>
          {daysInMonth.map((day) => {
            const isStart = day === rangeStart;
            const isEnd = day === rangeEnd;
            const inRange = rangeStart && rangeEnd && day > rangeStart && day < rangeEnd;
            const isSelected = isStart || isEnd || inRange;

            return (
              <TouchableOpacity 
                key={day} 
                onPress={() => handleDatePress(day)}
                style={[
                  styles.dayCell, 
                  inRange && styles.rangeMiddleCell,
                  isStart && styles.startDayCell,
                  isEnd && styles.endDayCell
                ]}
              >
                <Text style={[styles.dayCellText, isSelected && styles.selectedDayCellText, inRange && styles.rangeMiddleText]}>
                  {day < 10 ? `0${day}` : day}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Rooms Setup</Text>
        <View style={styles.counterCard}>
          <Text style={styles.counterLabel}>Total Rooms Needed</Text>
          <View style={styles.stepperRow}>
            <TouchableOpacity style={styles.stepBtn} onPress={() => roomCount > 1 && setRoomCount(roomCount - 1)}>
              <Ionicons name="remove" size={18} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.counterValue}>{roomCount}</Text>
            <TouchableOpacity style={styles.stepBtn} onPress={() => setRoomCount(roomCount + 1)}>
              <Ionicons name="add" size={18} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Authorized Payment Methods</Text>
        <TouchableOpacity style={[styles.paymentCardOption, selectedCard === 'visa' && styles.selectedPaymentCard]} onPress={() => setSelectedCard('visa')}>
          <Ionicons name="card" size={20} color={selectedCard === 'visa' ? Colors.primaryBlue : Colors.textMuted} />
          <Text style={styles.paymentCardTxt}>Visa Core (•••• 4242)</Text>
        </TouchableOpacity>

        {syncedBookings && syncedBookings.length > 0 && (
          <View style={{ marginTop: 20 }}>
            <Text style={styles.sectionTitle}>☁️ Database Live Feeds ({syncedBookings.length})</Text>
            {syncedBookings.map((b) => (
              <View key={b.id} style={styles.syncLogFeedCard}>
                <Ionicons name="cloud-done" size={16} color="#4CD964" style={{ marginRight: 8 }} />
                <Text style={styles.syncLogFeedText} numberOfLines={1}>
                  {b.hotelName} ({b.totalNights}N) synced at {b.timestamp}
                </Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.footerCalculationBlock}>
          <View style={styles.priceSummaryColumn}>
            <Text style={styles.totalPriceLabel}>Total Calculation</Text>
            <Text style={styles.calculatedPriceValue}>${totalPrice.toFixed(2)}</Text>
          </View>
          
          <TouchableOpacity style={styles.confirmButton} onPress={handleProceedToVerification}>
            <Text style={styles.confirmButtonText}>Confirm Room</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outerWrapper: { flex: 1, backgroundColor: Colors.background },
  container: { paddingBottom: 40, maxWidth: 450, width: '100%', alignSelf: 'center', paddingHorizontal: 20, paddingTop: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, marginBottom: 20 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  headerTextTitleBox: { flex: 1, marginLeft: 15 },
  headerTitle: { color: Colors.textPrimary, fontSize: 16, fontWeight: '700' },
  headerSubtitle: { color: Colors.textMuted, fontSize: 11, marginTop: 2 },
  monthHeader: { marginVertical: 8 },
  monthText: { color: Colors.textPrimary, fontSize: 15, fontWeight: '700' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 10 },
  dayCell: { width: '13%', height: 36, justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
  dayCellText: { color: Colors.textPrimary, fontSize: 12 },
  rangeMiddleCell: { backgroundColor: Colors.accentLight, borderRadius: 0 },
  rangeMiddleText: { color: Colors.primaryBlue, fontWeight: '600' },
  startDayCell: { backgroundColor: Colors.primaryBlue },
  endDayCell: { backgroundColor: Colors.primaryBlue },
  selectedDayCellText: { color: '#FFFFFF', fontWeight: '700' },
  sectionTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '700', marginTop: 20, marginBottom: 10 },
  counterCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.surface, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: Colors.border },
  counterLabel: { color: Colors.textPrimary, fontSize: 13, fontWeight: '600' },
  stepperRow: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  stepBtn: { width: 30, height: 30, borderRadius: 8, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  counterValue: { color: Colors.textPrimary, fontSize: 14, fontWeight: '700' },
  paymentCardOption: { flexDirection: 'row', backgroundColor: Colors.surface, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, gap: 10, alignItems: 'center' },
  selectedPaymentCard: { borderColor: Colors.primaryBlue, backgroundColor: Colors.accentLight },
  paymentCardTxt: { color: Colors.textPrimary, fontSize: 13, fontWeight: '500' },
  syncLogFeedCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(76, 217, 100, 0.08)', padding: 10, borderRadius: 12, marginBottom: 6, borderWidth: 1, borderColor: 'rgba(76, 217, 100, 0.2)' },
  syncLogFeedText: { color: '#4CD964', fontSize: 11, fontWeight: '600' },
  footerCalculationBlock: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.surface, padding: 16, borderRadius: 18, marginTop: 25, borderWidth: 1, borderColor: Colors.border },
  priceSummaryColumn: { justifyContent: 'center' },
  totalPriceLabel: { color: Colors.textMuted, fontSize: 11, fontWeight: '500' },
  calculatedPriceValue: { color: Colors.textPrimary, fontSize: 20, fontWeight: '800', marginTop: 2 },
  confirmButton: { backgroundColor: Colors.primaryBlue, paddingHorizontal: 20, height: 46, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  confirmButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});