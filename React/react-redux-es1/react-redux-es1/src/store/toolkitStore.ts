import { configureStore } from "@reduxjs/toolkit";

import counterReducer from "./counterSlice";
import todosReducer from "./todosSlice";
import usersReducer from "./usersSlice";

import { loggingMiddleware } from "./loggingMiddleware";
import { delayMiddleware } from "./delayMiddleware";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todosReducer,
    users: usersReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loggingMiddleware,
      delayMiddleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;