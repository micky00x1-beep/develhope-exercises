import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface GithubUser {
  id: number;
  login: string;
  name: string;
}

interface UsersState {
  users: GithubUser[];
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: "users",

  initialState,

  reducers: {
    addUser: (state, action: PayloadAction<GithubUser>) => {
      state.users.push(action.payload);
    },

    removeUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter(
        (user) => user.id !== action.payload
      );
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addUser,
  removeUser,
  setLoading,
  setError,
} = usersSlice.actions;

export default usersSlice.reducer;