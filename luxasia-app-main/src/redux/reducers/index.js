import { combineReducers } from 'redux';

import homeReducer from '@reducers/home';
import productRegReducer from '@reducers/product-registration';

export default combineReducers({ homeReducer, productRegReducer });
