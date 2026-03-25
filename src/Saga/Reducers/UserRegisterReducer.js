import {
  REGISTER_USER_REQUEST,
  REGISTER_USER_SUCCESS,
  REGISTER_USER_FAILURE,
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
  USER_LOGOUT,
} from '../Actions';

const initialState = {
  loading: false,
  user: null, 
  error: null,
};

const userRegistrationReducer = (state = initialState, action) => {
  switch (action.type) {
   
    case REGISTER_USER_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case REGISTER_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        user: action.payload.userData,
        error: null,
      };

    case REGISTER_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload, 
      };

    case FETCH_USER_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        user: action.payload,
        error: null,
      };

    case FETCH_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case USER_LOGOUT:
      return{
        ...initialState,
      }

    default:
      return state;
  }
};

export default userRegistrationReducer;
