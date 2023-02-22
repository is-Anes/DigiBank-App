import { GET_BENEFICIARIES } from '../../actions/actionTypes';

const initialState = {
  beneficiaries: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_BENEFICIARIES:
      return {
        ...state,
        beneficiaries: action.payload,
      };
    default:
      return state;
  }
};

export default reducer;
