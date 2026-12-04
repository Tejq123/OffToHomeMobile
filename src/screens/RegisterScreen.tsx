import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SCREENS } from '../commons/types';
import { useTheme } from '../context/ThemeContext';

const ROLES: ('Passenger' | 'Driver' | 'Both')[] = [
  'Passenger',
  'Driver',
  'Both',
];

export const RegisterScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'Passenger' | 'Driver' | 'Both'>('Both');

  const handleRegister = () => {
    if (!fullName.trim() || phone.trim().length < 10 || !email.trim()) {
      Alert.alert(
        'Required Fields',
        'Please enter your full name, 10-digit phone number, and email.',
      );
      return;
    }
    if (password.trim().length < 6) {
      Alert.alert(
        'Weak Password',
        'Please enter a password with at least 6 characters.',
      );
      return;
    }

    // TODO: Integrate registration API here
    navigation.navigate(SCREENS.OTP, {
      phone: `+91 ${phone.trim()}`,
      email: email.trim(),
      flow: 'register',
    });
  };

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-white">
      <StatusBar
        barStyle="dark-content"
        translucent={false}
        backgroundColor="#FFFFFF"
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 bg-slate-50">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, padding: 20 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* BACK BUTTON */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-9 h-9 rounded-full bg-white border border-slate-200 items-center justify-center mb-4">
            <Ionicons name="arrow-back" size={18} color="#0F172A" />
          </TouchableOpacity>

          <Text className="text-[26px] font-extrabold text-slate-900">
            Create Account
          </Text>
          <Text className="text-sm text-slate-500 mt-1 mb-5">
            Join OffToHome and start sharing eco-friendly rides.
          </Text>

          {/* FORM CARD */}
          <View
            className="bg-white rounded-2xl p-4 border border-slate-100 mb-5"
            style={{ elevation: 2 }}>
            <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
              Full Name *
            </Text>
            <TextInput
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 mb-3.5"
              placeholder="e.g. Teja Chalapareddy"
              placeholderTextColor="#94A3B8"
              value={fullName}
              onChangeText={setFullName}
            />

            <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
              Mobile Number *
            </Text>
            <View className="flex-row items-center bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 mb-3.5">
              <Text className="text-sm font-bold text-slate-700 mr-2.5 pr-2.5 border-r border-slate-300">
                +91
              </Text>
              <TextInput
                className="flex-1 text-sm font-bold text-slate-900 p-0"
                placeholder="10-digit mobile number"
                placeholderTextColor="#94A3B8"
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
              Email Address *
            </Text>
            <TextInput
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 mb-3.5"
              placeholder="teja@gmail.com"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
              Password *
            </Text>
            <View className="flex-row items-center bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 mb-4">
              <TextInput
                className="flex-1 text-sm font-semibold text-slate-900 p-0"
                placeholder="Min. 6 characters"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(prev => !prev)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#64748B"
                />
              </TouchableOpacity>
            </View>

            <Text className="text-[11px] font-bold text-slate-500 uppercase mb-2">
              I plan to use OffToHome as
            </Text>
            <View className="flex-row">
              {ROLES.map((item, idx) => {
                const selected = role === item;
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setRole(item)}
                    style={
                      selected
                        ? {
                            backgroundColor: theme.primary,
                            borderColor: theme.primary,
                          }
                        : undefined
                    }
                    className={`flex-1 py-2 items-center rounded-xl border ${
                      idx < ROLES.length - 1 ? 'mr-2' : ''
                    } ${selected ? '' : 'bg-slate-50 border-slate-200'}`}>
                    <Text
                      className={`text-xs font-bold ${
                        selected ? 'text-white' : 'text-slate-700'
                      }`}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleRegister}
            style={{ backgroundColor: theme.primary, elevation: 3 }}
            className="rounded-full py-4 flex-row items-center justify-center">
            <Text className="text-white text-[15px] font-extrabold mr-1.5">
              Continue & Verify OTP
            </Text>
            <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
          </TouchableOpacity>

          {/* LOGIN LINK */}
          <View className="flex-row justify-center items-center mt-auto pt-6 pb-4">
            <Text className="text-xs text-slate-500">
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate(SCREENS.LOGIN)}>
              <Text
                style={{ color: theme.primary }}
                className="text-xs font-extrabold">
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default RegisterScreen;
