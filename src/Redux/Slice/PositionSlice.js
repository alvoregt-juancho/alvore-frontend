import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch positions
export const fetchPositions = createAsyncThunk(
  "positions/fetchPositions",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/position");
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching positions");
    }
  }
);

// Create position
export const addPosition = createAsyncThunk(
  "positions/addPosition",
  async (positionData, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        "/position",
        { positionName: positionData },
        { headers: { "Content-Type": "application/json" } }
      );
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating position");
    }
  }
);

// Update position
export const updatePosition = createAsyncThunk(
  "positions/updatePosition",
  async ({ id, updatedData }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(
        `/position/${id}`,
        { positionName: updatedData },
        { headers: { "Content-Type": "application/json" } }
      );
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error updating position");
    }
  }
);

// Delete position
export const removePosition = createAsyncThunk(
  "positions/removePosition",
  async (positionId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/position/${positionId}`);
      return positionId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error deleting position");
    }
  }
);

const initialState = {
  Position: [],
  loading: false,
  error: null,
};

const positionSlice = createSlice({
  name: "positions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPositions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPositions.fulfilled, (state, action) => {
        state.loading = false;
        state.Position = action.payload;
      })
      .addCase(fetchPositions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(addPosition.pending, (state) => {
        state.loading = true;
      })
      .addCase(addPosition.fulfilled, (state, action) => {
        state.loading = false;
        state.Position.push(action.payload);
      })
      .addCase(addPosition.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updatePosition.pending, (state) => {
        state.loading = true;
      })
      .addCase(updatePosition.fulfilled, (state, action) => {
        state.loading = false;
        state.Position = state.Position.map((position) =>
          position._id === action.payload._id ? action.payload : position
        );
      })
      .addCase(updatePosition.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(removePosition.pending, (state) => {
        state.loading = true;
      })
      .addCase(removePosition.fulfilled, (state, action) => {
        state.loading = false;
        state.Position = state.Position.filter(
          (position) => position._id !== action.payload
        );
      })
      .addCase(removePosition.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default positionSlice.reducer;
