import type { AppDispatch } from "./toolkitStore";

import {
  addUser,
  setLoading,
  setError,
} from "./usersSlice";

export function fetchGithubUser(username: string) {
  return async function (dispatch: AppDispatch) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error("Utente non trovato");
      }

      const user = await response.json();

      dispatch(
        addUser({
          id: user.id,
          login: user.login,
          name: user.name,
        })
      );
    } catch (error) {
      if (error instanceof Error) {
        dispatch(setError(error.message));
      }
    } finally {
      dispatch(setLoading(false));
    }
  };
}