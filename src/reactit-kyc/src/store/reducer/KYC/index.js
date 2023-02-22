import {
  TRY_AUTH,
  TRY_REGISTER,
  SET_FIRST_SECURITY,
} from '../../actions/actionTypes';

const initialState = {
  user: null,
  kyc: {},
  firstSecurity: false,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case TRY_AUTH:
      return {
        ...state,
        user: action.payload,
        kyc: {},
      };
    case TRY_REGISTER:
      return {
        ...state,
        kyc: { ...state.kyc, ...action.payload },
      };
    case SET_FIRST_SECURITY:
      return {
        ...state,
        firstSecurity: action.payload,
      };
    default:
      return state;
  }
};

export default reducer;
