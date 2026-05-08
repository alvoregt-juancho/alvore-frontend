import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Async thunks
export const fetchUsers = createAsyncThunk("users/fetch", async (_, thunkAPI) => {
  try {
    const response = await axiosInstance.get(`/getalluserdata`);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Error fetching users");
  }
});

export const getProfile = createAsyncThunk("users/profile", async (userId, thunkAPI) => {
  try {
    const response = await axiosInstance.get(`/profile/${userId}`);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Error fetching users");
  }
});

export const createUser = createAsyncThunk("users/create", async (data) => {
  const response = await axiosInstance.post("/create-user", data);
  return response.data;
});

export const updateUser = createAsyncThunk("users/update", async ({ id, data }) => {
  const response = await axiosInstance.put(`/edituser/${id}`, data);
  return response.data;
});

export const toogleStatusApi = createAsyncThunk("users/toogleStatuss", async ({ id, data }) => {
  const response = await axiosInstance.patch(`/toogleStatus/${id}`, data);
  console.log("Toggle status API response:", response.data);
  return response.data.data;
});


export const deleteUser = createAsyncThunk("users/delete", async (id, thunkAPI) => {
  try {
    await axiosInstance.delete(`/deleteuser/${id}`);
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || "Error deleting user");
  }
});

// Slice
const userSlice = createSlice({
  name: "users",
  initialState: {
    users: { data: [] },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload; // whole { data: [...] }
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Profile
      .addCase(getProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.users.data = [action.payload]; // store profile in data array
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.data.push(action.payload); // push to data array
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.data = state.users.data.map((user) =>
          user._id === action.payload._id ? action.payload : user
        );
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // Update
      .addCase(toogleStatusApi.pending, (state) => {
        state.loading = true;
      })

      .addCase(toogleStatusApi.fulfilled, (state, action) => {
        state.loading = false;

        if (!action.payload || !action.payload._id) {
          console.error("Invalid payload received in toggleStatus:", action.payload);
          return;
        }

        state.users.data = state.users.data.map((user) =>
          user._id === action.payload._id ? action.payload : user
        );
      })



      .addCase(toogleStatusApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.data = state.users.data.filter((u) => u._id !== action.payload);
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});


export default userSlice.reducer;
