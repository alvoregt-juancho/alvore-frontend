import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch all vehicle divisions
export const fetchVehicleDivisions = createAsyncThunk(
  "vehicleDivision/fetchVehicleDivisions",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/vehicledivision");
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching vehicle divisions");
    }
  }
);

// Add a new vehicle division
export const addVehicleDivision = createAsyncThunk(
  "vehicleDivision/addVehicleDivision",
  async (divisionData, thunkAPI) => {
    try {
      const response = await axiosInstance.post("/vehicledivision", divisionData, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error adding vehicle division");
    }
  }
);

// Delete a vehicle division by ID
export const removeVehicleDivision = createAsyncThunk(
  "vehicleDivision/removeVehicleDivision",
  async (divisionId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/vehicledivision/${divisionId}`);
      return divisionId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error deleting vehicle division");
    }
  }
);

// Update a vehicle division by ID
export const updateVehicleDivision = createAsyncThunk(
  "vehicleDivision/updateVehicleDivision",
  async ({ id, data }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(`/vehicledivision/${id}`, data, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error updating vehicle division");
    }
  }
);

const initialState = {
  divisions: [],
  loading: false,
  error: null,
};

const vehicleDivisionSlice = createSlice({
  name: "vehicleDivision",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchVehicleDivisions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVehicleDivisions.fulfilled, (state, action) => {
        state.loading = false;
        state.divisions = action.payload;
      })
      .addCase(fetchVehicleDivisions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addVehicleDivision.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addVehicleDivision.fulfilled, (state, action) => {
        state.loading = false;
        state.divisions.push(action.payload);
      })
      .addCase(addVehicleDivision.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(removeVehicleDivision.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeVehicleDivision.fulfilled, (state, action) => {
        state.loading = false;
        state.dev = state.divisions.filter(
          (div) => div._id !== action.payload
        );
      })
      .addCase(removeVehicleDivision.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateVehicleDivision.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateVehicleDivision.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.divisions.findIndex(
          (div) => div._id === action.payload._id
        );
        if (index !== -1) {
          state.divisions[index] = action.payload;
        }
      })
      .addCase(updateVehicleDivision.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default vehicleDivisionSlice.reducer;
