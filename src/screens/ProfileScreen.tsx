import React from 'react';
import {
  Alert,
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';

type MenuItem = {
  id: string;
  title: string;
  subtitle: string;
  iconSet: 'ion' | 'mci';
  iconName: string;
  iconColor: string;
  iconBg: string;
  badge?: number;
  targetTab?: string;
};

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'bookings',
    title: 'My Bookings',
    subtitle: 'View and manage your ride bookings',
    iconSet: 'mci',
    iconName: 'car-multiple',
    iconColor: '#1D6CE0',
    iconBg: '#EBF3FF',
    targetTab: 'Trips',
  },
  {
    id: 'routes',
    title: 'Favourite Routes',
    subtitle: 'Your frequent carpool & commute routes',
    iconSet: 'ion',
    iconName: 'heart',
    iconColor: '#EC4899',
    iconBg: '#FFEBF2',
  },
  {
    id: 'saved',
    title: 'Saved Places',
    subtitle: 'Home, work & frequent pickup points',
    iconSet: 'ion',
    iconName: 'location-sharp',
    iconColor: '#10B981',
    iconBg: '#E6F9F1',
  },
  {
    id: 'wallet',
    title: 'My Wallet',
    subtitle: 'Cards, coupons & transactions',
    iconSet: 'ion',
    iconName: 'wallet',
    iconColor: '#7C3AED',
    iconBg: '#F3EBFF',
    targetTab: 'Wallet',
  },
  {
    id: 'notifications',
    title: 'Notifications',
    subtitle: 'Ride updates & offers',
    iconSet: 'ion',
    iconName: 'notifications',
    iconColor: '#0EA5E9',
    iconBg: '#E6F4FF',
    badge: 3,
  },
  {
    id: 'settings',
    title: 'Settings',
    subtitle: 'App preferences & account settings',
    iconSet: 'ion',
    iconName: 'settings-sharp',
    iconColor: '#1E3A5F',
    iconBg: '#EDF2F7',
  },
  {
    id: 'support',
    title: 'Help & Support',
    subtitle: 'Get help, FAQs or contact us',
    iconSet: 'mci',
    iconName: 'headset',
    iconColor: '#1E3A5F',
    iconBg: '#EDF2F7',
  },
];

const HERO_BG_URI =
  'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1000&q=80';
const AVATAR_URI =
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=faces';

export const ProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { theme, themeName, toggleTheme } = useTheme();

  const handleMenuPress = (item: MenuItem) => {
    if (item.targetTab) {
      navigation.navigate(item.targetTab);
      return;
    }
    Alert.alert(item.title, item.subtitle);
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
        {/* TOP HERO BANNER */}
        <ImageBackground
          source={{ uri: HERO_BG_URI }}
          style={{ height: 150 }}
          className="px-4 pt-3 justify-start"
          resizeMode="cover">
          <View
            style={{ backgroundColor: theme.heroOverlay }}
            className="absolute inset-0"
          />

          {/* Top Bar */}
          <View className="flex-row justify-between items-start mt-2.5">
            <View className="flex-1">
              <Text className="text-[26px] font-extrabold text-white tracking-tight">
                My Profile
              </Text>
              <Text className="text-[13.5px] font-medium text-blue-50 mt-0.5">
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
                  Alert.alert('Notifications', 'You have 3 unread updates.')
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

        {/* PROFILE IDENTITY CARD */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() =>
            Alert.alert('Profile', 'Teja Chalapareddy (Premium Member)')
          }
          className="bg-white rounded-2xl mx-4 -mt-9 px-4 py-3.5 flex-row items-center"
          style={{ elevation: 3 }}>
          <View
            className="-mt-10 w-24 h-24 rounded-full border-4 border-white bg-slate-200 relative"
            style={{ elevation: 5 }}>
            <Image
              source={{ uri: AVATAR_URI }}
              className="w-full h-full rounded-full"
            />
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert('Update Photo', 'Choose a new profile picture.')
              }
              className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-white border border-slate-300 items-center justify-center"
              style={{ elevation: 3 }}>
              <Ionicons name="camera" size={14} color="#1E3A5F" />
            </TouchableOpacity>
          </View>

          <View className="flex-1 ml-3.5 mr-2">
            <Text
              className="text-lg font-extrabold text-slate-900"
              numberOfLines={1}>
              Teja Chalapareddy
            </Text>
            <Text
              className="text-[13.5px] text-slate-600 mt-0.5"
              numberOfLines={1}>
              teja@gmail.com
            </Text>
            <View className="mt-2 self-start flex-row items-center bg-amber-100 px-2.5 py-1 rounded-full">
              <MaterialCommunityIcons name="crown" size={14} color="#D97706" />
              <Text className="text-xs font-bold text-slate-800 ml-1.5">
                Premium Member
              </Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#1E3A5F" />
        </TouchableOpacity>

        {/* STATS ROW CARD */}
        <View
          className="bg-white rounded-2xl mx-4 mt-3 py-3.5 flex-row items-center"
          style={{ elevation: 3 }}>
          <View className="flex-1 items-center justify-center border-r border-slate-200">
            <Ionicons name="car-sport" size={24} color={theme.primary} />
            <Text className="text-xl font-extrabold text-slate-900 mt-1">
              12
            </Text>
            <Text className="text-[11.5px] text-slate-600 mt-0.5">
              Rides Booked
            </Text>
          </View>

          <View className="flex-1 items-center justify-center border-r border-slate-200">
            <Ionicons name="location-sharp" size={24} color={theme.primary} />
            <Text className="text-xl font-extrabold text-slate-900 mt-1">
              8
            </Text>
            <Text className="text-[11.5px] text-slate-600 mt-0.5">
              Cities Visited
            </Text>
          </View>

          <View className="flex-1 items-center justify-center">
            <Ionicons name="star" size={24} color="#F59E0B" />
            <Text className="text-xl font-extrabold text-slate-900 mt-1">
              4.8
            </Text>
            <Text className="text-[11.5px] text-slate-600 mt-0.5">
              Rating
            </Text>
          </View>
        </View>

        {/* PROMO BANNER */}
        <View
          style={{
            elevation: 2,
            backgroundColor: theme.primarySoft,
            borderColor: theme.primaryBorder,
          }}
          className="mt-3 mx-4 rounded-2xl border px-3 py-3.5 flex-row items-center">
          <View className="w-14 h-12 items-center justify-center mr-2 relative">
            <Ionicons name="car-sport" size={38} color={theme.primary} />
            <Ionicons
              name="people"
              size={20}
              color={theme.ctaDark}
              className="absolute right-0 top-0.5"
            />
          </View>

          <View className="flex-1 pr-2">
            <Text className="text-[13.5px] font-extrabold text-slate-900 leading-4">
              Your Next Ride Awaits!
            </Text>
            <Text className="text-[11px] text-slate-600 mt-1 leading-3.5">
              Find verified carpools & save on daily commutes.
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Find')}
            style={{ backgroundColor: theme.ctaDark }}
            className="px-3.5 py-2.5 rounded-full flex-row items-center">
            <Text className="text-white text-[11.5px] font-bold">
              Find Rides
            </Text>
            <Ionicons
              name="arrow-forward"
              size={13}
              color="#FFFFFF"
              className="ml-1"
            />
          </TouchableOpacity>
        </View>

        {/* MENU LIST CARD */}
        <View
          className="bg-white rounded-2xl mx-4 mt-3 overflow-hidden"
          style={{ elevation: 3 }}>
          {/* THEME SWITCHER ROW */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={toggleTheme}
            className="flex-row items-center px-3.5 py-3 border-b border-slate-100">
            <View
              style={{ backgroundColor: theme.primarySoft }}
              className="w-9 h-9 rounded-xl items-center justify-center">
              <Ionicons name="color-palette" size={20} color={theme.primary} />
            </View>
            <View className="flex-1 ml-3 mr-2">
              <Text className="text-[14.5px] font-bold text-slate-900">
                App Theme Color
              </Text>
              <Text className="text-[11.5px] text-slate-500 mt-0.5">
                Tap to switch between Eco Green & Ocean Blue
              </Text>
            </View>
            <View
              style={{ backgroundColor: theme.primary }}
              className="px-2.5 py-1 rounded-full">
              <Text className="text-white text-[11px] font-bold">
                {theme.label}
              </Text>
            </View>
          </TouchableOpacity>
          {MENU_ITEMS.map((item, idx) => {
            const isLast = idx === MENU_ITEMS.length - 1;
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={() => handleMenuPress(item)}
                className={`flex-row items-center px-3.5 py-3 ${
                  !isLast ? 'border-b border-slate-100' : ''
                }`}>
                <View
                  className="w-9 h-9 rounded-xl items-center justify-center"
                  style={{ backgroundColor: item.iconBg }}>
                  {item.iconSet === 'mci' ? (
                    <MaterialCommunityIcons
                      name={item.iconName}
                      size={20}
                      color={item.iconColor}
                    />
                  ) : (
                    <Ionicons
                      name={item.iconName}
                      size={20}
                      color={item.iconColor}
                    />
                  )}
                </View>

                <View className="flex-1 ml-3 mr-2">
                  <Text className="text-[14.5px] font-bold text-slate-900">
                    {item.title}
                  </Text>
                  <Text className="text-[11.5px] text-slate-500 mt-0.5">
                    {item.subtitle}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  {item.badge !== undefined && (
                    <View className="bg-red-500 min-w-[20px] h-5 rounded-full items-center justify-center px-1.5 mr-2">
                      <Text className="text-white text-[11px] font-extrabold">
                        {item.badge}
                      </Text>
                    </View>
                  )}
                  <Ionicons name="chevron-forward" size={18} color="#1E3A5F" />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
