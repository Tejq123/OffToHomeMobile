export interface Ride {
  id: string;
  driverName: string;
  driverRating: number;
  driverRides: number;
  driverAvatar: string;
  verified: boolean;
  carModel: string;
  origin: string;
  originLandmark: string;
  destination: string;
  destinationLandmark: string;
  date: string;
  time: string;
  totalSeats: number;
  availableSeats: number;
  pricePerSeat: number;
  advancePercentage: number;
  driverDepositPaid: boolean;
}

export interface Booking {
  id: string;
  rideId: string;
  driverName: string;
  driverPhone: string;
  carModel: string;
  origin: string;
  destination: string;
  date: string;
  time: string;
  seatsBooked: number;
  totalAmount: number;
  advancePaid: number;
  balanceDue: number;
  pickupOtp: string;
  status: 'CONFIRMED' | 'BOARDED' | 'COMPLETED' | 'CANCELLED';
}

export interface LedgerEntry {
  id: string;
  ref: string;
  purpose: string;
  role: 'DRIVER' | 'PASSENGER';
  amount: string;
  status: 'HELD_ESCROW' | 'RELEASED' | 'REFUNDED';
  date: string;
}

export interface WalletState {
  availableBalance: number;
  escrowBalance: number;
  ledger: LedgerEntry[];
}
