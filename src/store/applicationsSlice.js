import { createSlice, createSelector } from "@reduxjs/toolkit";

const stored = localStorage.getItem("taskly-entries");

const applicationsSlice = createSlice({
  name: "applications",
  initialState: {
    items: stored ? JSON.parse(stored) : {},
  },
  reducers: {
    pinTask(state, action) {
      const task = action.payload;
      if (!state.items[task.id]) {
        state.items[task.id] = {
          task,
          pinned: true,
          priority: task.priority || "medium",
          updatedAt: new Date().toISOString(),
        };
      }
      localStorage.setItem("taskly-entries", JSON.stringify(state.items));
    },
    unpinTask(state, action) {
      delete state.items[action.payload];
      localStorage.setItem("taskly-entries", JSON.stringify(state.items));
    },
    setPriority(state, action) {
      const { id, priority } = action.payload;
      if (state.items[id]) {
        state.items[id].priority = priority;
        state.items[id].updatedAt = new Date().toISOString();
        localStorage.setItem("taskly-entries", JSON.stringify(state.items));
      }
    },
  },
});

const selectApplicationsState = (state) => state.applications.items;

export const selectPinnedEntries = createSelector(
  [selectApplicationsState],
  (items) => Object.values(items).filter((entry) => entry.pinned),
);

export const selectPinCount = createSelector(
  [selectPinnedEntries],
  (entries) => entries.length,
);

export const selectPriorityCounts = createSelector(
  [selectPinnedEntries],
  (entries) => {
    const counts = { low: 0, medium: 0, high: 0 };
    for (const entry of entries) {
      counts[entry.priority] = (counts[entry.priority] || 0) + 1;
    }
    return counts;
  },
);

export const { pinTask, unpinTask, setPriority } = applicationsSlice.actions;
export default applicationsSlice.reducer;
