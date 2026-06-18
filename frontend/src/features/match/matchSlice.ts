import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface MatchResult {
  job_id: string;
  title: string;
  score: number;
  matched_keywords: string[];
}

interface MatchState {
  candidateSkills: string[];
  matches: MatchResult[];
  loading: boolean;
  error: string | null;
}

const initialState: MatchState = {
  candidateSkills: [],
  matches: [],
  loading: false,
  error: null,
};

export const matchSlice = createSlice({
  name: 'match',
  initialState,
  reducers: {
    setCandidateSkills: (state, action: PayloadAction<string[]>) => {
      state.candidateSkills = action.payload;
    },
    setMatches: (state, action: PayloadAction<MatchResult[]>) => {
      state.matches = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setCandidateSkills, setMatches, setLoading, setError } = matchSlice.actions;
export default matchSlice.reducer;
