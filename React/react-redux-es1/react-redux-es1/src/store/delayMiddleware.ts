import type { Middleware } from "@reduxjs/toolkit";

export const delayMiddleware: Middleware =
  () => (next) => (action) => {
    setTimeout(() => {
      next(action);
    }, 1000);
  };