import { TRY_REGISTER } from '../actionTypes';
import { TRY_AUTH } from '../actionTypes';
import { TRY_ACCOUNT } from '../actionTypes';



export const AccountLogged = (data) => ({
    type: TRY_ACCOUNT,
    payload: data,
  });