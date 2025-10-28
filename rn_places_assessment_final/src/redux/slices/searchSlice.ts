import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PlaceResult {
  place_id: string;
  description?: string;
  name?: string;
  details?: any;
}

export interface SearchState {
  history: { id: string; name: string; timestamp: number }[];
  results: PlaceResult[];
  selectedPlace: PlaceResult | null;
  placeDetails: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: SearchState = {
  history: [],
  results: [],
  selectedPlace: null,
  placeDetails: null,
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    addResult(state, action: PayloadAction<PlaceResult>) {
      state.results.push(action.payload);
      state.history.unshift({
        id: action.payload.place_id || Date.now().toString(),
        name: action.payload.description || action.payload.name || 'Unknown',
        timestamp: Date.now(),
      });
      if (state.history.length > 50) state.history.pop();
    },
    setSelectedPlace(state, action: PayloadAction<PlaceResult | null>) {
      state.selectedPlace = action.payload;
    },
    clearHistory(state) {
      state.history = [];
    },
    fetchPlaceDetails(state, action: PayloadAction<string>) {
      state.loading = true;
      state.error = null;
    },
    fetchPlaceDetailsSuccess(state, action: PayloadAction<any>) {
      state.loading = false;
      state.placeDetails = action.payload;
    },
    fetchPlaceDetailsError(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  addResult,
  setSelectedPlace,
  clearHistory,
  fetchPlaceDetails,
  fetchPlaceDetailsSuccess,
  fetchPlaceDetailsError,
} = searchSlice.actions;

export default searchSlice.reducer;
