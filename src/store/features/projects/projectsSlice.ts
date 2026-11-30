import {
  createAsyncThunk,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { projectHasSkill } from "@/shared/data/projectSkills";
import type { PublicProject } from "@/shared/types/project";
import { fetchProjects } from "./projectsApi";

export interface ProjectState {
  allProjects: PublicProject[];
  selectedSkills: string[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ProjectState = {
  allProjects: [],
  selectedSkills: [],
  status: "idle",
  error: null,
};

export const selectFilteredProjects = createSelector(
  [
    (state: ProjectState) => state.allProjects,
    (state: ProjectState) => state.selectedSkills,
  ],
  (allProjects, selectedSkills) =>
    selectedSkills.length === 0
      ? allProjects
      : allProjects.filter((project) =>
          selectedSkills.every((skill) =>
            projectHasSkill(project.skills, skill),
          ),
        ),
);

type ProjectsThunkConfig = {
  state: { projects: ProjectState };
  rejectValue: string;
};

export const fetchPublicProjects = createAsyncThunk<
  PublicProject[],
  void,
  ProjectsThunkConfig
>(
  "projects/fetchPublicProjects",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchProjects();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unable to load projects.",
      );
    }
  },
  {
    condition: (_, { getState }) => {
      const status = getState().projects.status;
      return status !== "loading" && status !== "succeeded";
    },
  },
);

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setSelectedSkills: (state, action: PayloadAction<string[]>) => {
      state.selectedSkills = action.payload;
    },

    toggleSkill: (state, action: PayloadAction<string>) => {
      state.selectedSkills = state.selectedSkills.includes(action.payload)
        ? state.selectedSkills.filter((skill) => skill !== action.payload)
        : [...state.selectedSkills, action.payload];
    },

    uncheckedSkill: (state, action: PayloadAction<string>) => {
      state.selectedSkills = state.selectedSkills.filter(
        (skill) => skill !== action.payload,
      );
    },

    resetFilters: (state) => {
      state.selectedSkills = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublicProjects.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPublicProjects.fulfilled, (state, action) => {
        state.allProjects = action.payload;
        state.selectedSkills = [];
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(fetchPublicProjects.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload ?? action.error.message ?? "Unable to load projects.";
      });
  },
});

export const { setSelectedSkills, toggleSkill, resetFilters, uncheckedSkill } =
  projectsSlice.actions;
export default projectsSlice.reducer;
