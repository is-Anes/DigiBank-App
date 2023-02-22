import {createStore, combineReducers, applyMiddleware, compose} from 'redux';
import thunk from 'redux-thunk';
import {kycReducers} from 'reactit-kyc';
import {cardReducers} from 'reactit-digibank-card';
import {
  transactionReducers,
  beneficiarieReducer,
} from 'reactit-digibank-transaction';
import themeReducer from './reducer/theme';

const reducers = combineReducers({
  ...kycReducers,
  ...cardReducers,
  ...transactionReducers,
  ...beneficiarieReducer,
  themeReducer,
});
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
export const store = createStore(
  reducers,
  /* preloadedState, */ composeEnhancers(applyMiddleware(thunk)),
);
