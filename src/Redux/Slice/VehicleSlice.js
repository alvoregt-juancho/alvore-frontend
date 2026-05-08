import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch all vehicles
export const fetchVehicles = createAsyncThunk("vehicles/fetch", async (_, thunkAPI) => {
  try {
    const res = await axiosInstance.get("/vehicle");
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Error fetching vehicles");
  }
});

// Add new vehicle
export const addVehicle = createAsyncThunk("vehicles/add", async (formData, thunkAPI) => {
  try {
    const res = await axiosInstance.post("/vehicle", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Error adding vehicle");
  }
});

// Update vehicle (not used in the original code, but added for completeness)
export const updateVehicle = createAsyncThunk("vehicles/update", async ({ id, data }, thunkAPI) => {
  try {
    const res = await axiosInstance.put(`/vehicle/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Error updating vehicle");
  }
});


// Delete vehicle
export const deleteVehicle = createAsyncThunk("vehicles/delete", async (id, thunkAPI) => {
  try {
    await axiosInstance.delete(`/vehicle/${id}`);
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Error deleting vehicle");
  }
});




const vehicleSlice = createSlice({
  name: "vehicles",
  initialState: {
    vehicles: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVehicles.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVehicles.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicles = action.payload;
      })
      .addCase(fetchVehicles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addVehicle.pending, (state) => {
        state.loading = true;
      })
      .addCase(addVehicle.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicles.push(action.payload);
      })
      .addCase(addVehicle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteVehicle.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteVehicle.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicles = state.vehicles.filter((v) => v._id !== action.payload);
      })
      .addCase(deleteVehicle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Handle updateVehicle if needed

    builder
      .addCase(updateVehicle.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateVehicle.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.vehicles.findIndex((v) => v._id === action.payload._id);
        if (index !== -1) {
          state.vehicles[index] = action.payload;
        }
      })
      .addCase(updateVehicle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default vehicleSlice.reducer;
