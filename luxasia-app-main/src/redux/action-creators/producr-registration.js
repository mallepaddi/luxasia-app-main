import {
  SUCCESS,
  FAIL,
  GET_PRODUCT_DROPDOWN,
  POST_PRODUCT_DROPDOWN_REG,
  GET_STORE_DROPDOWN,
  GET_BY_WARRENTY_DETAILS,
  UPDATE_PRODUCT_DROPDOWN_REG,
  GET_SERIAL_NUMBER
} from '../action-types';

export const getProductDropdown = () => (dispatch) =>
  dispatch({
    type: GET_PRODUCT_DROPDOWN,
    payload: {
      request: {
        url: '/public/productDropdown'
        //   headers: {
        //     Authorization: `Bearer ${localStorage.getItem('token')}`
        //   }
      },
      options: {
        onSuccess: ({ response }) => {
          const {
            data: { data }
          } = response;
          dispatch({
            type: `${GET_PRODUCT_DROPDOWN}_${SUCCESS}`,
            payload: data
          });
          return Promise.resolve();
        },
        onError: (exception) => {
          if (exception.error.isAxiosError) {
            const {
              response: { data: xhrError }
            } = exception.error;
            window.console.error(xhrError);
            dispatch({
              type: `${GET_PRODUCT_DROPDOWN}_${FAIL}`,
              payload: xhrError
            });
            return Promise.reject(xhrError);
          }
          window.console.error(exception);
          dispatch({
            type: `${GET_PRODUCT_DROPDOWN}_${FAIL}`,
            payload: exception
          });
          return Promise.reject(exception);
        }
      }
    }
  });

export const getStoreDataDropdown = () => (dispatch) =>
  dispatch({
    type: GET_STORE_DROPDOWN,
    payload: {
      request: {
        url: '/public/storeDropdown'
        //   headers: {
        //     Authorization: `Bearer ${localStorage.getItem('token')}`
        //   }
      },
      options: {
        onSuccess: ({ response }) => {
          const {
            data: { data }
          } = response;
          dispatch({
            type: `${GET_STORE_DROPDOWN}_${SUCCESS}`,
            payload: data
          });
          return Promise.resolve();
        },
        onError: (exception) => {
          if (exception.error.isAxiosError) {
            const {
              response: { data: xhrError }
            } = exception.error;
            window.console.error(xhrError);
            dispatch({
              type: `${GET_STORE_DROPDOWN}_${FAIL}`,
              payload: xhrError
            });
            return Promise.reject(xhrError);
          }
          window.console.error(exception);
          dispatch({
            type: `${GET_STORE_DROPDOWN}_${FAIL}`,
            payload: exception
          });
          return Promise.reject(exception);
        }
      }
    }
  });

export const addProductDropdown = (payload) => (dispatch) =>
  dispatch({
    type: POST_PRODUCT_DROPDOWN_REG,
    payload: {
      request: {
        url: '/public/checkingSerialNumberStatus',
        data: payload,
        method: 'POST'

        // headers: {
        //   Authorization: `Bearer ${localStorage.getItem('token')}`
        // }
      },
      options: {
        onSuccess: ({ response }) => {
          const {
            data: { data }
          } = response;
          dispatch({
            type: `${POST_PRODUCT_DROPDOWN_REG}_${SUCCESS}`,
            payload: data
          });
          return Promise.resolve();
        },
        onError: (exception) => {
          if (exception.error.isAxiosError) {
            const {
              response: { data: xhrError }
            } = exception.error;
            window.console.error(xhrError);
            dispatch({
              type: `${POST_PRODUCT_DROPDOWN_REG}_${FAIL}`,
              payload: xhrError
            });
            return Promise.reject(xhrError);
          }
          window.console.error(exception);
          dispatch({
            type: `${POST_PRODUCT_DROPDOWN_REG}_${FAIL}`,
            payload: exception
          });
          return Promise.reject(exception);
        }
      }
    }
  });

export const putProductDropdown = (payload) => (dispatch) =>
  dispatch({
    type: UPDATE_PRODUCT_DROPDOWN_REG,
    payload: {
      request: {
        url: `/public/warrantyRegistration`,
        data: payload,
        method: 'POST'
        // headers: {
        //   Authorization: `Bearer ${localStorage.getItem('token')}`
        // }
      },
      options: {
        onSuccess: ({ response }) => {
          window.console.log(response);
          const {
            data: { data }
          } = response;
          dispatch({
            type: `${UPDATE_PRODUCT_DROPDOWN_REG}_${SUCCESS}`,
            payload: data
          });
          return Promise.resolve(data);
        },
        onError: (exception) => {
          if (exception.error.isAxiosError) {
            const {
              response: { data: xhrError }
            } = exception.error;
            window.console.error(xhrError);
            dispatch({
              type: `${UPDATE_PRODUCT_DROPDOWN_REG}_${FAIL}`,
              payload: xhrError
            });
            return Promise.reject(xhrError);
          }
          window.console.error(exception);
          dispatch({
            type: `${UPDATE_PRODUCT_DROPDOWN_REG}_${FAIL}`,
            payload: exception
          });
          return Promise.reject(exception);
        }
      }
    }
  });

export const getWarrentyDeatils = (params) => (dispatch) =>
  dispatch({
    type: GET_BY_WARRENTY_DETAILS,
    payload: {
      request: {
        url: `/public/warrantyRegistrationsByNameAndNumber`,
        params,
        method: 'GET'
        //   headers: {
        //     Authorization: `Bearer ${localStorage.getItem('token')}`
        //   }
      },
      options: {
        onSuccess: ({ response }) => {
          const {
            data: { data }
          } = response;
          dispatch({
            type: `${GET_BY_WARRENTY_DETAILS}_${SUCCESS}`,
            payload: data
          });
          return Promise.resolve();
        },
        onError: (exception) => {
          if (exception.error.isAxiosError) {
            const {
              response: { data: xhrError }
            } = exception.error;
            window.console.error(xhrError);
            dispatch({
              type: `${GET_BY_WARRENTY_DETAILS}_${FAIL}`,
              payload: xhrError
            });
            return Promise.reject(xhrError);
          }
          window.console.error(exception);
          dispatch({
            type: `${GET_BY_WARRENTY_DETAILS}_${FAIL}`,
            payload: exception
          });
          return Promise.reject(exception);
        }
      }
    }
  });

export const getSerialNumberDeatils = () => (dispatch) =>
  dispatch({
    type: GET_SERIAL_NUMBER,
    payload: {
      request: {
        url: `/public/serialNumberCount`,
        method: 'GET'
        //   headers: {
        //     Authorization: `Bearer ${localStorage.getItem('token')}`
        //   }
      },
      options: {
        onSuccess: ({ response }) => {
          const {
            data: { data }
          } = response;
          dispatch({
            type: `${GET_SERIAL_NUMBER}_${SUCCESS}`,
            payload: data
          });
          return Promise.resolve();
        },
        onError: (exception) => {
          if (exception.error.isAxiosError) {
            const {
              response: { data: xhrError }
            } = exception.error;
            window.console.error(xhrError);
            dispatch({
              type: `${GET_SERIAL_NUMBER}_${FAIL}`,
              payload: xhrError
            });
            return Promise.reject(xhrError);
          }
          window.console.error(exception);
          dispatch({
            type: `${GET_SERIAL_NUMBER}_${FAIL}`,
            payload: exception
          });
          return Promise.reject(exception);
        }
      }
    }
  });
