import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch all insurances
export const fetchInsurances = createAsyncThunk(
    "insurance/fetchInsurances",
    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.get("/insurance");
            return response.data.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error fetching insurances");
        }
    }
);

// Add a new insurance
export const addInsurance = createAsyncThunk(
    "insurance/addInsurance",
    async (insuranceData, thunkAPI) => {
        try {
            const response = await axiosInstance.post("/insurance", insuranceData);
            return response.data.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error adding insurance");
        }
    }
);

// Delete an insurance by ID
export const removeInsurance = createAsyncThunk(
    "insurance/removeInsurance",
    async (insuranceId, thunkAPI) => {
        try {
            await axiosInstance.delete(`/insurance/${insuranceId}`);
            return insuranceId;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error deleting insurance");
        }
    }
);

// Update an insurance by ID
export const updateInsurance = createAsyncThunk(
    "insurance/updateInsurance",
    async ({ id, data }, thunkAPI) => {
        try {
            const response = await axiosInstance.put(`/insurance/${id}`, data, {
                headers: { "Content-Type": "application/json" },
            });
            return response.data.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error updating insurance");
        }
    }
);

// Initial state
const initialState = {
    insurances: [],
    loading: false,
    error: null,
};

// Slice
const insuranceSlice = createSlice({
    name: "insurance",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchInsurances.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchInsurances.fulfilled, (state, action) => {
                state.loading = false;
                state.insurances = action.payload;
            })
            .addCase(fetchInsurances.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Add
            .addCase(addInsurance.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addInsurance.fulfilled, (state, action) => {
                state.loading = false;
                state.insurances.push(action.payload);
            })
            .addCase(addInsurance.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Delete
            .addCase(removeInsurance.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removeInsurance.fulfilled, (state, action) => {
                state.loading = false;
                state.insurances = state.insurances.filter(
                    (ins) => ins._id !== action.payload
                );
            })
            .addCase(removeInsurance.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Update
            .addCase(updateInsurance.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateInsurance.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.insurances.findIndex(
                    (ins) => ins._id === action.payload._id
                );
                if (index !== -1) {
                    state.insurances[index] = action.payload;
                }
            })
            .addCase(updateInsurance.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default insuranceSlice.reducer;
