export interface Todo {
  id: number;
  text: string;
}

const initialState: Todo[] = [];

// Action Types
export const ADD_TODO = "ADD_TODO";
export const REMOVE_TODO = "REMOVE_TODO";
export const EDIT_TODO = "EDIT_TODO";

// Action Creators
export const addTodo = (todo: Todo) => ({
  type: ADD_TODO,
  payload: todo,
});

export const removeTodo = (id: number) => ({
  type: REMOVE_TODO,
  payload: id,
});

export const editTodo = (todo: Todo) => ({
  type: EDIT_TODO,
  payload: todo,
});

// Reducer
export function todosReducer(
  state = initialState,
  action: { type: string; payload?: any }
): Todo[] {
  switch (action.type) {
    case ADD_TODO:
      return [...state, action.payload];

    case REMOVE_TODO:
      return state.filter((todo) => todo.id !== action.payload);

    case EDIT_TODO:
      return state.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo
      );

    default:
      return state;
  }
}