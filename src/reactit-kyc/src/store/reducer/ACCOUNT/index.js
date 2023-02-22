import { TRY_ACCOUNT } from '../../actions/actionTypes';

const initialState = {
  account: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case TRY_ACCOUNT:
      return {
        ...state,
        account: action.payload,
      };
    default:
      return state;
  }
};

export default reducer;
