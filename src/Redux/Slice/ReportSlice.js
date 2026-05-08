import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utilities/axiosInstance";

// ✅ Thunk to fetch checklist data per branch
export const checklistperbranch = createAsyncThunk(
  "report/checklistperbranch",
  async (branchId, thunkAPI) => {
    try {

      const response = await axiosInstance.get('/checklist-per-branch-report');
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching checklist data");
    }
  }
);
export const checklistanswerreportdata = createAsyncThunk(
  "report/checklistanswerreportdata",
  async (branchId, thunkAPI) => {
    try {

      const response = await axiosInstance.get('/checklistanswerreportdata');
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching checklist data");
    }
  }
);

export const checklistanswerroutedata = createAsyncThunk(
  "report/checklistanswerroutedata",
  async (branchId, thunkAPI) => {
    try {

      const response = await axiosInstance.get('/checklistperroutedata');
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching checklist data");
    }
  }
);

export const fetchFilledChecklistByBranch = createAsyncThunk(
  "report/fetchFilledChecklistByBranch",
  async (branchId, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        `/FilledChecklistByBranchId`,
        { branchId }, // correct body format
        {
          headers: {
            "Content-Type": "application/json", // correct headers
          },
        }
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Error fetching fetchFilledChecklistByBranch data"
      );
    }
  }
);
export const FilledChecklistByRouteId = createAsyncThunk(
  "report/FilledChecklistByRouteId",
  async (RouteId, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        `/FilledChecklistByRouteId`,
        { routeId: RouteId }, // correct body format
        {
          headers: {
            "Content-Type": "application/json", // correct headers
          },
        }
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Error fetching fetchFilledChecklistByBranch data"
      );
    }
  }
);


// ✅ Initial state
const initialState = {
  checklistperbranchData: [],
  routeReport: [],
  fetchFilledChecklistByBranchs: [],
  checklistanswerreportdataData: [],
  FilledChecklistByRouteIds: [],
  loading: false,
  error: null,
};

// ✅ reportSlice
const reportSlice = createSlice({
  name: "report",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(checklistperbranch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checklistperbranch.fulfilled, (state, action) => {
        state.loading = false;
        state.checklistperbranchData = action.payload;
      })
      .addCase(checklistperbranch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(checklistanswerreportdata.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checklistanswerreportdata.fulfilled, (state, action) => {
        state.loading = false;
        state.checklistanswerreportdataData = action.payload;
      })
      .addCase(checklistanswerreportdata.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchFilledChecklistByBranch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFilledChecklistByBranch.fulfilled, (state, action) => {
        state.loading = false;
        state.fetchFilledChecklistByBranchs = action.payload;
      })
    .addCase(fetchFilledChecklistByBranch.rejected, (state) => {
  state.loading = false;
  state.fetchFilledChecklistByBranchs = []; // ✅ purana data clear
})

      .addCase(FilledChecklistByRouteId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(FilledChecklistByRouteId.fulfilled, (state, action) => {
        state.loading = false;
        state.FilledChecklistByRouteIds = action.payload;
      })
      .addCase(FilledChecklistByRouteId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(checklistanswerroutedata.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checklistanswerroutedata.fulfilled, (state, action) => {
        state.loading = false;
        state.routeReport = action.payload;
      })
      .addCase(checklistanswerroutedata.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default reportSlice.reducer;