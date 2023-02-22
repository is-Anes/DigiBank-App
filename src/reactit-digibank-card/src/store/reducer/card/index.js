import { GET_CARD, GET_CARD_UPDATE } from '../../actions/actionTypes';

const initialState = {
  cards: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_CARD:
      return {
        ...state,
        cards: action.payload,
      };
    case GET_CARD_UPDATE:
      return {
        ...state,
        cards: state.cards.map((item, index) =>
          index === action.index ? { ...item, status: action.payload } : item
        ),
      };
    default:
      return state;
  }
};

export default reducer;
