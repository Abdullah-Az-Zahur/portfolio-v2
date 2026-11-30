import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { projectHasSkill } from "@/shared/data/projectSkills";

export type Project = {
  id: number;
  name: string;
  liveLink: string;
  repoLink: string;
  image: string;
  description: string;
  skills: string[];
};

interface ProjectState {
  allProjects: Project[];
  filteredProjects: Project[];
  selectedSkills: string[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ProjectState = {
  allProjects: [],
  filteredProjects: [],
  selectedSkills: [],
  status: "idle",
  error: null,
};

type ProjectsThunkConfig = {
  state: { projects: ProjectState };
  rejectValue: string;
};

export const fetchPublicProjects = createAsyncThunk<
  Project[],
  void,
  ProjectsThunkConfig
>(
  "projects/fetchPublicProjects",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/projects");
      const data: { projects?: Project[]; message?: string } =
        await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message ?? "Unable to load projects.");
      }

      if (!Array.isArray(data.projects)) {
        return rejectWithValue("The projects response is invalid.");
      }

      return data.projects;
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

      // Filter projects based on selected skills
      if (action.payload.length === 0) {
        state.filteredProjects = state.allProjects;
      } else {
        state.filteredProjects = state.allProjects.filter((project) =>
          action.payload.every((skill) =>
            projectHasSkill(project.skills, skill),
          ),
        );
      }
    },

    toggleSkill: (state, action: PayloadAction<string>) => {
      const index = state.selectedSkills.indexOf(action.payload);

      let newSelectedSkills;
      if (index === -1) {
        newSelectedSkills = [...state.selectedSkills, action.payload];
      } else {
        newSelectedSkills = state.selectedSkills.filter(
          (skill) => skill !== action.payload,
        );
      }
      state.selectedSkills = newSelectedSkills;
      // Filter projects based on selected skills
      if (newSelectedSkills.length === 0) {
        state.filteredProjects = state.allProjects;
      } else {
        state.filteredProjects = state.allProjects.filter((project) =>
          newSelectedSkills.every((skill) =>
            projectHasSkill(project.skills, skill),
          ),
        );
      }
    },

    uncheckedSkill: (state, action: PayloadAction<string>) => {
      const skill = action.payload;
      state.selectedSkills = state.selectedSkills.filter((s) => s !== skill);

      if (state.selectedSkills.length === 0) {
        state.filteredProjects = state.allProjects;
      } else {
        state.filteredProjects = state.allProjects.filter((project) =>
          state.selectedSkills.every((skill) =>
            projectHasSkill(project.skills, skill),
          ),
        );
      }
    },

    resetFilters: (state) => {
      state.selectedSkills = [];
      state.filteredProjects = state.allProjects;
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
        state.filteredProjects = action.payload;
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
