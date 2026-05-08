import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch all units
export const fetchUnits = createAsyncThunk(
  "units/fetch",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/unit`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching units");
    }
  }
);

// Create a new brand
export const createUnit = createAsyncThunk(
  "brand/create",
  async (brandData, thunkAPI) => {
    try {
      const response = await axiosInstance.post(`unit`, brandData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      console.log(response.data)
      return response.data;
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating brand");
    }
  }
);

export const updateUnit = createAsyncThunk(
  "brand/update",
  async ({ id, unitData }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(`unit/${id}`, unitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      console.log(response.data)
      return response.data;
    } catch (error) {
      console.log(error)
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating brand");
    }
  }
);

// Delete a unit
export const deleteUnit = createAsyncThunk(
  "units/delete",
  async (unitId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/unit/${unitId}`);
      return unitId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error deleting unit");
    }
  }
);

// Initial state
const initialState = {
  units: [],
  loading: false,
  error: null,
};

const unitsSlice = createSlice({
  name: "units",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUnits.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUnits.fulfilled, (state, action) => {
        state.loading = false;
        state.units = action.payload;
      })
      .addCase(fetchUnits.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createUnit.pending, (state) => {
        state.loading = true;
      })
      .addCase(createUnit.fulfilled, (state, action) => {
        state.loading = false;
        state.units.push(action.payload);
      })
      .addCase(createUnit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateUnit.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUnit.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.units.findIndex(unit => unit._id === action.payload._id);
        if (index !== -1) {
          state.units[index] = action.payload;
        }
      })

      .addCase(updateUnit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteUnit.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUnit.fulfilled, (state, action) => {
        state.loading = false;
        state.units = state.units.filter((unit) => unit._id !== action.payload);
      })
      .addCase(deleteUnit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default unitsSlice.reducer;
