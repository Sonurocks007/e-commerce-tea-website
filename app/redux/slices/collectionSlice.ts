import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const API = process.env.NEXT_PUBLIC_API!;

export interface Collections {
  _id: string;
  name: string;
  image: string;
}

interface CollectionsState {
  items: Collections[];
  loading: boolean;
  error: string | null;
}


const initialState: CollectionsState = {
  items: [],
  loading: false,
  error: null,
};


export const fetchCollections = createAsyncThunk(
  "collections/fetchProducts",
  async () => {
    const response = await axios.get(
      `${API}/collections`,
      {
        headers: {
          Accept: "application/json",
          "ngrok-skip-browser-warning": "skip-browser-warning",
        },
      }
    );
    return response.data;
  }
);

const collectionsSlice = createSlice({
  name: "collections",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCollections.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCollections.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload; 
      })
      .addCase(fetchCollections.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default collectionsSlice.reducer;
