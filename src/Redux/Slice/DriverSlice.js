import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Async Thunks
export const fetchDrivers = createAsyncThunk("drivers/fetch", async (_, thunkAPI) => {
    try {
        const response = await axiosInstance.get(`/getalldriverdata`);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || "Error fetching drivers");
    }
});

export const getdriverByBranch = createAsyncThunk("getdriverByBranch/fetch", async (branchIds, thunkAPI) => {
    try {
        const response = await axiosInstance.post(`/getdriverByBranch`, branchIds);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || "Error fetching drivers");
    }
});

export const getDriverProfile = createAsyncThunk("drivers/profile", async (driverId, thunkAPI) => {
    try {
        const response = await axiosInstance.get(`/driver-profile/${driverId}`);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || "Error fetching driver profile");
    }
});

export const createDriver = createAsyncThunk("drivers/create", async (formData, thunkAPI) => {
    try {
        const response = await axiosInstance.post("/create-driver", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || "Error creating driver");
    }
});

export const updateDriver = createAsyncThunk("drivers/update", async ({ id, formData }, thunkAPI) => {
    try {
        const response = await axiosInstance.put(`/editdriver/${id}`, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || "Error updating driver");
    }
});


export const deleteDriver = createAsyncThunk("drivers/delete", async (id, thunkAPI) => {
    try {
        await axiosInstance.delete(`/deletedriver/${id}`);
        return id;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || "Error deleting driver");
    }
});

// Slice
const driverSlice = createSlice({
    name: "drivers",
    initialState: {
        drivers: [],
        getdriverByBranch: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchDrivers.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchDrivers.fulfilled, (state, action) => {
                state.loading = false;
                state.drivers = action.payload.data || [];
            })
            .addCase(fetchDrivers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            .addCase(getdriverByBranch.pending, (state) => {
                state.loading = true;
            })
            .addCase(getdriverByBranch.fulfilled, (state, action) => {
                state.loading = false;
                state.getdriverByBranch = action.payload;
            })
            .addCase(getdriverByBranch.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Get Profile
            .addCase(getDriverProfile.pending, (state) => {
                state.loading = true;
            })
            .addCase(getDriverProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.drivers.data = [action.payload];
            })
            .addCase(getDriverProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create
            .addCase(createDriver.pending, (state) => {
                state.loading = true;
            })
            .addCase(createDriver.fulfilled, (state, action) => {
                state.loading = false;
                state.drivers.push(action.payload.data);
            })
            .addCase(createDriver.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Update
            .addCase(updateDriver.pending, (state) => {
                state.loading = true;
            })
            .addCase(updateDriver.fulfilled, (state, action) => {
                state.loading = false;
                state.drivers = state.drivers.map((driver) =>
                    driver._id === action.payload.data._id ? action.payload.data : driver
                );
            })


            .addCase(updateDriver.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Delete
            .addCase(deleteDriver.pending, (state) => {
                state.loading = true;
            })

            .addCase(deleteDriver.fulfilled, (state, action) => {
                state.loading = false;
                state.drivers = state.drivers.filter((d) => d._id !== action.payload);
            })
            .addCase(deleteDriver.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default driverSlice.reducer;
