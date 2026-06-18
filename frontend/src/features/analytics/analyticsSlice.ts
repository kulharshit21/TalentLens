import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TopSkill {
  skill: string;
  count: number;
}

interface AnalyticsState {
  totalJobs: number;
  topSkills: TopSkill[];
  loading: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  totalJobs: 0,
  topSkills: [],
  loading: false,
  error: null,
};

export const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setDashboardData: (
      state,
      action: PayloadAction<{ totalJobs: number; topSkills: TopSkill[] }>
    ) => {
      state.totalJobs = action.payload.totalJobs;
      state.topSkills = action.payload.topSkills;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setDashboardData, setLoading, setError } = analyticsSlice.actions;
export default analyticsSlice.reducer;
