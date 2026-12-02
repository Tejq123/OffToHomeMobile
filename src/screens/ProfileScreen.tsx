import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const ProfileScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView className="p-4" showsVerticalScrollIndicator={false}>
        {/* PROFILE HEADER */}
        <View className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm items-center mb-4">
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop' }}
            className="w-20 h-20 rounded-full border-2 border-emerald-500 mb-3"
          />
          <Text className="text-lg font-black text-slate-900">Alex Morgan</Text>
          <Text className="text-xs text-slate-400">alex.morgan@example.com • +1 (555) 019-2834</Text>

          <View className="flex-row items-center gap-2 mt-3">
            <View className="bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              <Text className="text-[11px] font-bold text-emerald-800">✓ Govt. ID Verified</Text>
            </View>
            <View className="bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              <Text className="text-[11px] font-bold text-amber-800">★ 5.0 Rating (18 rides)</Text>
            </View>
          </View>
        </View>

        {/* ESCROW TRUST SCORE CARD */}
        <View className="bg-gradient-to-br from-emerald-500 to-teal-700 p-5 rounded-2xl shadow-md text-white mb-4">
          <Text className="text-white text-xs font-bold uppercase tracking-wider opacity-90">
            Escrow Trust Score
          </Text>
          <Text className="text-white text-3xl font-black my-1">98 / 100</Text>
          <Text className="text-emerald-100 text-xs leading-4">
            Based on 100% on-time arrivals, 0 last-minute cancellations, and prompt Dual-OTP handshakes.
          </Text>
        </View>

        {/* SETTINGS MENU */}
        <View className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <TouchableOpacity className="p-4 border-b border-slate-100 flex-row justify-between items-center">
            <Text className="text-xs font-bold text-slate-800">🚗 My Registered Vehicles</Text>
            <Text className="text-xs text-slate-400">Tesla Model 3 &bull; Edit &rarr;</Text>
          </TouchableOpacity>
          <TouchableOpacity className="p-4 border-b border-slate-100 flex-row justify-between items-center">
            <Text className="text-xs font-bold text-slate-800">💳 Linked Bank & Payment Methods</Text>
            <Text className="text-xs text-slate-400">Visa ending 4821 &rarr;</Text>
          </TouchableOpacity>
          <TouchableOpacity className="p-4 border-b border-slate-100 flex-row justify-between items-center">
            <Text className="text-xs font-bold text-slate-800">🛡️ Dual-Advance Escrow Rules & FAQ</Text>
            <Text className="text-xs text-slate-400">View &rarr;</Text>
          </TouchableOpacity>
          <TouchableOpacity className="p-4 flex-row justify-between items-center">
            <Text className="text-xs font-bold text-rose-600">Log Out</Text>
            <Text className="text-xs text-rose-400">&rarr;</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
