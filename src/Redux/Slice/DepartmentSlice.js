import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch Department
export const fetchDepartments = createAsyncThunk(
  "Department/fetchDepartments",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/department");
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching Department");
    }
  }
);

// Create department
export const addDepartment = createAsyncThunk(
  "Department/addDepartment",
  async (departmentData, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        "/department",
        { departmentName: departmentData },
        { headers: { "Content-Type": "application/json" } }
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating department");
    }
  }
);

// Update department
export const updateDepartment = createAsyncThunk(
  "Department/updateDepartment",
  async ({ id, updatedData }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(
        `/department/${id}`,
        { departmentName: updatedData }, // ✅ Updated to camelCase
        { headers: { "Content-Type": "application/json" } }
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error updating department");
    }
  }
);

// Delete department
export const removeDepartment = createAsyncThunk(
  "Department/removeDepartment",
  async (departmentId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/department/${departmentId}`);
      return departmentId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error deleting department");
    }
  }
);

const initialState = {
  Department: [],
  loading: false,
  error: null,
};

const Departmentlice = createSlice({
  name: "Department",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchDepartments.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.loading = false;
        state.Department = action.payload;
      })
      .addCase(fetchDepartments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(addDepartment.pending, (state) => {
        state.loading = true;
      })
      .addCase(addDepartment.fulfilled, (state, action) => {
        state.loading = false;
        state.Department.push(action.payload);
      })
      .addCase(addDepartment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateDepartment.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateDepartment.fulfilled, (state, action) => {
        state.loading = false;
        state.Department = state.Department.map((department) =>
          department._id === action.payload._id ? action.payload : department
        );
      })
      .addCase(updateDepartment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(removeDepartment.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeDepartment.fulfilled, (state, action) => {
        state.loading = false;
        state.Department = state.Department.filter(
          (department) => department._id !== action.payload
        );
      })
      .addCase(removeDepartment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default Departmentlice.reducer;
