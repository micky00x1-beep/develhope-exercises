import type { Middleware } from "@reduxjs/toolkit";

export const loggingMiddleware: Middleware =
  (store) => (next) => (action) => {
    console.log("Action:", action);

    const result = next(action);

    console.log("Nuovo stato:", store.getState());

    return result;
  };