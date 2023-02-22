import { GET_CARD, GET_CARD_UPDATE } from '../actionTypes';

export const setCard = (payload) => ({
  type: GET_CARD,
  payload,
});

export const updateCard = (payload, index) => ({
  type: GET_CARD_UPDATE,
  payload,
  index,
});
