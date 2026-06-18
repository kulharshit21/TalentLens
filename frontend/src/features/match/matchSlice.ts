import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export interface MatchResult {
  job_title: string;
  company: string;
  score: number;
}

interface MatchState {
  matches: MatchResult[];
  status: 'idle' | 'loading' | 'failed';
}

const initialState: MatchState = {
  matches: [],
  status: 'idle',
};

export const fetchMatches = createAsyncThunk(
  'match/fetchMatches',
  async (candidate_skills: string[]) => {
    const response = await axios.post('http://localhost:8000/match', {
      candidate_skills,
    });
    return response.data.matches;
  }
);

export const matchSlice = createSlice({
  name: 'match',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMatches.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.status = 'idle';
        state.matches = action.payload;
      })
      .addCase(fetchMatches.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export default matchSlice.reducer;
