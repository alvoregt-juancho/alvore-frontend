import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch all routes
export const fetchRoute = createAsyncThunk(
    "routes/fetch",
    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.get(`/route`);
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error fetching route");
        }
    }
);

export const getallbranchcode = createAsyncThunk(
    "routes/getallbranchcode",
    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.get(`/getallbranchcode`);
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error fetching route");
        }
    }
);

export const geteconomicnumber = createAsyncThunk(
    "routes/geteconomicnumber",
    async ({ branchCode }, thunkAPI) => {
        try {
            const response = await axiosInstance.get(`/geteconomicnumber?branchCode=${branchCode}`);
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error fetching route");
        }
    }
);

export const getallusers = createAsyncThunk(
    "routes/getallusers",
    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.get(`/getalluser`);
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error fetching users");
        }
    }
);

// Create a new branch
export const createRoute = createAsyncThunk(
    "routes/create",
    async (routeData, thunkAPI) => {
        try {
            const response = await axiosInstance.post(`/route`, routeData, {
                headers: { "Content-Type": "application/json" },
            });
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error creating route");
        }
    }
);

// Delete a branch
export const deleteRoute = createAsyncThunk(
    "routes/delete",
    async (branchId, thunkAPI) => {
        try {
            await axiosInstance.delete(`/route/${branchId}`);
            return branchId;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error deleting route");
        }
    }
);

// Edit a branch
export const editRoute = createAsyncThunk(
    "routes/edit",
    async ({ id, updatedData }, thunkAPI) => {
        try {
            const response = await axiosInstance.put(`/route/${id}`, updatedData);
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Error editing route");
        }
    }
);


// Initial state
const initialState = {
    routes: [],
    branchCodes: [],
    getallusers: [],
    economicNumbers: [],
    loading: false,
    selectedBranch: null,
    error: null,
};

const routeSlice = createSlice({
    name: "routes",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch route
            .addCase(fetchRoute.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchRoute.fulfilled, (state, action) => {
                state.loading = false;
                state.routes = action.payload;
            })
            .addCase(fetchRoute.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            //getallbranchcode
            .addCase(getallbranchcode.pending, (state) => {
                state.loading = true;
            })
            .addCase(getallbranchcode.fulfilled, (state, action) => {
                state.loading = false;
                state.branchCodes = action.payload;
            })
            .addCase(getallbranchcode.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            //geteconomicnumber
            .addCase(geteconomicnumber.pending, (state) => {
                state.loading = true;
            })
            .addCase(geteconomicnumber.fulfilled, (state, action) => {
                state.loading = false;
                state.economicNumbers = action.payload;
            })

            .addCase(geteconomicnumber.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            //getallusers
            .addCase(getallusers.pending, (state) => {
                state.loading = true;
            })
            .addCase(getallusers.fulfilled, (state, action) => {
                state.loading = false;
                state.getallusers = action.payload;  // ✅ Correct key
            })

            .addCase(getallusers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create route
            .addCase(createRoute.pending, (state) => {
                state.loading = true;
            })
            .addCase(createRoute.fulfilled, (state, action) => {
                state.loading = false;
                state.routes.push(action.payload);
            })
            .addCase(createRoute.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Delete route
            .addCase(deleteRoute.pending, (state) => {
                state.loading = true;
            })
            .addCase(deleteRoute.fulfilled, (state, action) => {
                state.loading = false;
                state.routes = state.routes.filter((b) => b._id !== action.payload);
            })
            .addCase(deleteRoute.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Edit route
            .addCase(editRoute.pending, (state) => {
                state.loading = true;
            })
            .addCase(editRoute.fulfilled, (state, action) => {
                state.loading = false;
                state.routes = state.routes.map((branch) =>
                    branch._id === action.payload._id ? action.payload : branch
                );
            })
            .addCase(editRoute.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })



    },
});

export default routeSlice.reducer;
