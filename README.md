# OffToHome - React Native Mobile Application (v0.82.1)

This is the mobile application for **OffToHome**, the intercity carpooling platform featuring the **Dual-Advance Escrow Model** (Driver Listing Deposit + Passenger Seat Advance).

---

## Technical Specifications
- **React Native Version**: `0.82.1`
- **React Version**: `19.0.0`
- **TypeScript**: `5.6.2`
- **Navigation**: `@react-navigation/native` v7 + `@react-navigation/bottom-tabs`
- **Architecture**: Unified Peer-to-Peer App (Passenger & Driver in one application)

---

## Project Structure
```
OffToHomeMobile/
├── App.tsx                     # Root App component with Providers
├── package.json                # React Native 0.82.1 dependencies
├── tsconfig.json               # TypeScript compiler configuration
├── babel.config.js             # Babel preset configuration
├── metro.config.js             # Metro bundler configuration
└── src/
    ├── context/
    │   └── RideContext.tsx     # Central State (Rides, Bookings, Wallet, Escrow, OTP)
    ├── data/
    │   └── mockRides.ts        # Realistic carpool listings with Dual-Advance split
    ├── navigation/
    │   └── AppNavigator.tsx    # Bottom Tab Navigation (Find, Offer, Trips, Wallet)
    ├── screens/
    │   ├── FindRideScreen.tsx  # Search, ride cards, booking modal with 25% advance
    │   ├── OfferRideScreen.tsx # Publish trip with $10 driver listing bond calculator
    │   ├── TripsScreen.tsx     # Active trips, 4-digit secret Pickup OTP, handshake
    │   └── WalletScreen.tsx    # Escrow vault balance & transaction ledger
    ├── theme/
    │   └── colors.ts           # App design tokens & status colors
    └── types/
        └── index.ts            # TypeScript interfaces
```

---

## Quick Start & Running the App

### 1. Install Dependencies
```bash
cd OffToHomeMobile
npm install
```

### 2. Start Metro Bundler
```bash
npm start
```

### 3. Run on Android
```bash
npm run android
```

### 4. Run on iOS (macOS only)
```bash
cd ios && pod install && cd ..
npm run ios
```

---

## Key Features in this Mobile App

1. **Find a Ride (Passenger Flow)**:
   - Search by origin and destination.
   - Transparent price cards: Total fare, 25% Advance payable now, and 75% balance payable in car.
   - Seat booking bottom sheet with instant OTP generation.
2. **Offer a Ride (Driver Flow)**:
   - Form for route, en-route highway waypoints, schedule, car model, and seats.
   - Automated **$10.00 Driver Commitment Deposit** lock into platform escrow.
3. **Trips & OTP Verification (Dual-Handshake)**:
   - Reveals secret **4-digit Pickup OTP** (e.g. `4821`).
   - Interactive button to simulate driver typing the OTP to start transit.
   - Interactive trip completion button that releases the escrow funds.
4. **Wallet & Escrow Vault**:
   - Shows **Available Balance** vs. **Locked in Escrow**.
   - Itemized transaction ledger with real-time status (`HELD_ESCROW`, `RELEASED`).
