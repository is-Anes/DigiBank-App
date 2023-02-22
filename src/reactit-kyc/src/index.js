import React from 'react'
import { AppStack } from "../navigation";

export default function index({ theme }) {
  return (
      <AppStack theme={theme} />
  )
}


export {authStack,appStackWaiting} from '../navigation';
export {kycReducers} from './store';
export {accountReducers} from './store'

