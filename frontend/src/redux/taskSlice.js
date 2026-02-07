import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getTasks, createTask, updateTask } from "../api/taskApi";

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async () => (await getTasks()).data
);

export const addTask = createAsyncThunk(
  "tasks/addTask",
  async (task) => (await createTask(task)).data
);

export const editTask = createAsyncThunk(
  "tasks/editTask",
  async ({ id, task }) => (await updateTask(id, task)).data
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    loading: false,
    filter: "all",
    error: null,
  },
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
    upsertTask(state, action) {
      const incoming = action.payload;
      const index = state.tasks.findIndex((t) => t.id === incoming.id);
      if (index === -1) {
        state.tasks.unshift(incoming);
      } else {
        state.tasks[index] = incoming;
      }
    },
    removeTask(state, action) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
        state.loading = false;
      })
      .addCase(fetchTasks.rejected, (state) => {
        state.loading = false;
        state.error = "No se pudieron cargar las tareas";
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(editTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(
          (t) => t.id === action.payload.id
        );
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      });
  },
});

export const { setFilter, upsertTask, removeTask } = tasksSlice.actions;
export default tasksSlice.reducer;
