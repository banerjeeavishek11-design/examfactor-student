# ExamFactor B2B Student Mobile App

A React Native mobile application for the ExamFactor Learning Management System (LMS), designed for B2B students to take assessments, practice tests, and track academic progress.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [App Flow](#app-flow)
- [Environment Configuration](#environment-configuration)
- [API Services](#api-services)
- [State Management](#state-management)

---

## Overview

**Name**: ExamFactor Student Mobile App (B2B)  
**Version**: 0.0.57  
**Platform**: iOS & Android  
**Framework**: React Native 0.73.5

This is an educational platform where students can:
- Take assessments and classwork evaluations
- Access NEO (Non-Evaluative Objective) practice tests
- Track subject-wise preparedness and progress
- Follow structured chapter-based learning
- Earn rewards through coins and coupons

---

## Features

### Core Modules

| Module | Description |
|--------|-------------|
| **Home** | Dashboard with subject preparedness, day streak tracking, testimonials, and social proof |
| **Assessments** | Complete classwork, timed tests with instructions, countdown, and detailed solutions |
| **NEO Practice** | Non-evaluative practice tests for self-assessment |
| **Chapter-wise Learning** | Structured chapter-based preparation with practice questions |
| **Reports** | Performance analytics, leaderboards, and detailed insights |
| **Profile** | Student details, support, and app guide |
| **Payments** | Subscription management with Razorpay integration |

### Key Capabilities

- **Authentication**: Username/password login with JWT token management
- **Offline Support**: Redux persistence with MMKV storage
- **Push Notifications**: Firebase integration
- **Analytics**: Firebase Analytics and WebEngage tracking
- **Multi-environment**: Dev, UAT, and Production configurations

---

## Tech Stack

### Core Framework
- **React Native**: 0.73.5
- **React**: 18.2.0
- **TypeScript**: 5.0.4

### Navigation
- `@react-navigation/native` - Core navigation
- `@react-navigation/stack` - Stack navigator
- `@react-navigation/drawer` - Drawer/sidebar navigation
- `@react-navigation/bottom-tabs` - Bottom tab navigation

### State Management
- `@reduxjs/toolkit` - Redux with modern toolkit
- `react-redux` - React bindings
- `redux-persist` - State persistence
- `react-native-mmkv` - High-performance storage

### HTTP & API
- `axios` - HTTP client
- `@reduxjs/toolkit/query` - RTK Query for API caching

### Forms & Validation
- `react-hook-form` - Form management
- `yup` - Schema validation
- `formik` - Alternative form handling

### UI Components
- `react-native-paper` - Material Design components
- `react-native-elements` - UI toolkit
- `react-native-vector-icons` - Icon library
- `react-native-linear-gradient` - Gradient backgrounds
- `react-native-modal` - Modal dialogs

### Charts & Visualization
- `react-native-chart-kit` - Charts and graphs
- `react-native-circular-progress` - Progress indicators
- `d3-shape` - Shape generation

### Payments & Analytics
- `react-native-razorpay` - Payment gateway
- `@react-native-firebase/analytics` - Firebase analytics
- `react-native-webengage` - Marketing automation

### Development Tools
- `eslint` - Linting
- `prettier` - Code formatting
- `husky` - Git hooks
- `jest` - Testing framework
- `react-native-flipper` - Debugging

---

## Project Structure

```
src/
├── App.jsx                      # Root component with Redux Provider
├── components/                  # Reusable UI components
│   ├── Brand/                   # App logo/branding
│   ├── Card/                    # Card components
│   ├── Carousel/                # Carousel sliders
│   ├── Charts/                  # Chart components
│   ├── CustomBottomSheet/       # Bottom sheet modals
│   ├── Header/                  # App header
│   ├── NewStory/                # Story/Instagram-style stories
│   └── ...                      # 25+ component folders
├── navigators/                  # Navigation configuration
│   ├── Application.jsx          # Root navigator
│   ├── AuthorizecStack.jsx      # Authenticated user drawer
│   ├── UnauthorizedStack.jsx    # Pre-login screens
│   └── TabNavigator/            # Bottom tab setup
├── screens/                     # Screen components (feature-based)
│   ├── Startup/                 # App initialization
│   ├── SaptarshiLoginFlow/      # Login screens
│   ├── Home/                    # Home dashboard
│   ├── AssessmentJourney/       # Assessment flow
│   ├── NEOJourney/              # Practice test flow
│   ├── ChapterWiseJourney/      # Chapter learning flow
│   ├── PaymentJourney/          # Payment screens
│   ├── Report/                  # Analytics & reports
│   └── Profile/                 # User profile
├── store/                       # Redux state management
│   ├── index.ts                 # Store configuration
│   ├── theme/                   # Theme state
│   ├── studentDetails/          # Student data
│   ├── assessmentData/          # Assessment state
│   └── ...                      # 25+ slices
├── services/                    # API services
│   ├── api.ts                   # RTK Query setup
│   ├── axios.config.js          # Axios interceptors
│   ├── loginService.js          # Auth API
│   ├── studentService.js        # Student API
│   └── ...                      # Feature services
├── theme/                       # Styling
│   ├── Variables.js             # Colors, fonts
│   └── assets/images/           # Image assets
├── translations/                # i18n internationalization
├── hooks/                       # Custom React hooks
└── utils/                       # Utility functions
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 10
- Yarn 1.22.21
- Android Studio (for Android)
- Xcode (for iOS)
- CocoaPods (for iOS)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ef-mobile-b2b-student
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Install iOS pods** (iOS only)
   ```bash
   cd ios && pod install && cd ..
   # Or for new architecture:
   yarn pod-install
   ```

4. **Set environment**
   ```bash
   # Edit env.current.json to set environment
   # Options: "dev", "uat", "prod"
   ```

### Running the App

```bash
# Android
yarn android

# iOS
yarn ios

# Start Metro bundler
yarn start
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `yarn android` | Run on Android device/emulator |
| `yarn ios` | Run on iOS device/simulator |
| `yarn start` | Start Metro bundler |
| `yarn lint` | Run ESLint |
| `yarn format` | Run Prettier |
| `yarn test` | Run Jest tests |
| `yarn type-check` | Run TypeScript check |
| `yarn pod-install` | Install iOS pods with new architecture |

---

## App Flow

### 1. Startup Flow
```
Startup Screen (5s splash)
    ↓
Check Token Validity
    ↓
├── Has Token + Goals → AuthorizecStack (Main App)
├── Has Token Only → Category (Select Goals)
└── No Token → UnauthorizedStack (Login)
```

### 2. Authentication Flow
```
Login Screen
    ↓
Username/Password Login
    ↓
Store Tokens (MMKV)
    ↓
├── Temporary Password → Set New Password
└── Normal Login → Fetch Student Details → Main App
```

### 3. Main App Navigation
```
Drawer Navigator
    ↓
Bottom Tab Navigator
    ├── Home Tab (Dashboard)
    ├── Report Tab (Analytics)
    ├── Class Work Tab (Assessments)
    └── Practice Tab (NEO Tests)
```

### 4. Assessment Journey
```
Landing Assessment
    ↓
Product Info (Before/After Enroll)
    ↓
Instructions
    ↓
Countdown Screen
    ↓
Assessment Test
    ↓
Solution Screen / Report
    ↓
Finish Success
```

### 5. NEO Practice Journey
```
Landing Practice
    ↓
NEO Journey Instructions
    ↓
Diagnostics Assessment
    ↓
NEO Test
    ↓
Finish NEO Success
```

### 6. Chapter-wise Learning Journey
```
Chapter Wise Preparation
    ↓
Current Chapters
    ↓
Practice Questions
    ↓
Chapter Wise Finish
```

---

## Environment Configuration

Environment files are located in the project root:

| File | Purpose |
|------|---------|
| `env.current.json` | Points to active environment (`dev`/`uat`/`prod`) |
| `env.dev.json` | Development configuration |
| `env.uat.json` | UAT/Staging configuration |
| `env.prod.json` | Production configuration |

### Environment Variables

```json
{
  "HOST": "api.dev.examfactor.co",
  "ROOT_API_URL": "https://api.dev.examfactor.co"
}
```

### API Services Configuration

| Service | Endpoint |
|---------|----------|
| Auth Service | `/auth-service` |
| Assessment Service | `/assessment-service` |
| Student Service | `/b2b-student-service` |
| Master Data Service | `/master-data-service` |
| FAQ Service | `/faq-service` |
| Order Service | `/order-service` |

---

## API Services

### Axios Configuration (`src/services/axios.config.js`)

- **Request Interceptor**: Automatically attaches `Authorization` header with Bearer token
- **Response Interceptor**: Handles 401 errors, refreshes tokens automatically
- **Token Refresh**: On 401, attempts refresh; if fails, clears storage and redirects to login
- **Logging**: Logs all API requests/responses in development

### Key Services

| Service File | Purpose |
|--------------|---------|
| `loginService.js` | Authentication (login, refresh token, reset password) |
| `studentService.js` | Student profile and details |
| `assessmentService.js` | Test fetching and submission |
| `practiceService.js` | NEO practice questions |
| `productService.js` | Course/product catalog |
| `orderService.js` | Payments and orders |
| `coinService.js` | Reward coins management |
| `couponService.js` | Discount coupons |

---

## State Management

### Redux Store Structure

The app uses Redux Toolkit with persistence:

```typescript
// Main store configuration
const store = configureStore({
  reducer: persistedReducer,
  middleware: [...defaultMiddleware, api.middleware]
});
```

### Key Store Slices

| Slice | Purpose |
|-------|---------|
| `theme` | Dark/light mode, UI preferences |
| `studentDetails` | Student profile information |
| `myGoalData` | Selected academic goals |
| `assessmentData` | Current assessment questions |
| `assessmentSubmitData` | User answers and submissions |
| `productData` | Available courses/products |
| `purchasedProduct` | User's purchased items |
| `coinStore` | Reward coins balance |
| `coinHistoryStore` | Coins transaction history |
| `viewReportData` | Test reports and analytics |
| `chapterDetailsSlice` | Chapter progress tracking |
| `profileDetails` | User profile settings |
| `scholarshipSubject` | Scholarship test subjects |

### Persistence

- Uses `redux-persist` with `react-native-mmkv` storage
- Whitelist: `theme`, `auth`
- Other slices persist based on requirements

---

## Authentication & Security

### Token Management
- **Access Token**: Short-lived JWT for API calls
- **Refresh Token**: Long-lived token for renewing access
- **Storage**: MMKV (encrypted key-value storage)
- **Auto-refresh**: Handled by axios interceptor on 401 responses

### Login Modes
- Username/Password authentication
- Support for temporary password reset on first login
- Token expiry handling with automatic redirect to login

---

## Development Notes

### Original Boilerplate
This project was initially created using [TheCodingMachine React Native Boilerplate](https://thecodingmachine.github.io/react-native-boilerplate/docs/Installation).

### Code Quality
- ESLint for linting with Prettier integration
- Husky pre-commit hooks for code quality
- Lint-staged for staged file linting
- Jest for unit testing

### Debugging
- React Native Flipper integration for debugging
- Redux Flipper for state inspection
- Console logging in development mode

---

## License

Private - ExamFactor/ABP LMS

---

## Support

For support, contact the development team or visit:
- Privacy Policy: https://www.examfactor.com/privacy-policy/
- Terms & Conditions: https://www.examfactor.com/terms-and-conditions/
