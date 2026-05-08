import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch all branches
export const fetchBranches = createAsyncThunk(
  "branches/fetch",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/branch`);
      console.log("response", response)

      return response.data;
    } catch (error) {
      console.log("responsecvbf", response)

      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching branches");
    }
  }
);

export const getroutenamebybranchid = createAsyncThunk(
  "getroutenamebybranchid/fetch",
  async (branchId, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/getroutenamebybranchid/${branchId}`);
      console.log("response", response);
      return response.data;
    } catch (error) {
      console.log("error", error);
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching routes");
    }
  }
);

// Create a new branch
export const createBranch = createAsyncThunk(
  "branches/create",
  async (branchData, thunkAPI) => {
    try {
      const response = await axiosInstance.post(`/branch`, branchData, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating branch");
    }
  }
);

// Delete a branch
export const deleteBranch = createAsyncThunk(
  "branches/delete",
  async (branchId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/branch/${branchId}`);
      return branchId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error deleting branch");
    }
  }
);

// Edit a branch
export const editBranch = createAsyncThunk(
  "branches/edit",
  async ({ id, updatedData }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(`/branch/${id}`, updatedData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error editing branch");
    }
  }
);


export const fetchBranchById = createAsyncThunk(
  "branches/fetchById",
  async (id, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/branch/${id}`);
      return response.data; // single branch
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching branch by ID");
    }
  }
);


// Initial state
const initialState = {
  branches: [],
  routesData: [],
  loading: false,
  selectedBranch: null,
  error: null,
};

const branchSlice = createSlice({
  name: "branches",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch branches
      .addCase(fetchBranches.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.loading = false;
        state.branches = action.payload;
      })
      .addCase(fetchBranches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getroutenamebybranchid.pending, (state) => {
        state.loading = true;
      })
      .addCase(getroutenamebybranchid.fulfilled, (state, action) => {
        state.loading = false;
        state.routesData = action.payload;
      })
      .addCase(getroutenamebybranchid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create branch
      .addCase(createBranch.pending, (state) => {
        state.loading = true;
      })
      .addCase(createBranch.fulfilled, (state, action) => {
        state.loading = false;
        state.branches.push(action.payload);
      })
      .addCase(createBranch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete branch
      .addCase(deleteBranch.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteBranch.fulfilled, (state, action) => {
        state.loading = false;
        state.branches = state.branches.filter((b) => b._id !== action.payload);
      })
      .addCase(deleteBranch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Edit branch
      .addCase(editBranch.pending, (state) => {
        state.loading = true;
      })
      .addCase(editBranch.fulfilled, (state, action) => {
        state.loading = false;
        state.branches = state.branches.map((branch) =>
          branch._id === action.payload._id ? action.payload : branch
        );
      })
      .addCase(editBranch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //get by id
      .addCase(fetchBranchById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBranchById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBranch = action.payload;
      })
      .addCase(fetchBranchById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  },
});

export default branchSlice.reducer;
