import { GET_TRANSACTION } from '../../actions/actionTypes';

const initialState = {
  transactions: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_TRANSACTION:
      return {
        ...state,
        transactions: action.payload,
      };
    default:
      return state;
  }
};

export default reducer;
