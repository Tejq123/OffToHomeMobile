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

export const LoginScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  const [loginMode, setLoginMode] = useState<'phone' | 'email'>('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSendOtp = () => {
    if (loginMode === 'phone') {
      if (phone.trim().length < 10) {
        Alert.alert('Invalid Phone', 'Please enter a valid 10-digit phone number.');
        return;
      }
      // TODO: Integrate send-OTP login API here
      navigation.navigate(SCREENS.OTP, {
        phone: `+91 ${phone.trim()}`,
        flow: 'login',
      });
      return;
    }

    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Credentials', 'Please enter your email and password.');
      return;
    }
    // TODO: Integrate email/password login API here
    navigation.navigate(SCREENS.OTP, {
      email: email.trim(),
      flow: 'login',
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
          {/* BRAND HEADER */}
          <View className="flex-row items-center justify-between mt-2 mb-6">
            <View className="flex-row items-center">
              <View
                style={{ backgroundColor: theme.primarySoft }}
                className="w-10 h-10 rounded-2xl items-center justify-center mr-2.5">
                <Ionicons name="leaf" size={22} color={theme.primary} />
              </View>
              <Text className="text-2xl font-extrabold text-slate-900">
                OffTo<Text style={{ color: theme.primary }}>Home</Text>
              </Text>
            </View>

            <TouchableOpacity
              onPress={() =>
                navigation.reset({
                  index: 0,
                  routes: [{ name: SCREENS.DASHBOARD }],
                })
              }>
              <Text
                style={{ color: theme.primary }}
                className="text-xs font-bold">
                Skip →
              </Text>
            </TouchableOpacity>
          </View>

          {/* TITLE */}
          <Text className="text-[26px] font-extrabold text-slate-900">
            Welcome back
          </Text>
          <Text className="text-sm text-slate-500 mt-1 mb-6">
            Sign in to book or share eco-friendly carpool rides.
          </Text>

          {/* MODE SWITCHER */}
          <View className="flex-row bg-slate-200/70 p-1 rounded-2xl mb-5">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setLoginMode('phone')}
              className={`flex-1 py-2.5 rounded-xl items-center ${
                loginMode === 'phone' ? 'bg-white' : ''
              }`}
              style={loginMode === 'phone' ? { elevation: 1 } : undefined}>
              <Text
                style={
                  loginMode === 'phone' ? { color: theme.primary } : undefined
                }
                className={`text-xs font-bold ${
                  loginMode === 'phone' ? '' : 'text-slate-600'
                }`}>
                Phone + OTP
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setLoginMode('email')}
              className={`flex-1 py-2.5 rounded-xl items-center ${
                loginMode === 'email' ? 'bg-white' : ''
              }`}
              style={loginMode === 'email' ? { elevation: 1 } : undefined}>
              <Text
                style={
                  loginMode === 'email' ? { color: theme.primary } : undefined
                }
                className={`text-xs font-bold ${
                  loginMode === 'email' ? '' : 'text-slate-600'
                }`}>
                Email & Password
              </Text>
            </TouchableOpacity>
          </View>

          {/* FORM CARD */}
          <View
            className="bg-white rounded-2xl p-4 border border-slate-100 mb-5"
            style={{ elevation: 2 }}>
            {loginMode === 'phone' ? (
              <View>
                <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
                  Mobile Number
                </Text>
                <View className="flex-row items-center bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                  <Text className="text-sm font-bold text-slate-700 mr-2.5 pr-2.5 border-r border-slate-300">
                    +91
                  </Text>
                  <TextInput
                    className="flex-1 text-sm font-bold text-slate-900 p-0"
                    placeholder="Enter 10-digit number"
                    placeholderTextColor="#94A3B8"
                    keyboardType="phone-pad"
                    maxLength={10}
                    value={phone}
                    onChangeText={setPhone}
                  />
                </View>
              </View>
            ) : (
              <View>
                <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
                  Email Address
                </Text>
                <TextInput
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-900 mb-3.5"
                  placeholder="you@example.com"
                  placeholderTextColor="#94A3B8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />

                <Text className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
                  Password
                </Text>
                <View className="flex-row items-center bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                  <TextInput
                    className="flex-1 text-sm font-semibold text-slate-900 p-0"
                    placeholder="Enter your password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(prev => !prev)}>
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color="#64748B"
                    />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSendOtp}
            style={{ backgroundColor: theme.primary, elevation: 3 }}
            className="rounded-full py-4 flex-row items-center justify-center">
            <Text className="text-white text-[15px] font-extrabold mr-1.5">
              {loginMode === 'phone' ? 'Send OTP' : 'Sign In & Verify'}
            </Text>
            <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
          </TouchableOpacity>

          {/* REGISTER LINK */}
          <View className="flex-row justify-center items-center mt-auto pt-8 pb-4">
            <Text className="text-xs text-slate-500">
              Don&apos;t have an account?{' '}
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate(SCREENS.REGISTER)}>
              <Text
                style={{ color: theme.primary }}
                className="text-xs font-extrabold">
                Create Account
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default LoginScreen;
