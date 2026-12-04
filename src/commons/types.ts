import { NavigatorScreenParams } from '@react-navigation/native';
import { Ride } from '../types';

export enum SCREENS {
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  OTP = 'OTP',
  DASHBOARD = 'DASHBOARD',
  FIND_RIDE = 'FIND_RIDE',
  OFFER_RIDE = 'OFFER_RIDE',
  TRIPS = 'TRIPS',
  WALLET = 'WALLET',
  RIDE_DETAILS = 'RIDE_DETAILS',
  PROFILE = 'PROFILE',
}

export type TabParamList = {
  Find: undefined;
  Offer: undefined;
  Trips: undefined;
  Wallet: undefined;
  Profile: undefined;
};

export type RootStackNavigation = {
  [SCREENS.LOGIN]: undefined;
  [SCREENS.REGISTER]: undefined;
  [SCREENS.OTP]: {
    phone?: string;
    email?: string;
    flow: 'login' | 'register';
  };
  [SCREENS.DASHBOARD]: NavigatorScreenParams<TabParamList>;
  [SCREENS.RIDE_DETAILS]: { ride: Ride };
  [SCREENS.PROFILE]: undefined;
};
