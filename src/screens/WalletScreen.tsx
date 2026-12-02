import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRides } from '../context/RideContext';
import { LedgerEntry } from '../types';

export const WalletScreen = () => {
  const { wallet } = useRides();

  const handleWithdraw = () => {
    Alert.alert(
      'Bank Withdrawal',
      `$${wallet.availableBalance.toFixed(2)} is available to transfer to your linked bank account.\nFunds locked in Escrow ($${wallet.escrowBalance.toFixed(2)}) will release upon trip completions.`
    );
  };

  const renderLedgerItem = ({ item }: { item: LedgerEntry }) => (
    <View className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-sm flex-row justify-between mb-2.5">
      <View className="flex-1">
        <View className="flex-row items-center gap-1.5 mb-1">
          <Text className={`text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded ${item.role === 'DRIVER' ? 'bg-teal-600' : 'bg-emerald-600'}`}>
            {item.role}
          </Text>
          <Text className="text-xs font-bold text-slate-500">{item.ref}</Text>
        </View>
        <Text className="text-xs font-bold text-slate-800">{item.purpose}</Text>
        <Text className="text-[10px] text-slate-400 mt-0.5">{item.date}</Text>
      </View>
      <View className="items-end justify-center">
        <Text className="text-sm font-extrabold text-slate-900">{item.amount}</Text>
        <Text className={`text-[10px] font-bold mt-0.5 ${item.status === 'HELD_ESCROW' ? 'text-amber-600' : 'text-emerald-600'}`}>
          {item.status}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* HEADER */}
      <View className="bg-white px-4 py-3 border-b border-slate-200 shadow-sm">
        <Text className="text-xl font-extrabold text-slate-900">Wallet & Escrow Vault</Text>
        <Text className="text-[11px] text-slate-500">Mutual financial protection powered by smart escrow ledger.</Text>
      </View>

      <FlatList
        data={wallet.ledger}
        keyExtractor={item => item.id}
        renderItem={renderLedgerItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        ListHeaderComponent={
          <View className="mb-3">
            {/* AVAILABLE BALANCE */}
            <View className="bg-white rounded-2xl p-4.5 border border-slate-200 shadow-sm mb-3">
              <Text className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase">
                Available Wallet Balance
              </Text>
              <Text className="text-3xl font-black text-slate-900 my-1">
                ${wallet.availableBalance.toFixed(2)}
              </Text>
              <TouchableOpacity
                className="bg-emerald-600 px-4 py-2 rounded-xl self-start mt-1"
                onPress={handleWithdraw}>
                <Text className="text-white text-xs font-bold">Transfer to Bank &rarr;</Text>
              </TouchableOpacity>
            </View>

            {/* ESCROW BALANCE */}
            <View className="bg-emerald-50 rounded-2xl p-4 border border-emerald-300 mb-4">
              <View className="flex-row justify-between items-center">
                <Text className="text-[10px] font-extrabold text-emerald-800 tracking-wider uppercase">
                  Locked in Dual-Advance Escrow
                </Text>
                <Text className="text-xl font-black text-emerald-950">
                  ${wallet.escrowBalance.toFixed(2)}
                </Text>
              </View>
              <Text className="text-xs text-emerald-800 mt-1 leading-4">
                🛡️ Holds your driver listing bonds + passenger seat advances until trip completions.
              </Text>
            </View>

            <Text className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Escrow Transaction Ledger
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};
