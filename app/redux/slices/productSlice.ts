import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const API = process.env.NEXT_PUBLIC_API!;

export interface Product {
  _id: string;
  name: string;
  price: number;
  weight: string;
  image: string;
  collections: string[];
  origin: string[];
  flavor: string[];
  qualities: string[];
  caffeine: string;
  allergens: string[];
  organic: boolean;
  __v: number;
}

interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await axios.get(`${API}/products/all`,{headers :{'Accept': 'application/json',
                'ngrok-skip-browser-warning': 'skip-browser-warning',}});
    return response.data;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default productsSlice.reducer;
