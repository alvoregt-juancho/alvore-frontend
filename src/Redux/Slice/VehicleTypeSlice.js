import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch vehicle types
export const fetchVehicleTypes = createAsyncThunk(
  "vehicleTypes/fetchVehicleTypes",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/vehicletype");
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching vehicle types");
    }
  }
);

// Add new vehicle type
export const addVehicleType = createAsyncThunk(
  "vehicleTypes/addVehicleType",
  async (vehicleTypeData, thunkAPI) => {
    try {
      const response = await axiosInstance.post("/vehicletype", vehicleTypeData, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error || "Error adding vehicle type");
    }
  }
);

// Delete vehicle type
export const removeVehicleType = createAsyncThunk(
  "vehicleTypes/removeVehicleType",
  async (vehicleTypeId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/vehicletype/${vehicleTypeId}`);
      return vehicleTypeId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error deleting vehicle type");
    }
  }
);

// ** Update vehicle type **
export const updateVehicleType = createAsyncThunk(
  "vehicleTypes/updateVehicleType",
  async ({ id, data }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(`/vehicletype/${id}`, data, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error updating vehicle type");
    }
  }
);

const initialState = {
  vehicleTypes: [],
  loading: false,
  error: null,
};

const vehicleTypeSlice = createSlice({
  name: "vehicleTypes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchVehicleTypes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVehicleTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicleTypes = action.payload;
      })
      .addCase(fetchVehicleTypes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addVehicleType.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addVehicleType.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicleTypes.push(action.payload);
      })
      .addCase(addVehicleType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(removeVehicleType.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeVehicleType.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicleTypes = state.vehicleTypes.filter(
          (type) => type._id !== action.payload
        );
      })
      .addCase(removeVehicleType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update (edit)
      .addCase(updateVehicleType.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateVehicleType.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.vehicleTypes.findIndex(
          (type) => type._id === action.payload._id
        );
        if (index !== -1) {
          state.vehicleTypes[index] = action.payload;
        }
      })
      .addCase(updateVehicleType.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default vehicleTypeSlice.reducer;
