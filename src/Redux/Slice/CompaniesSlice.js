import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch companies
export const fetchCompanies = createAsyncThunk(
  "companies/fetch",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/insurance-company`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching companies");
    }
  }
);

// Create a new company
export const createCompany = createAsyncThunk(
  "companies/create",
  async (companyData, thunkAPI) => {
    try {
      const response = await axiosInstance.post(`/insurance-company`, companyData, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating company");
    }
  }
);

// Delete a company
export const deleteCompany = createAsyncThunk(
  "companies/delete",
  async (companyId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/insurance-company/${companyId}`);
      return companyId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error deleting company");
    }
  }
);


const initialState = {
  companies: [],
  loading: false,
  error: null,
};

const companiesSlice = createSlice({
  name: "companies",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.companies = action.payload;
      })
      .addCase(fetchCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createCompany.pending, (state) => {
        state.loading = true;
      })
      .addCase(createCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.companies.push(action.payload);
      })
      .addCase(createCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteCompany.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.companies = state.companies.filter((comp) => comp._id !== action.payload);
      })
      .addCase(deleteCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default companiesSlice.reducer;
