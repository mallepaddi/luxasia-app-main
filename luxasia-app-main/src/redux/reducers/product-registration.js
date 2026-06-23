import {
  SUCCESS,
  GET_PRODUCT_DROPDOWN,
  GET_STORE_DROPDOWN,
  POST_PRODUCT_DROPDOWN_REG,
  UPDATE_PRODUCT_DROPDOWN_REG,
  GET_SERIAL_NUMBER,
  GET_BY_WARRENTY_DETAILS
} from '../action-types';

const STATE_INIT = {
  isLoading: false,
  productDropdown: [],
  storeDropdown: [],
  regDetails: {},
  warrentyDetails: {},
  serialNum: {},
  warrentyList: {}
};

export default (state = STATE_INIT, { type, payload }) => {
  switch (type) {
    case GET_PRODUCT_DROPDOWN:
      return { ...state, isLoading: true };
    case `${GET_PRODUCT_DROPDOWN}_${SUCCESS}`:
      return { ...state, isLoading: false, productDropdown: [...payload] };
    case GET_STORE_DROPDOWN:
      return { ...state, isLoading: true };
    case `${GET_STORE_DROPDOWN}_${SUCCESS}`:
      return { ...state, isLoading: false, storeDropdown: [...payload] };
    case POST_PRODUCT_DROPDOWN_REG:
      return { ...state, isLoading: true };
    case `${POST_PRODUCT_DROPDOWN_REG}_${SUCCESS}`:
      return { ...state, isLoading: false, regDetails: { ...payload } };
    case UPDATE_PRODUCT_DROPDOWN_REG:
      return { ...state, isLoading: true };
    case `${UPDATE_PRODUCT_DROPDOWN_REG}_${SUCCESS}`:
      return { ...state, isLoading: false, warrentyDetails: { ...payload } };

    case GET_BY_WARRENTY_DETAILS:
      return { ...state, isLoading: true };
    case `${GET_BY_WARRENTY_DETAILS}_${SUCCESS}`:
      return { ...state, isLoading: false, warrentyList: { ...payload } };
    case GET_SERIAL_NUMBER:
      return { ...state, isLoading: true };
    case `${GET_SERIAL_NUMBER}_${SUCCESS}`:
      return { ...state, isLoading: false, serialNum: { ...payload } };
    default:
      return state;
  }
};
