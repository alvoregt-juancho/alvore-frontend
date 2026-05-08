import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// CREATE CHECKLIST
export const createChecklist = createAsyncThunk(
  "checklist/create",
  async (checklistData, thunkAPI) => {
    try {
      const response = await axiosInstance.post("createchecklist", checklistData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating checklist");
    }
  }
);

// FETCH ALL CHECKLISTS
export const fetchAllChecklists = createAsyncThunk(
  "checklist/fetchAll",
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("checklist");
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Fetch failed");
    }
  }
);

export const fetchChecklistsByDriverid = createAsyncThunk(
  "checklist/fetchChecklistsByDriverid",
  async (userId, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`getchecklistByDriverid?driverId=${userId}`);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Fetch failed");
    }
  }
);

export const fetchChecklistById = createAsyncThunk(
  "checklist/getById",
  async (checklistsId, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`getchecklistbyid/${checklistsId}`);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// UPDATE CHECKLIST
export const updateChecklist = createAsyncThunk(
  "checklist/update",
  async ({ id, updatedData }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(`checklist/${id}`, updatedData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Update failed");
    }
  }
);

// DELETE CHECKLIST
export const deleteChecklist = createAsyncThunk(
  "checklist/delete",
  async (id, thunkAPI) => {
    try {
      const response = await axiosInstance.delete(`checklist/${id}`);
      return { id, message: response.data.message };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Delete failed");
    }
  }
);

// FILL CHECKLIST
export const fillChecklist = createAsyncThunk(
  "fillChecklist/create",
  async (checklistData, thunkAPI) => {
    try {
      const response = await axiosInstance.post("fillchecklist", checklistData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error creating checklist");
    }
  }
);

export const fetchFillChecklistByDriverId = createAsyncThunk(
  "fillChecklist/fetchByDriverId",
  async (driverId, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`getallfillchecklist`);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Fetch failed");
    }
  }
);

export const DeleteFillChecklist = createAsyncThunk(
  "fillChecklist/DeleteChecklist",
  async (id, thunkAPI) => {
    try {
      const response = await axiosInstance.delete(`fillchecklist/${id}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// INITIAL STATE
const initialState = {
  checklists: [],
  checklistperroute: [],
  selectedChecklist: null,
  loading: false,
  error: null,
};

// CHECKLIST SLICE
const checklistSlice = createSlice({
  name: "checklist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // CREATE CHECKLIST
      .addCase(createChecklist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createChecklist.fulfilled, (state, action) => {
        state.loading = false;
        state.checklists.push(action.payload);
      })
      .addCase(createChecklist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // FILL CHECKLIST
      .addCase(fillChecklist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fillChecklist.fulfilled, (state, action) => {
        state.loading = false;
        state.checklists.push(action.payload);
      })
      .addCase(fillChecklist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // FETCH ALL CHECKLISTS
      .addCase(fetchAllChecklists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllChecklists.fulfilled, (state, action) => {
        state.loading = false;
        state.checklists = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchAllChecklists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // FETCH CHECKLISTS BY DRIVER ID
      .addCase(fetchChecklistsByDriverid.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChecklistsByDriverid.fulfilled, (state, action) => {
        state.loading = false;
        state.checklists = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchChecklistsByDriverid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ FILLED CHECKLISTS BY DRIVER ID
      .addCase(fetchFillChecklistByDriverId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFillChecklistByDriverId.fulfilled, (state, action) => {
        state.loading = false;
        state.checklistperroute = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchFillChecklistByDriverId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // FETCH CHECKLIST BY ID
      .addCase(fetchChecklistById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChecklistById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedChecklist = action.payload;
      })
      .addCase(fetchChecklistById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE CHECKLIST
      .addCase(deleteChecklist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteChecklist.fulfilled, (state, action) => {
        state.loading = false;
        state.checklists = state.checklists.filter(
          (item) => item._id !== action.payload.id
        );
      })
      .addCase(deleteChecklist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(DeleteFillChecklist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(DeleteFillChecklist.fulfilled, (state, action) => {
        state.loading = false;
        state.checklists = state.checklists.filter(
          (item) => item._id !== action.payload.id
        );
      })
      .addCase(DeleteFillChecklist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE CHECKLIST
      .addCase(updateChecklist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateChecklist.fulfilled, (state, action) => {
        state.loading = false;
        const updatedChecklist = action.payload;
        state.checklists = state.checklists.map((item) =>
          item._id === updatedChecklist._id ? updatedChecklist : item
        );
      })
      .addCase(updateChecklist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default checklistSlice.reducer;
