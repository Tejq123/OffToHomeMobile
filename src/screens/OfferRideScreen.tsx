import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRides } from '../context/RideContext';

export const OfferRideScreen = ({ navigation }: any) => {
  const { publishRide } = useRides();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [waypoints, setWaypoints] = useState('');
  const [date, setDate] = useState('2026-12-06');
  const [time, setTime] = useState('08:30 AM');
  const [carModel, setCarModel] = useState('Tesla Model 3');
  const [seats, setSeats] = useState(3);
  const [pricePerSeat, setPricePerSeat] = useState('32');

  const handlePublish = () => {
    if (!origin.trim() || !destination.trim() || !pricePerSeat.trim()) {
      Alert.alert('Required Fields', 'Please enter origin, destination, and price per seat.');
      return;
    }

    const price = parseFloat(pricePerSeat);
    if (isNaN(price) || price <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid price per seat.');
      return;
    }

    publishRide({
      driverName: 'Alex Morgan (You)',
      carModel: carModel || 'Personal Vehicle',
      origin: origin.trim(),
      originLandmark: 'City Center Hub',
      destination: destination.trim(),
      destinationLandmark: 'Central Station',
      date: date,
      time: time,
      totalSeats: seats,
      availableSeats: seats,
      pricePerSeat: price,
      advancePercentage: 25,
    });

    Alert.alert(
      'Ride Published & Bond Locked! 🚗',
      '$10.00 Driver Commitment Deposit is now secured in escrow.\nYour ride is live on the search index for passengers.',
      [{ text: 'View Available Rides', onPress: () => navigation.navigate('Find') }]
    );

    setOrigin('');
    setDestination('');
    setWaypoints('');
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View className="mb-4">
          <Text className="self-start bg-teal-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider mb-1">
            Driver Publishing Portal
          </Text>
          <Text className="text-2xl font-black text-slate-900">Offer an Intercity Trip</Text>
          <Text className="text-xs text-slate-500 mt-0.5">
            Recover fuel and toll costs by sharing seats along your route.
          </Text>
        </View>

        {/* ROUTE SECTION */}
        <View className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-3.5">
          <Text className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">Departure City & Meeting Point *</Text>
          <TextInput
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 mb-3"
            placeholder="e.g. San Francisco (Salesforce Tower)"
            placeholderTextColor="#94a3b8"
            value={origin}
            onChangeText={setOrigin}
          />

          <Text className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">Destination City & Drop Point *</Text>
          <TextInput
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 mb-3"
            placeholder="e.g. Lake Tahoe (Stateline Transit)"
            placeholderTextColor="#94a3b8"
            value={destination}
            onChangeText={setDestination}
          />

          <Text className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">En-route Highway Stops (Optional)</Text>
          <TextInput
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 mb-1"
            placeholder="e.g. Sacramento Highway Exit 5, Truckee"
            placeholderTextColor="#94a3b8"
            value={waypoints}
            onChangeText={setWaypoints}
          />
          <Text className="text-[10px] text-slate-400">
            Our corridor engine automatically matches passengers at highway exits along your route.
          </Text>
        </View>

        {/* TIMING & VEHICLE */}
        <View className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-3.5">
          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">Departure Date</Text>
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900"
                value={date}
                onChangeText={setDate}
              />
            </View>
            <View className="flex-1">
              <Text className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">Departure Time</Text>
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900"
                value={time}
                onChangeText={setTime}
              />
            </View>
          </View>

          <View className="flex-row gap-3 mb-3">
            <View className="flex-1.5">
              <Text className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">Vehicle Model</Text>
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900"
                value={carModel}
                onChangeText={setCarModel}
              />
            </View>
            <View className="flex-1">
              <Text className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">Price / Seat ($)</Text>
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900"
                keyboardType="numeric"
                value={pricePerSeat}
                onChangeText={setPricePerSeat}
              />
            </View>
          </View>

          <Text className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Available Passenger Seats</Text>
          <View className="flex-row gap-2">
            {[1, 2, 3, 4].map(num => (
              <TouchableOpacity
                key={num}
                className={`flex-1 py-2.5 items-center rounded-xl border ${seats === num ? 'bg-emerald-600 border-emerald-700' : 'bg-slate-50 border-slate-200'}`}
                onPress={() => setSeats(num)}>
                <Text className={`text-xs font-bold ${seats === num ? 'text-white' : 'text-slate-700'}`}>
                  {num} Seat{num > 1 ? 's' : ''}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ESCROW DEPOSIT CALLOUT */}
        <View className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4">
          <View className="flex-row justify-between items-center mb-1.5">
            <Text className="text-xs font-bold text-amber-900 uppercase tracking-wider">
              🛡️ Driver Commitment Deposit
            </Text>
            <Text className="bg-amber-200 text-amber-950 font-black text-sm px-2.5 py-0.5 rounded-full">
              $10.00
            </Text>
          </View>
          <Text className="text-xs text-amber-800 leading-4">
            To eliminate flaking and assure passengers that you will arrive, drivers place a refundable bond.
            {'\n'}
            <strong>This $10.00 is 100% credited back to your wallet when you complete the trip.</strong>
          </Text>
        </View>

        {/* SUBMIT BUTTON */}
        <TouchableOpacity
          className="bg-emerald-600 rounded-xl py-4 items-center shadow-md"
          onPress={handlePublish}>
          <Text className="text-white text-xs font-black tracking-wider uppercase">
            Pay $10.00 Deposit & Publish Trip
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};
