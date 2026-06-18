import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import analyticsReducer from '../features/analytics/analyticsSlice';
import matchReducer from '../features/match/matchSlice';

export const store = configureStore({
  reducer: {
    analytics: analyticsReducer,
    match: matchReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
