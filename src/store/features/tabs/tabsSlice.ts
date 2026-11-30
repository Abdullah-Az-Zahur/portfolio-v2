import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Tab {
  id: string;
  title: string;
}

interface TabsState {
  tabs: Tab[];
  activeTab: string | null;
}

const initialState: TabsState = {
  tabs: [],
  activeTab: null,
};

const tabsSlice = createSlice({
  name: "tabs",
  initialState,
  reducers: {
    addTab: (state, action: PayloadAction<Tab>) => {
      const existingTab = state.tabs.find(
        (tab) => tab.id === action.payload.id,
      );
      if (!existingTab) {
        state.tabs.push(action.payload);
      }
      state.activeTab = action.payload.id;
    },
    removeTab: (state, action: PayloadAction<string>) => {
      const removedTabIndex = state.tabs.findIndex(
        (tab) => tab.id === action.payload,
      );
      state.tabs = state.tabs.filter((tab) => tab.id !== action.payload);
      if (state.activeTab === action.payload) {
        const nextTabIndex = Math.max(0, removedTabIndex - 1);
        state.activeTab = state.tabs[nextTabIndex]?.id ?? null;
      }
    },

    setActiveTab: (state, action: PayloadAction<string>) => {
      state.activeTab = action.payload;
    },

    clearTabs: (state) => {
      state.tabs = [];
      state.activeTab = null;
    },
  },
});

export const { addTab, removeTab, setActiveTab, clearTabs } = tabsSlice.actions;
export default tabsSlice.reducer;
