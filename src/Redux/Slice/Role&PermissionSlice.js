import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// Fetch all roles
export const fetchRoles = createAsyncThunk(
  "roles/fetch",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/roles`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching roles");
    }
  }
);



// Create a new role
export const createRole = createAsyncThunk(
  "roles/create",
  async (roleData, thunkAPI) => {
    try {
      const response = await axiosInstance.post(`/create-role`, roleData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating role");
    }
  }
);

// Update an existing role
export const updateRole = createAsyncThunk(
  "roles/update",
  async ({ id, roleData }, thunkAPI) => {
    try {
      const response = await axiosInstance.patch(`/edit-role/${id}`, roleData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error updating role");
    }
  }
);



// Delete a role
export const deleteRole = createAsyncThunk(
  "roles/delete",
  async (roleId, thunkAPI) => {
    try {
      await axiosInstance.delete(`/delete-role/${roleId}`);
      return roleId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error deleting role");
    }
  }
);


// Update permissions for a role
export const updatePermissions = createAsyncThunk(
  'roles/updatePermissions',
  async ({ roleId, roleData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put('/update-multiple-permissions', roleData); // 👈 API call here
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get roles with permissions
export const GetRoleswithPermisssion = createAsyncThunk(
  "getpermissions/fetch",
  async (roleId, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/getpermissions/${roleId}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching roles");
    }
  }
);
// Initial State
const initialState = {
  roles: [],
  getPermissions: [],
  loading: false,
  error: null,
};

const roleSlice = createSlice({
  name: "roles",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Roles
      .addCase(fetchRoles.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRoles.fulfilled, (state, action) => {
        state.loading = false;
        state.roles = action.payload;
      })
      .addCase(fetchRoles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(GetRoleswithPermisssion.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetRoleswithPermisssion.fulfilled, (state, action) => {
        state.loading = false;
        state.getPermissions = action.payload;
      })
      .addCase(GetRoleswithPermisssion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Role
      .addCase(createRole.pending, (state) => {
        state.loading = true;
      })
      .addCase(createRole.fulfilled, (state, action) => {
        state.loading = false;
        state.roles.push(action.payload);
      })
      .addCase(createRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Role
      .addCase(updateRole.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateRole.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.roles.findIndex(role => role._id === action.payload._id);
        if (index !== -1) {
          state.roles[index] = action.payload;
        }
      })
      .addCase(updateRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      .addCase(updatePermissions.pending, (state) => {
        state.loading = true;
      })
      .addCase(updatePermissions.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.roles.findIndex(role => role._id === action.payload._id);
        if (index !== -1) {
          state.roles[index] = action.payload;
        }
      })
      .addCase(updatePermissions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    

      // Delete Role
      .addCase(deleteRole.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.loading = false;
        state.roles = state.roles.filter(role => role._id !== action.payload);
      })
      .addCase(deleteRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default roleSlice.reducer;
