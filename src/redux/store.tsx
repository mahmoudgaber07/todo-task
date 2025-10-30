import { configureStore } from "@reduxjs/toolkit";
import TaskReducer from "../redux/taskSlice";
import SearchReducer from "../redux/searchSlice";

export const store = configureStore({
  reducer: {
    task: TaskReducer,
    search: SearchReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
