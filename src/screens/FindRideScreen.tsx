import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRides } from '../context/RideContext';
import { Ride } from '../types';

export const FindRideScreen = ({ navigation }: any) => {
  const { rides, bookSeat } = useRides();
  const [searchOrigin, setSearchOrigin] = useState('');
  const [searchDest, setSearchDest] = useState('');
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  const [seatCount, setSeatCount] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);

  const filteredRides = rides.filter(r => {
    const matchOrigin = !searchOrigin || r.origin.toLowerCase().includes(searchOrigin.toLowerCase());
    const matchDest = !searchDest || r.destination.toLowerCase().includes(searchDest.toLowerCase());
    return matchOrigin && matchDest;
  });

  const handleOpenBooking = (ride: Ride) => {
    setSelectedRide(ride);
    setSeatCount(1);
    setModalVisible(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedRide) return;
    const res = bookSeat(selectedRide.id, seatCount);
    if (res.success && res.booking) {
      setModalVisible(false);
      Alert.alert(
        'Seat Reserved! 🚗',
        `Advance of $${res.booking.advancePaid.toFixed(2)} paid to escrow.\nYour secret Pickup OTP is: ${res.booking.pickupOtp}\nRemaining $${res.booking.balanceDue.toFixed(2)} is due to the driver at pickup.`,
        [
          { text: 'View in My Trips', onPress: () => navigation.navigate('Trips') },
          { text: 'OK' },
        ]
      );
    } else {
      Alert.alert('Booking Error', res.error || 'Failed to book seat');
    }
  };

  const renderRideItem = ({ item }: { item: Ride }) => {
    const advance = (item.pricePerSeat * (item.advancePercentage / 100)).toFixed(2);
    const balance = (item.pricePerSeat - parseFloat(advance)).toFixed(2);

    return (
      <View className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-3.5">
        {/* DRIVER ROW */}
        <View className="flex-row items-center mb-3">
          <Image source={{ uri: item.driverAvatar }} className="w-11 h-11 rounded-full mr-2.5 border border-slate-200" />
          <View className="flex-1">
            <View className="flex-row items-center">
              <Text className="text-sm font-bold text-slate-900 mr-1.5">{item.driverName}</Text>
              {item.verified && (
                <Text className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                  ✓ Verified
                </Text>
              )}
            </View>
            <Text className="text-xs text-slate-500 mt-0.5">
              {item.carModel} • <Text className="text-amber-500 font-bold">★ {item.driverRating}</Text> ({item.driverRides})
            </Text>
          </View>
          <View className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-md">
            <Text className="text-[10px] font-bold text-emerald-800">$10 Bond Paid</Text>
          </View>
        </View>

        {/* ROUTE TIMELINE */}
        <View className="border-l-2 border-dashed border-slate-200 ml-2 pl-4 py-1 my-1">
          <View className="relative mb-3">
            <View className="absolute -left-[22px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
            <Text className="text-xs font-extrabold text-slate-800">{item.origin}</Text>
            <Text className="text-[10px] text-slate-400">{item.originLandmark}</Text>
          </View>
          <View className="relative">
            <View className="absolute -left-[22px] top-1 w-2.5 h-2.5 rounded-full bg-rose-500 border border-white" />
            <Text className="text-xs font-extrabold text-slate-800">{item.destination}</Text>
            <Text className="text-[10px] text-slate-400">{item.destinationLandmark}</Text>
          </View>
        </View>

        {/* INFO BAR */}
        <View className="flex-row justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-100 my-2">
          <Text className="text-xs text-slate-600">📅 {item.date} • {item.time}</Text>
          <Text className={`text-xs font-bold ${item.availableSeats === 1 ? 'text-rose-600' : 'text-slate-800'}`}>
            💺 {item.availableSeats} seat{item.availableSeats > 1 ? 's' : ''} left
          </Text>
        </View>

        {/* PRICING & ACTION */}
        <View className="flex-row justify-between items-center border-t border-slate-100 pt-3 mt-1">
          <View>
            <Text className="text-lg font-black text-slate-900">${item.pricePerSeat.toFixed(2)}</Text>
            <Text className="text-[10px] text-emerald-700 font-semibold">${advance} advance • ${balance} in car</Text>
          </View>
          <TouchableOpacity
            className="bg-emerald-600 px-4 py-2.5 rounded-xl shadow-sm"
            onPress={() => handleOpenBooking(item)}>
            <Text className="text-white text-xs font-bold">Book Seat &rarr;</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* HEADER SEARCH BAR */}
      <View className="bg-white px-4 py-3 border-b border-slate-200 shadow-sm">
        <View className="flex-row items-center justify-between mb-1">
          <Text className="text-xl font-extrabold text-slate-900">
            OffTo<Text className="text-emerald-600">Home</Text>
          </Text>
          <Text className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full">
            Dual-Advance Escrow
          </Text>
        </View>
        <Text className="text-[11px] text-slate-500 mb-2.5">Guaranteed intercity carpooling with mutual protection.</Text>

        <View className="flex-row gap-2">
          <TextInput
            placeholder="From: e.g. San Francisco"
            placeholderTextColor="#94a3b8"
            value={searchOrigin}
            onChangeText={setSearchOrigin}
            className="flex-1 bg-slate-50 rounded-lg px-3 py-2 text-xs text-slate-900 border border-slate-200"
          />
          <TextInput
            placeholder="To: e.g. Lake Tahoe"
            placeholderTextColor="#94a3b8"
            value={searchDest}
            onChangeText={setSearchDest}
            className="flex-1 bg-slate-50 rounded-lg px-3 py-2 text-xs text-slate-900 border border-slate-200"
          />
        </View>
      </View>

      {/* RIDE LIST */}
      <FlatList
        data={filteredRides}
        keyExtractor={item => item.id}
        renderItem={renderRideItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />

      {/* BOOKING MODAL */}
      {selectedRide && (
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}>
          <View className="flex-1 bg-black/60 justify-end">
            <View className="bg-white rounded-t-3xl p-5 border-t border-slate-200">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-extrabold text-slate-900">Confirm Seat Reservation</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Text className="text-base text-slate-400 font-bold p-1">✕</Text>
                </TouchableOpacity>
              </View>

              <Text className="text-xs font-bold text-emerald-600 mt-2">
                {selectedRide.origin} → {selectedRide.destination}
              </Text>
              <Text className="text-[11px] text-slate-500 mb-3">
                Driver: {selectedRide.driverName} ({selectedRide.carModel})
              </Text>

              {/* SEAT COUNTER */}
              <View className="flex-row justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200 mb-3">
                <Text className="text-xs font-bold text-slate-700">Seats to Reserve:</Text>
                <View className="flex-row items-center gap-3">
                  <TouchableOpacity
                    className="bg-white w-8 h-8 rounded-lg items-center justify-center border border-slate-300"
                    onPress={() => setSeatCount(Math.max(1, seatCount - 1))}>
                    <Text className="text-base font-bold text-slate-700">-</Text>
                  </TouchableOpacity>
                  <Text className="text-sm font-extrabold text-slate-900">{seatCount}</Text>
                  <TouchableOpacity
                    className="bg-white w-8 h-8 rounded-lg items-center justify-center border border-slate-300"
                    onPress={() => setSeatCount(Math.min(selectedRide.availableSeats, seatCount + 1))}>
                    <Text className="text-base font-bold text-slate-700">+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* PRICE BREAKDOWN */}
              <View className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 mb-3">
                <View className="flex-row justify-between mb-1.5">
                  <Text className="text-xs text-slate-600">Total Fare:</Text>
                  <Text className="text-xs font-extrabold text-slate-900">
                    ${(selectedRide.pricePerSeat * seatCount).toFixed(2)}
                  </Text>
                </View>
                <View className="flex-row justify-between border-t border-slate-200 pt-1.5 mb-1.5">
                  <Text className="text-xs font-bold text-emerald-700">Advance Deposit (25% - Pay Now):</Text>
                  <Text className="text-xs font-black text-emerald-700">
                    ${((selectedRide.pricePerSeat * seatCount) * 0.25).toFixed(2)}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-xs text-slate-500">Balance Due in Car (at pickup):</Text>
                  <Text className="text-xs font-bold text-slate-700">
                    ${((selectedRide.pricePerSeat * seatCount) * 0.75).toFixed(2)}
                  </Text>
                </View>
              </View>

              <View className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl mb-4">
                <Text className="text-[11px] text-emerald-900 leading-4">
                  🛡️ Your advance is secured in platform escrow. If the driver cancels, you receive a 100% refund + compensation from the driver's bond.
                </Text>
              </View>

              <TouchableOpacity
                className="bg-emerald-600 rounded-xl py-3.5 items-center shadow-md mb-2"
                onPress={handleConfirmBooking}>
                <Text className="text-white text-xs font-extrabold">
                  Pay ${((selectedRide.pricePerSeat * seatCount) * 0.25).toFixed(2)} Advance & Lock Seat
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
};
