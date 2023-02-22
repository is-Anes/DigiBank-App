import { TRY_REGISTER, TRY_AUTH, SET_FIRST_SECURITY } from '../actionTypes';

export const KycRegisterInfos = (data) => ({
  type: TRY_REGISTER,
  payload: data,
});

export const LoggedUsedInfo = (data) => ({
  type: TRY_AUTH,
  payload: data,
});

export const SetFirstSecurity = (payload) => ({
  type: SET_FIRST_SECURITY,
  payload,
});
