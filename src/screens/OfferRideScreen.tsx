import React, { useState } from 'react';
import {
  Alert,
  Image,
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

const TOTAL_STEPS = 3;
const QUICK_PRICES = ['300', '450', '600', '800'];
const QUICK_TIMES = ['07:30 AM', '08:30 AM', '10:00 AM', '05:30 PM'];
const SAMPLE_RC_URI =
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80';

export const OfferRideScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const { publishRide } = useRides();
  const { theme } = useTheme();

  const [step, setStep] = useState(1);

  // Step 1: Where you start & end
  const [origin, setOrigin] = useState('');
  const [originLandmark, setOriginLandmark] = useState('');
  const [destination, setDestination] = useState('');
  const [destinationLandmark, setDestinationLandmark] = useState('');
  const [waypoints, setWaypoints] = useState('');

  // Step 2: When, vehicle, vehicle number & RC photo
  const [date, setDate] = useState('Sat, 20 Dec 2026');
  const [time, setTime] = useState('08:30 AM');
  const [carModel, setCarModel] = useState('Hyundai Creta EV');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [rcPhotoUri, setRcPhotoUri] = useState<string | null>(null);

  // Step 3: How many persons & max amount
  const [seats, setSeats] = useState(2);
  const [pricePerSeat, setPricePerSeat] = useState('450');
  const [instantBook, setInstantBook] = useState(true);
  const [acAvailable, setAcAvailable] = useState(true);
  const [luggageAllowed, setLuggageAllowed] = useState(true);

  const handleAttachRcPhoto = () => {
    Alert.alert(
      'Upload RC Photo',
      'Choose how you want to attach your Vehicle Registration Certificate (RC):',
      [
        {
          text: 'Take Photo',
          onPress: () => setRcPhotoUri(SAMPLE_RC_URI),
        },
        {
          text: 'Choose from Gallery',
          onPress: () => setRcPhotoUri(SAMPLE_RC_URI),
        },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  };

  const handleNext = () => {
    if (step === 1) {
      if (!origin.trim() || !destination.trim()) {
        Alert.alert(
          'Route Required',
          'Please answer where you start and where you end.',
        );
        return;
      }
    }
    if (step === 2) {
      if (
        !date.trim() ||
        !time.trim() ||
        !carModel.trim() ||
        !vehicleNumber.trim()
      ) {
        Alert.alert(
          'Vehicle Details Required',
          'Please enter departure date, time, car model, and vehicle number.',
        );
        return;
      }
      if (!rcPhotoUri) {
        Alert.alert(
          'RC Photo Required',
          'Please upload your Vehicle RC photo to verify your ride.',
        );
        return;
      }
    }
    setStep(prev => Math.min(TOTAL_STEPS, prev + 1));
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handlePublish = () => {
    const price = parseFloat(pricePerSeat);
    if (isNaN(price) || price <= 0) {
      Alert.alert(
        'Invalid Amount',
        'Please enter a valid max amount per seat.',
      );
      return;
    }

    publishRide({
      driverName: 'Teja Chalapareddy (You)',
      carModel: `${carModel.trim()} (${vehicleNumber.trim().toUpperCase()})`,
      origin: origin.trim(),
      originLandmark: originLandmark.trim() || 'City Center',
      destination: destination.trim(),
      destinationLandmark: destinationLandmark.trim() || 'Main Drop Point',
      date: date.trim(),
      time: time.trim(),
      totalSeats: seats,
      availableSeats: seats,
      pricePerSeat: price,
      advancePercentage: 25,
    });

    Alert.alert(
      'Eco-Ride Published!',
      `Your ride from ${origin.trim()} to ${destination.trim()} (${vehicleNumber
        .trim()
        .toUpperCase()}) for ${seats} passenger${
        seats > 1 ? 's' : ''
      } at ₹${price}/seat is now live.`,
      [
        {
          text: 'View Rides',
          onPress: () => navigation.navigate('Find'),
        },
      ],
    );

    setStep(1);
    setOrigin('');
    setOriginLandmark('');
    setDestination('');
    setDestinationLandmark('');
    setWaypoints('');
    setVehicleNumber('');
    setRcPhotoUri(null);
  };

  const numericPrice = parseFloat(pricePerSeat) || 0;
  const maxEarnings = numericPrice * seats;

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-white">
      <StatusBar
        barStyle="dark-content"
        translucent={false}
        backgroundColor="#FFFFFF"
      />

      {/* TOP HEADER + PROGRESS */}
      <View className="px-4 pt-3 pb-3 bg-white border-b border-slate-100">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <View
              style={{ backgroundColor: theme.primarySoft }}
              className="w-8 h-8 rounded-xl items-center justify-center mr-2">
              <Ionicons name="leaf" size={18} color={theme.primary} />
            </View>
            <View>
              <Text className="text-lg font-extrabold text-slate-900">
                Offer an Eco-Ride
              </Text>
              <Text className="text-[11px] text-slate-500">
                Step {step} of {TOTAL_STEPS} • Answer a few quick questions
              </Text>
            </View>
          </View>

          <View
            style={{
              backgroundColor: theme.primarySoft,
              borderColor: theme.primaryBorder,
            }}
            className="border px-2.5 py-1 rounded-full">
            <Text
              style={{ color: theme.primaryDark }}
              className="text-[11px] font-bold">
              {Math.round((step / TOTAL_STEPS) * 100)}%
            </Text>
          </View>
        </View>

        {/* STEP PROGRESS BAR */}
        <View className="flex-row mt-3">
          {[1, 2, 3].map(idx => (
            <View
              key={idx}
              style={{
                backgroundColor: idx <= step ? theme.primary : '#E2E8F0',
              }}
              className={`flex-1 h-1.5 rounded-full ${
                idx < TOTAL_STEPS ? 'mr-1.5' : ''
              }`}
            />
          ))}
        </View>
      </View>

      <ScrollView
        className="flex-1 bg-slate-50"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}>
        {/* STEP 1: START & END */}
        {step === 1 && (
          <View>
            {/* Q1: WHERE DO YOU START? */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100 mb-3.5"
              style={{ elevation: 2 }}>
              <View className="flex-row items-center mb-2">
                <View
                  style={{ backgroundColor: theme.primarySoft }}
                  className="w-7 h-7 rounded-full items-center justify-center mr-2.5">
                  <Ionicons
                    name="location-sharp"
                    size={16}
                    color={theme.primary}
                  />
                </View>
                <Text className="text-[15px] font-extrabold text-slate-900 flex-1">
                  Where are you starting from?
                </Text>
              </View>

              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-900 mb-2.5"
                placeholder="City (e.g. Hyderabad)"
                placeholderTextColor="#94A3B8"
                value={origin}
                onChangeText={setOrigin}
              />
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                placeholder="Exact pickup landmark (e.g. Gachibowli Circle)"
                placeholderTextColor="#94A3B8"
                value={originLandmark}
                onChangeText={setOriginLandmark}
              />
            </View>

            {/* Q2: WHERE DO YOU END? */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100 mb-3.5"
              style={{ elevation: 2 }}>
              <View className="flex-row items-center mb-2">
                <View
                  style={{ backgroundColor: theme.primarySoft }}
                  className="w-7 h-7 rounded-full items-center justify-center mr-2.5">
                  <Ionicons name="flag" size={15} color={theme.primary} />
                </View>
                <Text className="text-[15px] font-extrabold text-slate-900 flex-1">
                  Where are you heading to?
                </Text>
              </View>

              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-900 mb-2.5"
                placeholder="Destination city (e.g. Vijayawada)"
                placeholderTextColor="#94A3B8"
                value={destination}
                onChangeText={setDestination}
              />
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                placeholder="Drop-off landmark (e.g. Benz Circle)"
                placeholderTextColor="#94A3B8"
                value={destinationLandmark}
                onChangeText={setDestinationLandmark}
              />
            </View>

            {/* Q3: OPTIONAL STOPS */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100"
              style={{ elevation: 2 }}>
              <View className="flex-row items-center mb-2">
                <View className="w-7 h-7 rounded-full bg-slate-100 items-center justify-center mr-2.5">
                  <Ionicons name="git-branch-outline" size={16} color="#475569" />
                </View>
                <Text className="text-[15px] font-extrabold text-slate-900 flex-1">
                  Any stops along the way? (Optional)
                </Text>
              </View>

              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                placeholder="e.g. Suryapet, Kodad"
                placeholderTextColor="#94A3B8"
                value={waypoints}
                onChangeText={setWaypoints}
              />
            </View>
          </View>
        )}

        {/* STEP 2: WHEN, VEHICLE, VEHICLE NUMBER & RC PHOTO */}
        {step === 2 && (
          <View>
            {/* Q4: DEPARTURE DATE & TIME */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100 mb-3.5"
              style={{ elevation: 2 }}>
              <View className="flex-row items-center mb-2.5">
                <View
                  style={{ backgroundColor: theme.primarySoft }}
                  className="w-7 h-7 rounded-full items-center justify-center mr-2.5">
                  <Ionicons
                    name="calendar-outline"
                    size={16}
                    color={theme.primary}
                  />
                </View>
                <Text className="text-[15px] font-extrabold text-slate-900 flex-1">
                  When are you departing?
                </Text>
              </View>

              <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1">
                Travel Date
              </Text>
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 mb-3"
                value={date}
                onChangeText={setDate}
                placeholder="Sat, 20 Dec 2026"
                placeholderTextColor="#94A3B8"
              />

              <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
                Departure Time
              </Text>
              <View className="flex-row flex-wrap mb-2">
                {QUICK_TIMES.map(t => {
                  const selected = time === t;
                  return (
                    <TouchableOpacity
                      key={t}
                      onPress={() => setTime(t)}
                      style={
                        selected
                          ? {
                              backgroundColor: theme.primary,
                              borderColor: theme.primary,
                            }
                          : undefined
                      }
                      className={`mr-2 mb-2 px-3 py-1.5 rounded-full border ${
                        selected ? '' : 'bg-slate-50 border-slate-200'
                      }`}>
                      <Text
                        className={`text-xs font-bold ${
                          selected ? 'text-white' : 'text-slate-700'
                        }`}>
                        {t}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                value={time}
                onChangeText={setTime}
                placeholder="Or enter custom time"
                placeholderTextColor="#94A3B8"
              />
            </View>

            {/* Q5: VEHICLE MODEL & NUMBER */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100 mb-3.5"
              style={{ elevation: 2 }}>
              <View className="flex-row items-center mb-2.5">
                <View
                  style={{ backgroundColor: theme.primarySoft }}
                  className="w-7 h-7 rounded-full items-center justify-center mr-2.5">
                  <Ionicons name="car-sport" size={16} color={theme.primary} />
                </View>
                <Text className="text-[15px] font-extrabold text-slate-900 flex-1">
                  Vehicle Details & Number
                </Text>
              </View>

              <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1">
                Car Model
              </Text>
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 mb-3"
                value={carModel}
                onChangeText={setCarModel}
                placeholder="e.g. Hyundai Creta EV, Maruti Swift"
                placeholderTextColor="#94A3B8"
              />

              <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1">
                Vehicle Registration Number *
              </Text>
              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 tracking-wider"
                value={vehicleNumber}
                onChangeText={text => setVehicleNumber(text.toUpperCase())}
                autoCapitalize="characters"
                placeholder="e.g. TS 09 AB 1234"
                placeholderTextColor="#94A3B8"
              />
            </View>

            {/* Q6: RC PHOTO UPLOAD */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100"
              style={{ elevation: 2 }}>
              <View className="flex-row items-center mb-2.5">
                <View
                  style={{ backgroundColor: theme.primarySoft }}
                  className="w-7 h-7 rounded-full items-center justify-center mr-2.5">
                  <Ionicons
                    name="document-text-outline"
                    size={16}
                    color={theme.primary}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-[15px] font-extrabold text-slate-900">
                    Upload Vehicle RC Photo *
                  </Text>
                  <Text className="text-[11px] text-slate-500">
                    Required for driver & passenger safety verification
                  </Text>
                </View>
              </View>

              {rcPhotoUri ? (
                <View
                  style={{
                    backgroundColor: theme.primarySoft,
                    borderColor: theme.primaryBorder,
                  }}
                  className="rounded-xl border p-2.5">
                  <Image
                    source={{ uri: rcPhotoUri }}
                    className="w-full h-32 rounded-lg bg-slate-200"
                    resizeMode="cover"
                  />
                  <View className="flex-row items-center justify-between mt-2.5">
                    <View className="flex-row items-center">
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={theme.primary}
                      />
                      <Text
                        style={{ color: theme.primaryDark }}
                        className="text-xs font-bold ml-1.5">
                        RC Photo Attached
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <TouchableOpacity
                        onPress={handleAttachRcPhoto}
                        className="mr-3">
                        <Text
                          style={{ color: theme.primary }}
                          className="text-xs font-bold">
                          Change
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setRcPhotoUri(null)}>
                        <Text className="text-xs font-bold text-rose-600">
                          Remove
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleAttachRcPhoto}
                  style={{
                    backgroundColor: theme.primarySoft,
                    borderColor: theme.primaryBorder,
                  }}
                  className="border border-dashed rounded-xl py-6 items-center justify-center">
                  <Ionicons
                    name="cloud-upload-outline"
                    size={30}
                    color={theme.primary}
                  />
                  <Text
                    style={{ color: theme.primaryDark }}
                    className="text-xs font-extrabold mt-2">
                    Tap to Upload RC Photo
                  </Text>
                  <Text className="text-[11px] text-slate-500 mt-0.5">
                    Front side of Registration Certificate (JPG / PNG)
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {/* STEP 3: PASSENGERS, MAX AMOUNT & PREFERENCES */}
        {step === 3 && (
          <View>
            {/* HOW MANY PERSONS WILL YOU ACCEPT? */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100 mb-3.5"
              style={{ elevation: 2 }}>
              <View className="flex-row items-center mb-2.5">
                <View
                  style={{ backgroundColor: theme.primarySoft }}
                  className="w-7 h-7 rounded-full items-center justify-center mr-2.5">
                  <Ionicons name="people" size={16} color={theme.primary} />
                </View>
                <Text className="text-[15px] font-extrabold text-slate-900 flex-1">
                  How many persons will you accept?
                </Text>
              </View>

              <View className="flex-row">
                {[1, 2, 3, 4].map((num, idx) => {
                  const selected = seats === num;
                  return (
                    <TouchableOpacity
                      key={num}
                      onPress={() => setSeats(num)}
                      style={
                        selected
                          ? {
                              backgroundColor: theme.primary,
                              borderColor: theme.primary,
                            }
                          : undefined
                      }
                      className={`flex-1 py-3 items-center rounded-xl border ${
                        idx < 3 ? 'mr-2' : ''
                      } ${selected ? '' : 'bg-slate-50 border-slate-200'}`}>
                      <Text
                        className={`text-base font-extrabold ${
                          selected ? 'text-white' : 'text-slate-800'
                        }`}>
                        {num}
                      </Text>
                      <Text
                        className={`text-[10px] font-semibold mt-0.5 ${
                          selected ? 'text-white/90' : 'text-slate-500'
                        }`}>
                        {num === 1 ? 'Person' : 'Persons'}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* MAX AMOUNT PER SEAT */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100 mb-3.5"
              style={{ elevation: 2 }}>
              <View className="flex-row items-center mb-2.5">
                <View
                  style={{ backgroundColor: theme.primarySoft }}
                  className="w-7 h-7 rounded-full items-center justify-center mr-2.5">
                  <MaterialCommunityIcons
                    name="currency-inr"
                    size={17}
                    color={theme.primary}
                  />
                </View>
                <Text className="text-[15px] font-extrabold text-slate-900 flex-1">
                  Max amount per seat (₹)?
                </Text>
              </View>

              <View className="flex-row mb-2.5">
                {QUICK_PRICES.map((amt, idx) => {
                  const selected = pricePerSeat === amt;
                  return (
                    <TouchableOpacity
                      key={amt}
                      onPress={() => setPricePerSeat(amt)}
                      style={
                        selected
                          ? {
                              backgroundColor: theme.primary,
                              borderColor: theme.primary,
                            }
                          : undefined
                      }
                      className={`flex-1 py-2 items-center rounded-full border ${
                        idx < QUICK_PRICES.length - 1 ? 'mr-2' : ''
                      } ${selected ? '' : 'bg-slate-50 border-slate-200'}`}>
                      <Text
                        className={`text-xs font-bold ${
                          selected ? 'text-white' : 'text-slate-700'
                        }`}>
                        ₹{amt}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <TextInput
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900"
                keyboardType="numeric"
                value={pricePerSeat}
                onChangeText={setPricePerSeat}
                placeholder="Enter custom amount in ₹"
                placeholderTextColor="#94A3B8"
              />

              <View
                style={{
                  backgroundColor: theme.primarySoft,
                  borderColor: theme.primaryBorder,
                }}
                className="mt-3 border rounded-xl p-3 flex-row justify-between items-center">
                <Text
                  style={{ color: theme.primaryDark }}
                  className="text-xs font-semibold">
                  Max trip contribution ({seats} × ₹{numericPrice}):
                </Text>
                <Text
                  style={{ color: theme.primaryDark }}
                  className="text-base font-extrabold">
                  ₹{maxEarnings}
                </Text>
              </View>
            </View>

            {/* RIDE PREFERENCES */}
            <View
              className="bg-white rounded-2xl p-4 border border-slate-100"
              style={{ elevation: 2 }}>
              <Text className="text-[15px] font-extrabold text-slate-900 mb-2.5">
                Ride preferences
              </Text>

              <TouchableOpacity
                onPress={() => setInstantBook(!instantBook)}
                className="flex-row items-center justify-between py-2 border-b border-slate-100">
                <Text className="text-xs font-semibold text-slate-700">
                  Instant booking approval
                </Text>
                <Ionicons
                  name={instantBook ? 'checkbox' : 'square-outline'}
                  size={20}
                  color={instantBook ? theme.primary : '#94A3B8'}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setAcAvailable(!acAvailable)}
                className="flex-row items-center justify-between py-2 border-b border-slate-100">
                <Text className="text-xs font-semibold text-slate-700">
                  Air Conditioning (AC) available
                </Text>
                <Ionicons
                  name={acAvailable ? 'checkbox' : 'square-outline'}
                  size={20}
                  color={acAvailable ? theme.primary : '#94A3B8'}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setLuggageAllowed(!luggageAllowed)}
                className="flex-row items-center justify-between pt-2">
                <Text className="text-xs font-semibold text-slate-700">
                  Medium luggage allowed
                </Text>
                <Ionicons
                  name={luggageAllowed ? 'checkbox' : 'square-outline'}
                  size={20}
                  color={luggageAllowed ? theme.primary : '#94A3B8'}
                />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* NAVIGATION BUTTONS */}
        <View className="flex-row mt-5">
          {step > 1 && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleBack}
              className="flex-1 mr-2.5 bg-white border border-slate-300 rounded-full py-3.5 items-center">
              <Text className="text-sm font-bold text-slate-700">Back</Text>
            </TouchableOpacity>
          )}

          {step < TOTAL_STEPS ? (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleNext}
              style={{ elevation: 2, backgroundColor: theme.primary }}
              className="flex-1 rounded-full py-3.5 flex-row items-center justify-center">
              <Text className="text-white text-sm font-extrabold mr-1.5">
                Next Question
              </Text>
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handlePublish}
              style={{ elevation: 2, backgroundColor: theme.primary }}
              className="flex-1 rounded-full py-3.5 flex-row items-center justify-center">
              <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
              <Text className="text-white text-sm font-extrabold ml-1.5">
                Publish Eco-Ride
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default OfferRideScreen;
