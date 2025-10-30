import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Task } from "../types/taskTypes";

interface TaskState {
  modalOpen: boolean;
  editingTask: Task | null;
}

const initialState: TaskState = {
  modalOpen: false,
  editingTask: null,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    openModal(state, action: PayloadAction<Task | null>) {
      state.modalOpen = true;
      state.editingTask = action.payload;
    },
    closeModal(state) {
      state.modalOpen = false;
      state.editingTask = null;
    }
    
  }
});

export const { openModal, closeModal } = taskSlice.actions;
export default taskSlice.reducer;
