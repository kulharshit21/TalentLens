import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export interface SkillData {
  skill: string;
  frequency: number;
}

export interface SalaryData {
  desired_role: string;
  avg_salary: number;
}

interface AnalyticsState {
  skills: SkillData[];
  salaries: SalaryData[];
  status: 'idle' | 'loading' | 'failed';
}

const initialState: AnalyticsState = {
  skills: [],
  salaries: [],
  status: 'idle',
};

export const fetchTopSkills = createAsyncThunk('analytics/fetchTopSkills', async () => {
  const response = await axios.get('http://localhost:8000/skills/top');
  return response.data;
});

export const fetchSalaries = createAsyncThunk('analytics/fetchSalaries', async () => {
  const response = await axios.get('http://localhost:8000/analytics/salary');
  return response.data;
});

export const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopSkills.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTopSkills.fulfilled, (state, action) => {
        state.status = 'idle';
        state.skills = action.payload;
      })
      .addCase(fetchSalaries.fulfilled, (state, action) => {
        state.salaries = action.payload;
      });
  },
});

export default analyticsSlice.reducer;
