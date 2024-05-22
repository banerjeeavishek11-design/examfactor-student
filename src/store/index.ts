import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  Storage,
} from 'redux-persist';
import { MMKV } from 'react-native-mmkv';
import createDebugger from 'redux-flipper';
import { api } from '../services/api';
import theme from './theme';
import assessmentData from './assessmentData';
import productData from './productData';
// import questionGridBottomSheetData from './questionGridBottomSheetData';
import chooseYourGoalData from './chooseYourGoalData';
import myGoalData from './studentSelectedGoalData';
import purchasedProduct from './purchasedProduct';
import assessmentSubmitData from './assessmentSubmitData';
import coinStore from './coinStore';
import viewReportData from './viewReportData';
import coupon from './coupons';
import allSubscriptionPlan from './allSubscriptionPlan';
import profileDetails from './profileDetails';
import coinHistoryStore from './coinHistoryStore';
import scholarshipSubject from './scholarshipSubject';
import StudentDetailsSlice from './studentDetails/StudentDetailsSlice';
import chapterDetailsSlice from './chapterDetails';
import loginAllDetailsSlice from './loginAllDetails';
import filterHomeWorkSlice from './filterHomeWork';
import chapterDetailsCompletedSlice from './chapterDetailsComplete';
import notiChapterDetailsToDoSlice from './notiChapterDetailsToDo';
import notiChapterDetailsCompletedSlice from './notiChapterDetailsCompleted';
import notiHomeWorkDataSlice from './notiHomeworkData';
import loaderSlice from './loader';
import screenDimensionsSlice from './tabletStore';
const reducers = combineReducers({
  theme,
  assessmentData,
  productData,
  // questionGridBottomSheetData,
  chooseYourGoalData,
  myGoalData,
  purchasedProduct,
  assessmentSubmitData,
  coinStore,
  viewReportData,
  coupon,
  allSubscriptionPlan,
  profileDetails,
  coinHistoryStore,
  scholarshipSubject,
  StudentDetailsSlice,
  chapterDetailsSlice,
  loginAllDetailsSlice,
  filterHomeWorkSlice,
  chapterDetailsCompletedSlice,
  notiChapterDetailsCompletedSlice,
  notiChapterDetailsToDoSlice,
  notiHomeWorkDataSlice,
  loaderSlice,
  screenDimensionsSlice,
  [api.reducerPath]: api.reducer,
});

console.log('reducers', reducers);
const storage = new MMKV();
export const reduxStorage: Storage = {
  setItem: (key, value) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key) => {
    const value = storage.getString(key);
    return Promise.resolve(value);
  },
  removeItem: (key) => {
    storage.delete(key);
    return Promise.resolve();
  },
};

const persistConfig = {
  key: 'root',
  storage: reduxStorage,
  whitelist: ['theme', 'auth'],
};

const persistedReducer = persistReducer(persistConfig, reducers);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => {
    const middlewares = getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware);

    if (__DEV__ && !process.env.JEST_WORKER_ID) {
      middlewares.push(createDebugger());
    }

    return middlewares;
  },
});

const persistor = persistStore(store);

setupListeners(store.dispatch);

export { store, persistor };
