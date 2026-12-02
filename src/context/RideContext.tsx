import React, { createContext, useContext, useState } from 'react';
import { Ride, Booking, WalletState, LedgerEntry } from '../types';
import { INITIAL_RIDES, INITIAL_BOOKINGS, INITIAL_WALLET } from '../data/mockRides';

interface RideContextType {
  rides: Ride[];
  bookings: Booking[];
  wallet: WalletState;
  bookSeat: (rideId: string, seats: number) => { success: boolean; booking?: Booking; error?: string };
  publishRide: (newRideData: Omit<Ride, 'id' | 'driverRating' | 'driverRides' | 'driverAvatar' | 'verified' | 'driverDepositPaid'>) => void;
  verifyPickupOtp: (bookingId: string, enteredOtp: string) => boolean;
  completeTrip: (bookingId: string) => void;
}

const RideContext = createContext<RideContextType | undefined>(undefined);

interface RideProviderProps {
  children?: React.ReactNode;
}

export const RideProvider: React.FC<RideProviderProps> = ({ children }) => {
  const [rides, setRides] = useState<Ride[]>(INITIAL_RIDES);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [wallet, setWallet] = useState<WalletState>(INITIAL_WALLET);

  const bookSeat = (rideId: string, seats: number) => {
    const targetRide = rides.find(r => r.id === rideId);
    if (!targetRide || targetRide.availableSeats < seats) {
      return { success: false, error: 'Seats not available' };
    }

    const subtotal = targetRide.pricePerSeat * seats;
    const advance = subtotal * (targetRide.advancePercentage / 100);
    const balance = subtotal - advance;
    const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();

    // Deduct seats
    setRides(prev =>
      prev.map(r => (r.id === rideId ? { ...r, availableSeats: r.availableSeats - seats } : r))
    );

    const newBooking: Booking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      rideId: targetRide.id,
      driverName: targetRide.driverName,
      driverPhone: '+1 (555) 789-0123',
      carModel: targetRide.carModel,
      origin: targetRide.origin,
      destination: targetRide.destination,
      date: targetRide.date,
      time: targetRide.time,
      seatsBooked: seats,
      totalAmount: subtotal,
      advancePaid: advance,
      balanceDue: balance,
      pickupOtp: randomOtp,
      status: 'CONFIRMED',
    };

    setBookings(prev => [newBooking, ...prev]);

    // Update Wallet Escrow
    const newEntry: LedgerEntry = {
      id: `TX-${Date.now()}`,
      ref: newBooking.id,
      purpose: `Passenger Seat Advance (${seats} seat${seats > 1 ? 's' : ''})`,
      role: 'PASSENGER',
      amount: `$${advance.toFixed(2)}`,
      status: 'HELD_ESCROW',
      date: 'Just now',
    };

    setWallet(prev => ({
      ...prev,
      escrowBalance: prev.escrowBalance + advance,
      ledger: [newEntry, ...prev.ledger],
    }));

    return { success: true, booking: newBooking };
  };

  const publishRide = (newRideData: Omit<Ride, 'id' | 'driverRating' | 'driverRides' | 'driverAvatar' | 'verified' | 'driverDepositPaid'>) => {
    const newRide: Ride = {
      ...newRideData,
      id: `RIDE-${Math.floor(200 + Math.random() * 800)}`,
      driverName: 'Alex Morgan (You)',
      driverRating: 5.0,
      driverRides: 12,
      driverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop',
      verified: true,
      driverDepositPaid: true,
    };

    setRides(prev => [newRide, ...prev]);

    // Lock $10 driver listing bond into escrow
    const bondEntry: LedgerEntry = {
      id: `TX-${Date.now()}`,
      ref: newRide.id,
      purpose: 'Driver Listing Commitment Bond',
      role: 'DRIVER',
      amount: '$10.00',
      status: 'HELD_ESCROW',
      date: 'Just now',
    };

    setWallet(prev => ({
      ...prev,
      escrowBalance: prev.escrowBalance + 10.0,
      ledger: [bondEntry, ...prev.ledger],
    }));
  };

  const verifyPickupOtp = (bookingId: string, enteredOtp: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking && booking.pickupOtp === enteredOtp) {
      setBookings(prev =>
        prev.map(b => (b.id === bookingId ? { ...b, status: 'BOARDED' } : b))
      );
      return true;
    }
    return false;
  };

  const completeTrip = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    setBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status: 'COMPLETED' } : b))
    );

    // Release passenger advance to available balance
    const payoutEntry: LedgerEntry = {
      id: `TX-${Date.now()}`,
      ref: booking.id,
      purpose: 'Trip Completed - Payout Released to Driver',
      role: 'DRIVER',
      amount: `+$${booking.advancePaid.toFixed(2)}`,
      status: 'RELEASED',
      date: 'Just now',
    };

    setWallet(prev => ({
      ...prev,
      availableBalance: prev.availableBalance + booking.advancePaid,
      escrowBalance: Math.max(0, prev.escrowBalance - booking.advancePaid),
      ledger: [payoutEntry, ...prev.ledger],
    }));
  };

  return (
    <RideContext.Provider
      value={{
        rides,
        bookings,
        wallet,
        bookSeat,
        publishRide,
        verifyPickupOtp,
        completeTrip,
      }}>
      {children}
    </RideContext.Provider>
  );
};

export const useRides = () => {
  const context = useContext(RideContext);
  if (!context) {
    throw new Error('useRides must be used within a RideProvider');
  }
  return context;
};
