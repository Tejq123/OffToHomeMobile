import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ImageBackground,
  Modal,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useRides } from '../context/RideContext';
import { useTheme } from '../context/ThemeContext';
import { Ride } from '../types';

const HERO_ROAD_URI =
  'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1000&q=80';

const WEEK_DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const FULL_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const formatDateLabel = (d: Date) =>
  `${SHORT_DAYS[d.getDay()]}, ${d.getDate()} ${
    SHORT_MONTHS[d.getMonth()]
  } ${d.getFullYear()}`;

const EXAMPLE_RIDES: (Ride & { arrivalTime?: string })[] = [
  {
    id: 'EX-1',
    driverName: 'Arjun K.',
    driverRating: 4.8,
    driverRides: 42,
    driverAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces',
    carModel: 'Hyundai Creta EV',
    origin: 'Hyderabad',
    originLandmark: 'Gachibowli',
    destination: 'Vijayawada',
    destinationLandmark: 'Benz Circle',
    date: 'Sat, 20 Dec 2026',
    time: '8:30 AM',
    arrivalTime: '12:00 PM',
    availableSeats: 2,
    totalSeats: 3,
    pricePerSeat: 450,
    advancePercentage: 25,
    verified: true,
    driverDepositPaid: true,
  },
  {
    id: 'EX-2',
    driverName: 'Priya S.',
    driverRating: 4.9,
    driverRides: 68,
    driverAvatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces',
    carModel: 'Tata Nexon EV',
    origin: 'Hyderabad',
    originLandmark: 'Madhapur',
    destination: 'Vijayawada',
    destinationLandmark: 'MG Road',
    date: 'Sat, 20 Dec 2026',
    time: '10:15 AM',
    arrivalTime: '1:45 PM',
    availableSeats: 1,
    totalSeats: 3,
    pricePerSeat: 520,
    advancePercentage: 25,
    verified: true,
    driverDepositPaid: true,
  },
];

export const FindRideScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const { rides, bookSeat } = useRides();
  const { theme, themeName, toggleTheme } = useTheme();

  const [fromCity, setFromCity] = useState('Hyderabad');
  const [toCity, setToCity] = useState('Vijayawada');
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 11, 20));
  const [calendarMonth, setCalendarMonth] = useState(new Date(2026, 11, 1));
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [passengers, setPassengers] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);

  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  const [seatCount, setSeatCount] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);

  const allRides = useMemo(() => {
    return [...EXAMPLE_RIDES, ...rides];
  }, [rides]);

  const filteredRides = useMemo(() => {
    return allRides.filter(r => {
      const matchOrigin =
        !fromCity.trim() ||
        r.origin.toLowerCase().includes(fromCity.trim().toLowerCase());
      const matchDest =
        !toCity.trim() ||
        r.destination.toLowerCase().includes(toCity.trim().toLowerCase());
      const matchSeats = r.availableSeats >= passengers;
      return matchOrigin && matchDest && matchSeats;
    });
  }, [allRides, fromCity, toCity, passengers]);

  const handleSwapCities = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const calendarCells = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [calendarMonth]);

  const handleChangeMonth = (offset: number) => {
    setCalendarMonth(
      prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1),
    );
  };

  const handleSelectDay = (day: number) => {
    const picked = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      day,
    );
    setSelectedDate(picked);
    setCalendarVisible(false);
  };

  const handleOpenBooking = (ride: Ride) => {
    setSelectedRide(ride);
    setSeatCount(Math.min(passengers, ride.availableSeats));
    setModalVisible(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedRide) return;
    if (selectedRide.id.startsWith('EX-')) {
      setModalVisible(false);
      const advance = (selectedRide.pricePerSeat * seatCount * 0.25).toFixed(0);
      Alert.alert(
        'Seat Reserved!',
        `Advance of ₹${advance} locked in escrow for ${selectedRide.origin} → ${selectedRide.destination}.`,
        [{ text: 'OK' }],
      );
      return;
    }
    const res = bookSeat(selectedRide.id, seatCount);
    if (res.success && res.booking) {
      setModalVisible(false);
      Alert.alert(
        'Seat Reserved!',
        `Advance of ₹${res.booking.advancePaid.toFixed(
          0,
        )} paid to escrow.\nYour Pickup OTP is: ${res.booking.pickupOtp}`,
        [
          { text: 'View in My Trips', onPress: () => navigation.navigate('Trips') },
          { text: 'OK' },
        ],
      );
    } else {
      Alert.alert('Booking Error', res.error || 'Failed to book seat');
    }
  };

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-white">
      <StatusBar
        barStyle="dark-content"
        translucent={false}
        backgroundColor="#FFFFFF"
      />

      <ScrollView
        className="flex-1 bg-slate-50"
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}>
        {/* TOP HERO BANNER (STARTS BELOW WHITE STATUS BAR) */}
        <ImageBackground
          source={{ uri: HERO_ROAD_URI }}
          style={{ height: 150 }}
          className="px-4 pt-3 justify-start"
          resizeMode="cover">
          <View
            style={{ backgroundColor: theme.heroOverlay }}
            className="absolute inset-0"
          />

          <View className="flex-row justify-between items-start mt-2.5">
            <View className="flex-1">
              <View className="flex-row items-center">
                <Ionicons name="leaf" size={22} color={theme.primaryAccent} />
                <Text className="text-[26px] font-extrabold text-white ml-1.5 tracking-tight">
                  OffTo
                  <Text style={{ color: theme.primaryAccent }}>Home</Text>
                </Text>
              </View>
              <Text className="text-[13.5px] font-medium text-slate-100 mt-0.5">
                Plan. Ride. Share Happy.
              </Text>
            </View>

            <View className="flex-row items-center">
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={toggleTheme}
                className="flex-row items-center bg-white/20 border border-white/30 px-2.5 py-1.5 rounded-full mr-2">
                <View
                  style={{ backgroundColor: theme.primaryAccent }}
                  className="w-2.5 h-2.5 rounded-full mr-1.5"
                />
                <Text className="text-[11px] font-bold text-white">
                  {themeName === 'green' ? 'Green' : 'Blue'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.75}
                onPress={() =>
                  Alert.alert('Notifications', 'You have 1 new eco-ride update.')
                }
                className="w-9 h-9 items-center justify-center relative">
                <Ionicons
                  name="notifications-outline"
                  size={24}
                  color="#FFFFFF"
                />
                <View className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border border-white" />
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>

        {/* SEARCH CARD */}
        <View
          className="bg-white rounded-2xl mx-4 -mt-9 px-3.5 pt-1.5 pb-3.5 border border-slate-100"
          style={{ elevation: 4 }}>
          {/* FROM */}
          <View className="flex-row items-center py-2.5 pr-10 border-b border-slate-100">
            <Ionicons name="location-sharp" size={20} color={theme.primary} />
            <View className="flex-1 ml-3">
              <Text className="text-[11px] text-slate-500">From</Text>
              <TextInput
                value={fromCity}
                onChangeText={setFromCity}
                placeholder="Enter pickup city"
                placeholderTextColor="#94A3B8"
                className="text-[15px] font-bold text-slate-900 p-0 mt-0.5"
              />
            </View>
          </View>

          {/* SWAP BUTTON (RIGHT SIDE) */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleSwapCities}
            style={{
              backgroundColor: theme.primarySoft,
              borderColor: theme.primaryBorder,
            }}
            className="absolute right-3.5 top-12 z-10 w-8 h-8 rounded-full border items-center justify-center">
            <Ionicons name="swap-vertical" size={15} color={theme.primary} />
          </TouchableOpacity>

          {/* TO */}
          <View className="flex-row items-center py-2.5 pr-10 border-b border-slate-100">
            <Ionicons name="flag" size={19} color={theme.primary} />
            <View className="flex-1 ml-3">
              <Text className="text-[11px] text-slate-500">To</Text>
              <TextInput
                value={toCity}
                onChangeText={setToCity}
                placeholder="Enter destination city"
                placeholderTextColor="#94A3B8"
                className="text-[15px] font-bold text-slate-900 p-0 mt-0.5"
              />
            </View>
          </View>

          {/* TRAVEL DATE (CALENDAR PICKER) */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => {
              setCalendarMonth(
                new Date(
                  selectedDate.getFullYear(),
                  selectedDate.getMonth(),
                  1,
                ),
              );
              setCalendarVisible(true);
            }}
            className="flex-row items-center py-2.5 border-b border-slate-100">
            <Ionicons name="calendar-outline" size={19} color={theme.primary} />
            <View className="flex-1 ml-3">
              <Text className="text-[11px] text-slate-500">Travel date</Text>
              <Text className="text-[15px] font-bold text-slate-900 mt-0.5">
                {formatDateLabel(selectedDate)}
              </Text>
            </View>
            <View
              style={{ backgroundColor: theme.primarySoft }}
              className="w-8 h-8 rounded-lg items-center justify-center">
              <Ionicons name="calendar" size={16} color={theme.primary} />
            </View>
          </TouchableOpacity>

          {/* PASSENGERS (- / + STEPPER) */}
          <View className="flex-row items-center py-2.5">
            <Ionicons name="people" size={19} color={theme.primary} />
            <View className="flex-1 ml-3">
              <Text className="text-[11px] text-slate-500">Passengers</Text>
              <Text className="text-[15px] font-bold text-slate-900 mt-0.5">
                {passengers} {passengers === 1 ? 'passenger' : 'passengers'}
              </Text>
            </View>
            <View className="flex-row items-center">
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={() => setPassengers(prev => Math.max(1, prev - 1))}
                className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 items-center justify-center">
                <Ionicons name="remove" size={16} color="#334155" />
              </TouchableOpacity>
              <Text className="text-[15px] font-extrabold text-slate-900 mx-3">
                {passengers}
              </Text>
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={() => setPassengers(prev => Math.min(6, prev + 1))}
                style={{
                  backgroundColor: theme.primarySoft,
                  borderColor: theme.primaryBorder,
                }}
                className="w-8 h-8 rounded-lg border items-center justify-center">
                <Ionicons name="add" size={16} color={theme.primary} />
              </TouchableOpacity>
            </View>
          </View>

          {/* SEARCH CTA */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setHasSearched(true)}
            style={{ elevation: 3, backgroundColor: theme.primary }}
            className="mt-2.5 rounded-full py-3.5 flex-row items-center justify-center">
            <Ionicons name="search" size={18} color="#FFFFFF" />
            <Text className="text-white text-[15px] font-bold ml-2">
              Search Rides
            </Text>
          </TouchableOpacity>
        </View>

        {/* AVAILABLE RIDES SECTION HEADER */}
        <View className="flex-row items-start justify-between mx-4 mt-5 mb-2.5">
          <View className="flex-1 pr-2">
            <Text className="text-[17px] font-extrabold text-slate-900">
              Available rides
            </Text>
            <Text className="text-[11.5px] text-slate-500 mt-0.5">
              Only verified eco-carpool rides are shown
            </Text>
          </View>
          <View
            style={{
              backgroundColor: theme.primarySoft,
              borderColor: theme.primaryBorder,
            }}
            className="border px-2.5 py-1 rounded-full">
            <Text
              style={{ color: theme.primaryDark }}
              className="text-[11px] font-semibold">
              {hasSearched ? `${filteredRides.length} found` : 'Example listings'}
            </Text>
          </View>
        </View>

        {/* RIDE CARDS */}
        {filteredRides.map(item => {
          const arrivalTime =
            (item as Ride & { arrivalTime?: string }).arrivalTime || '12:00 PM';
          return (
            <View
              key={item.id}
              className="bg-white rounded-2xl mx-4 mb-3 p-3.5 flex-row items-center border border-slate-100"
              style={{ elevation: 2 }}>
              <Image
                source={{ uri: item.driverAvatar }}
                className="w-13 h-13 rounded-full bg-slate-200"
                style={{ width: 54, height: 54 }}
              />

              <View className="flex-1 ml-3 mr-2">
                <Text className="text-[15.5px] font-extrabold text-slate-900">
                  {item.driverName}
                </Text>

                <View className="flex-row items-center mt-0.5">
                  <MaterialCommunityIcons
                    name="shield-check"
                    size={14}
                    color={theme.primary}
                  />
                  <Text className="text-xs font-bold text-slate-900 ml-1">
                    {item.driverRating}{' '}
                  </Text>
                  <Ionicons name="star" size={12} color="#F59E0B" />
                  <Text
                    style={{ color: theme.primaryDark }}
                    className="text-[11.5px] font-semibold">
                    {' '}
                    • Eco driver
                  </Text>
                </View>

                <View className="flex-row items-center mt-1.5">
                  <View
                    style={{ backgroundColor: theme.primary }}
                    className="w-2 h-2 rounded-full mr-1.5"
                  />
                  <Text
                    className="text-xs font-semibold text-slate-900 shrink"
                    numberOfLines={1}>
                    {item.origin}
                  </Text>
                  <Text className="text-xs text-slate-500"> → </Text>
                  <Ionicons
                    name="location-sharp"
                    size={13}
                    color={theme.primary}
                  />
                  <Text
                    className="text-xs font-semibold text-slate-900 shrink ml-0.5"
                    numberOfLines={1}>
                    {item.destination}
                  </Text>
                </View>

                <View className="flex-row items-center mt-1">
                  <Ionicons name="time-outline" size={13} color="#64748B" />
                  <Text className="text-[11.5px] text-slate-600 ml-1">
                    {item.time}
                  </Text>
                  <Text className="text-[11.5px] text-slate-300 mx-1.5">|</Text>
                  <Ionicons name="flag-outline" size={13} color="#64748B" />
                  <Text className="text-[11.5px] text-slate-600 ml-1">
                    {arrivalTime}
                  </Text>
                </View>
              </View>

              <View className="items-end justify-between">
                <View className="flex-row items-center bg-emerald-50 px-2 py-1 rounded-full">
                  <MaterialCommunityIcons
                    name="seat-recline-normal"
                    size={13}
                    color="#15803D"
                  />
                  <Text className="text-[11px] font-bold text-emerald-700 ml-1">
                    {item.availableSeats}{' '}
                    {item.availableSeats === 1 ? 'seat' : 'seats'} left
                  </Text>
                </View>

                <View className="flex-row items-baseline mt-2">
                  <Text className="text-lg font-extrabold text-slate-900">
                    ₹{item.pricePerSeat}
                  </Text>
                  <Text className="text-[11.5px] text-slate-500"> / seat</Text>
                </View>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => handleOpenBooking(item)}
                  style={{ borderColor: theme.primary }}
                  className="mt-2 border rounded-full px-3.5 py-1">
                  <Text
                    style={{ color: theme.primary }}
                    className="text-xs font-bold">
                    View ride
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        {/* EMPTY STATE CARD */}
        {filteredRides.length === 0 && (
          <View
            style={{
              backgroundColor: theme.primarySoft,
              borderColor: theme.primaryBorder,
            }}
            className="rounded-2xl mx-4 mt-1 p-4 flex-row items-center border">
            <View
              style={{ backgroundColor: theme.primaryBorder }}
              className="w-16 h-14 rounded-xl items-center justify-center">
              <Ionicons name="car" size={38} color={theme.primary} />
            </View>
            <View className="flex-1 ml-3.5">
              <Text className="text-[15px] font-extrabold text-slate-900">
                No rides found
              </Text>
              <Text className="text-xs text-slate-600 mt-0.5 leading-4">
                Try another date or route to find published eco-rides.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* CALENDAR PICKER MODAL */}
      <Modal
        visible={calendarVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCalendarVisible(false)}>
        <View className="flex-1 bg-slate-900/55 justify-center px-5">
          <View className="bg-white rounded-3xl p-4" style={{ elevation: 6 }}>
            <View className="flex-row items-center justify-between mb-3">
              <TouchableOpacity
                onPress={() => handleChangeMonth(-1)}
                className="w-8 h-8 rounded-full bg-slate-100 items-center justify-center">
                <Ionicons name="chevron-back" size={18} color="#334155" />
              </TouchableOpacity>

              <Text className="text-base font-extrabold text-slate-900">
                {FULL_MONTHS[calendarMonth.getMonth()]}{' '}
                {calendarMonth.getFullYear()}
              </Text>

              <TouchableOpacity
                onPress={() => handleChangeMonth(1)}
                className="w-8 h-8 rounded-full bg-slate-100 items-center justify-center">
                <Ionicons name="chevron-forward" size={18} color="#334155" />
              </TouchableOpacity>
            </View>

            <View className="flex-row mb-2">
              {WEEK_DAYS.map(day => (
                <View key={day} className="flex-1 items-center">
                  <Text className="text-[11px] font-bold text-slate-400">
                    {day}
                  </Text>
                </View>
              ))}
            </View>

            <View className="flex-row flex-wrap">
              {calendarCells.map((day, index) => {
                const isSelected =
                  day !== null &&
                  selectedDate.getDate() === day &&
                  selectedDate.getMonth() === calendarMonth.getMonth() &&
                  selectedDate.getFullYear() === calendarMonth.getFullYear();

                return (
                  <View
                    key={index}
                    style={{ width: '14.28%' }}
                    className="items-center py-1">
                    {day !== null ? (
                      <TouchableOpacity
                        activeOpacity={0.75}
                        onPress={() => handleSelectDay(day)}
                        style={
                          isSelected
                            ? { backgroundColor: theme.primary }
                            : undefined
                        }
                        className="w-9 h-9 rounded-full items-center justify-center">
                        <Text
                          className={`text-xs font-bold ${
                            isSelected ? 'text-white' : 'text-slate-800'
                          }`}>
                          {day}
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <View className="w-9 h-9" />
                    )}
                  </View>
                );
              })}
            </View>

            <TouchableOpacity
              onPress={() => setCalendarVisible(false)}
              className="mt-3 py-2.5 rounded-full bg-slate-100 items-center">
              <Text className="text-xs font-bold text-slate-700">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* BOOKING MODAL */}
      {selectedRide && (
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}>
          <View className="flex-1 bg-slate-900/55 justify-end">
            <View className="bg-white rounded-t-3xl p-5">
              <View className="flex-row justify-between items-center">
                <Text className="text-[17px] font-extrabold text-slate-900">
                  Confirm Seat Reservation
                </Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={22} color="#64748B" />
                </TouchableOpacity>
              </View>

              <Text
                style={{ color: theme.primary }}
                className="text-sm font-bold mt-2">
                {selectedRide.origin} → {selectedRide.destination}
              </Text>
              <Text className="text-xs text-slate-500 mt-0.5 mb-3.5">
                Driver: {selectedRide.driverName} ({selectedRide.carModel})
              </Text>

              <View className="flex-row justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200 mb-3">
                <Text className="text-[13px] font-bold text-slate-700">
                  Seats to Reserve:
                </Text>
                <View className="flex-row items-center">
                  <TouchableOpacity
                    className="w-8 h-8 rounded-lg bg-white border border-slate-300 items-center justify-center"
                    onPress={() => setSeatCount(Math.max(1, seatCount - 1))}>
                    <Text className="text-base font-bold text-slate-700">
                      -
                    </Text>
                  </TouchableOpacity>
                  <Text className="text-[15px] font-extrabold text-slate-900 mx-3.5">
                    {seatCount}
                  </Text>
                  <TouchableOpacity
                    className="w-8 h-8 rounded-lg bg-white border border-slate-300 items-center justify-center"
                    onPress={() =>
                      setSeatCount(
                        Math.min(selectedRide.availableSeats, seatCount + 1),
                      )
                    }>
                    <Text className="text-base font-bold text-slate-700">
                      +
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View className="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-4">
                <View className="flex-row justify-between mb-1.5">
                  <Text className="text-xs text-slate-600">Total Fare:</Text>
                  <Text className="text-xs font-extrabold text-slate-900">
                    ₹{(selectedRide.pricePerSeat * seatCount).toFixed(0)}
                  </Text>
                </View>
                <View className="flex-row justify-between border-t border-slate-200 pt-1.5 mb-1.5">
                  <Text
                    style={{ color: theme.primaryDark }}
                    className="text-xs font-extrabold">
                    Advance Deposit (25%):
                  </Text>
                  <Text
                    style={{ color: theme.primaryDark }}
                    className="text-xs font-extrabold">
                    ₹
                    {(selectedRide.pricePerSeat * seatCount * 0.25).toFixed(0)}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-xs text-slate-500">
                    Balance Due at Pickup:
                  </Text>
                  <Text className="text-xs font-extrabold text-slate-900">
                    ₹
                    {(selectedRide.pricePerSeat * seatCount * 0.75).toFixed(0)}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={{ backgroundColor: theme.primary }}
                className="rounded-full py-3.5 items-center"
                onPress={handleConfirmBooking}>
                <Text className="text-white text-sm font-extrabold">
                  Pay ₹
                  {(selectedRide.pricePerSeat * seatCount * 0.25).toFixed(0)}{' '}
                  Advance & Book Seat
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

export default FindRideScreen;
