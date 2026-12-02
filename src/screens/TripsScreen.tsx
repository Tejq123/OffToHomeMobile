import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRides } from '../context/RideContext';
import { Booking } from '../types';

export const TripsScreen = () => {
  const { bookings, verifyPickupOtp, completeTrip } = useRides();
  const [activeBookingForOtp, setActiveBookingForOtp] = useState<Booking | null>(null);
  const [inputOtp, setInputOtp] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleOpenOtpModal = (booking: Booking) => {
    setActiveBookingForOtp(booking);
    setInputOtp('');
    setModalVisible(true);
  };

  const handleVerifyOtp = () => {
    if (!activeBookingForOtp) return;
    const isSuccess = verifyPickupOtp(activeBookingForOtp.id, inputOtp.trim());
    if (isSuccess) {
      setModalVisible(false);
      Alert.alert('Boarding Confirmed! 🚗', 'Pickup OTP verified successfully. The trip is now In-Transit.');
    } else {
      Alert.alert('Invalid OTP', `Incorrect OTP. Try entering ${activeBookingForOtp.pickupOtp}.`);
    }
  };

  const handleComplete = (bookingId: string) => {
    completeTrip(bookingId);
    Alert.alert('Trip Completed! 🎉', 'Escrow funds released directly into the driver wallet.');
  };

  const renderBookingItem = ({ item }: { item: Booking }) => (
    <View className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-3.5">
      <View className="flex-row justify-between items-center mb-3">
        <View>
          <Text className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Booking {item.id}</Text>
          <Text className="text-sm font-extrabold text-slate-900 mt-0.5">{item.origin} → {item.destination}</Text>
        </View>
        <View className={`px-2.5 py-1 rounded-full ${item.status === 'COMPLETED' ? 'bg-emerald-100' : 'bg-indigo-100'}`}>
          <Text className={`text-[10px] font-bold ${item.status === 'COMPLETED' ? 'text-emerald-800' : 'text-indigo-800'}`}>
            {item.status}
          </Text>
        </View>
      </View>

      {/* METRICS */}
      <View className="flex-row gap-2 mb-3">
        <View className="flex-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
          <Text className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Driver</Text>
          <Text className="text-xs font-bold text-slate-800 mt-0.5">{item.driverName}</Text>
          <Text className="text-[10px] text-slate-500">{item.carModel}</Text>
        </View>
        <View className="flex-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
          <Text className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Financials</Text>
          <Text className="text-xs font-bold text-emerald-700 mt-0.5">${item.advancePaid.toFixed(2)} Advance</Text>
          <Text className="text-[10px] text-slate-500">${item.balanceDue.toFixed(2)} at pickup</Text>
        </View>
      </View>

      {/* SECRET PICKUP OTP BOX */}
      <View className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 flex-row justify-between items-center mb-3">
        <View>
          <Text className="text-[9px] font-extrabold text-indigo-700 tracking-wider">SECRET PICKUP OTP</Text>
          <Text className="text-2xl font-black text-indigo-950 tracking-widest">{item.pickupOtp}</Text>
        </View>
        <Text className="text-[10px] text-indigo-600 max-w-[130px] text-right leading-3.5">
          Share verbally with driver upon boarding
        </Text>
      </View>

      {/* ACTION CONTROLS */}
      <View className="border-t border-slate-100 pt-2.5">
        {item.status === 'CONFIRMED' && (
          <TouchableOpacity
            className="bg-indigo-600 py-3 rounded-xl items-center shadow-sm"
            onPress={() => handleOpenOtpModal(item)}>
            <Text className="text-white text-xs font-bold">Simulate Driver Entering OTP &rarr;</Text>
          </TouchableOpacity>
        )}
        {item.status === 'BOARDED' && (
          <TouchableOpacity
            className="bg-emerald-600 py-3 rounded-xl items-center shadow-sm"
            onPress={() => handleComplete(item.id)}>
            <Text className="text-white text-xs font-bold">Complete Trip & Release Escrow &rarr;</Text>
          </TouchableOpacity>
        )}
        {item.status === 'COMPLETED' && (
          <Text className="text-emerald-700 text-xs font-bold text-center py-1">
            ✓ Escrow Settled & Trip Concluded
          </Text>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="bg-white px-4 py-3 border-b border-slate-200 shadow-sm">
        <Text className="text-xl font-extrabold text-slate-900">My Active Carpools</Text>
        <Text className="text-[11px] text-slate-500">Track your active reservations and Dual-OTP verification handshakes.</Text>
      </View>

      <FlatList
        data={bookings}
        keyExtractor={item => item.id}
        renderItem={renderBookingItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        ListEmptyComponent={
          <View className="py-12 items-center">
            <Text className="text-sm font-bold text-slate-400">No active carpools right now</Text>
          </View>
        }
      />

      {/* DRIVER OTP INPUT MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View className="flex-1 bg-black/60 justify-center items-center p-5">
          <View className="bg-white rounded-3xl p-5 w-full max-w-xs shadow-2xl">
            <Text className="text-base font-extrabold text-slate-900">Driver OTP Verification</Text>
            <Text className="text-xs text-slate-500 mt-1 mb-3.5">
              Enter the 4-digit code provided verbally by the passenger at Point A.
            </Text>

            <TextInput
              className="bg-slate-100 rounded-xl p-3 text-2xl font-black text-center tracking-widest text-slate-900 border border-slate-200 mb-4"
              keyboardType="numeric"
              maxLength={4}
              placeholder="4821"
              value={inputOtp}
              onChangeText={setInputOtp}
            />

            <View className="flex-row gap-2">
              <TouchableOpacity
                className="flex-1 py-3 rounded-xl items-center bg-slate-100"
                onPress={() => setModalVisible(false)}>
                <Text className="text-xs font-bold text-slate-600">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="flex-1.5 py-3 rounded-xl items-center bg-indigo-600"
                onPress={handleVerifyOtp}>
                <Text className="text-xs font-bold text-white">Verify OTP</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
