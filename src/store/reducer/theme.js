import { SET_THEME } from '../actions/actionTypes';

const initialState = {
  dark: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_THEME:
      return {
        ...state,
        dark: action.payload,
      };
    default:
      return state;
  }
};

export default reducer;
