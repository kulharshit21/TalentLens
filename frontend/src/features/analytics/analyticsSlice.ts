import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TopSkill {
  skill: string;
  count: number;
}

interface SalaryData {
  role: string;
  salary: number;
}

interface AnalyticsState {
  totalJobs: number;
  topSkills: TopSkill[];
  salaryData: SalaryData[];
  loading: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  totalJobs: 0,
  topSkills: [],
  salaryData: [],
  loading: false,
  error: null,
};

export const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setDashboardData: (
      state,
      action: PayloadAction<{ totalJobs: number; topSkills: TopSkill[]; salaryData?: SalaryData[] }>
    ) => {
      state.totalJobs = action.payload.totalJobs;
      state.topSkills = action.payload.topSkills;
      if (action.payload.salaryData) {
        state.salaryData = action.payload.salaryData;
      }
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
