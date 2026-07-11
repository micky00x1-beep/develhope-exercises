export interface CounterState {
  count: number;
}

const initialState: CounterState = {
  count: 0,
};

// Action Types
export const INCREMENT = "INCREMENT";
export const DECREMENT = "DECREMENT";
export const RESET = "RESET";

// Action Creators
export const increment = () => ({
  type: INCREMENT,
});

export const decrement = () => ({
  type: DECREMENT,
});

export const reset = () => ({
  type: RESET,
});

// Reducer
export function counterReducer(
  state = initialState,
  action: { type: string }
): CounterState {
  switch (action.type) {
    case INCREMENT:
      return {
        count: state.count + 1,
      };

    case DECREMENT:
      return {
        count: state.count - 1,
      };

    case RESET:
      return {
        count: 0,
      };

    default:
      return state;
  }
}