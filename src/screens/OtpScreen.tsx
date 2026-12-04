import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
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

const OTP_LENGTH = 4;

export const OtpScreen = ({ navigation, route }: any) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  const { phone, email, flow = 'login' } = route?.params || {};
  const targetLabel = phone || email || 'your mobile number';

  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const inputsRef = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(id);
  }, [timer]);

  const handleChangeDigit = (text: string, index: number) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    const updated = [...otp];
    updated[index] = cleaned.slice(-1);
    setOtp(updated);

    if (cleaned && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    // TODO: Integrate resend-OTP API here
    setOtp(['', '', '', '']);
    setTimer(30);
    inputsRef.current[0]?.focus();
    Alert.alert('OTP Sent', `A new 4-digit code was sent to ${targetLabel}.`);
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) {
      Alert.alert('Incomplete OTP', 'Please enter the 4-digit verification code.');
      return;
    }

    // TODO: Integrate verify-OTP API here (code, phone/email, flow)
    navigation.reset({
      index: 0,
      routes: [{ name: SCREENS.DASHBOARD }],
    });
  };

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-white">
      <StatusBar
        barStyle="dark-content"
        translucent={false}
        backgroundColor="#FFFFFF"
      />

      <View className="flex-1 bg-slate-50 px-5 pt-5">
        {/* BACK BUTTON */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-9 h-9 rounded-full bg-white border border-slate-200 items-center justify-center mb-6">
          <Ionicons name="arrow-back" size={18} color="#0F172A" />
        </TouchableOpacity>

        {/* ICON & HEADING */}
        <View
          style={{ backgroundColor: theme.primarySoft }}
          className="w-14 h-14 rounded-2xl items-center justify-center mb-4">
          <Ionicons name="shield-checkmark" size={28} color={theme.primary} />
        </View>

        <Text className="text-[26px] font-extrabold text-slate-900">
          Verify OTP
        </Text>
        <Text className="text-sm text-slate-500 mt-1.5 leading-5">
          Enter the 4-digit code sent to{' '}
          <Text className="font-bold text-slate-800">{targetLabel}</Text>
          {flow === 'register' ? ' to complete registration.' : '.'}
        </Text>

        {/* OTP INPUT BOXES */}
        <View className="flex-row justify-between my-8 px-2">
          {otp.map((digit, index) => {
            const isFilled = digit.length > 0;
            return (
              <TextInput
                key={index}
                ref={ref => {
                  inputsRef.current[index] = ref;
                }}
                value={digit}
                onChangeText={text => handleChangeDigit(text, index)}
                onKeyPress={({ nativeEvent }) =>
                  handleKeyPress(nativeEvent.key, index)
                }
                keyboardType="number-pad"
                maxLength={1}
                style={{
                  borderColor: isFilled ? theme.primary : '#CBD5E1',
                  backgroundColor: isFilled ? theme.primarySoft : '#FFFFFF',
                }}
                className="w-16 h-16 rounded-2xl border-2 text-center text-2xl font-extrabold text-slate-900"
              />
            );
          })}
        </View>

        {/* VERIFY BUTTON */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleVerify}
          style={{ backgroundColor: theme.primary, elevation: 3 }}
          className="rounded-full py-4 flex-row items-center justify-center">
          <Text className="text-white text-[15px] font-extrabold mr-1.5">
            Verify & Continue
          </Text>
          <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
        </TouchableOpacity>

        {/* RESEND ROW */}
        <View className="flex-row justify-center items-center mt-6">
          <Text className="text-xs text-slate-500">
            Didn&apos;t receive the code?{' '}
          </Text>
          {timer > 0 ? (
            <Text className="text-xs font-bold text-slate-700">
              Resend in {timer}s
            </Text>
          ) : (
            <TouchableOpacity onPress={handleResend}>
              <Text
                style={{ color: theme.primary }}
                className="text-xs font-extrabold">
                Resend OTP
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

export default OtpScreen;
