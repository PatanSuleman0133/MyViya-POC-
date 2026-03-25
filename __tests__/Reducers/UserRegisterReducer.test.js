import userRegistrationReducer from "../../src/Saga/Reducers/UserRegisterReducer";
import {
  REGISTER_USER_REQUEST,
  REGISTER_USER_SUCCESS,
  REGISTER_USER_FAILURE,
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
  USER_LOGOUT,
} from "../../src/Saga/Actions";

describe("userRegistrationReducer", () => {
  const initialState = {
    loading: false,
    user: null,
    error: null,
  };

  it("should return the initial state", () => {
    expect(userRegistrationReducer(undefined, {})).toEqual(initialState);
  });

  it("should handle REGISTER_USER_REQUEST", () => {
    const action = { type: REGISTER_USER_REQUEST };

    const expectedState = {
      ...initialState,
      loading: true,
    };

    expect(userRegistrationReducer(initialState, action)).toEqual(expectedState);
  });

  it("should handle REGISTER_USER_SUCCESS", () => {
    const action = {
      type: REGISTER_USER_SUCCESS,
      payload: { userData: { id: 1, name: "John Doe" } },
    };

    const expectedState = {
      ...initialState,
      loading: false,
      user: action.payload.userData,
    };

    expect(userRegistrationReducer(initialState, action)).toEqual(expectedState);
  });

  it("should handle REGISTER_USER_FAILURE", () => {
    const action = {
      type: REGISTER_USER_FAILURE,
      payload: "Registration failed",
    };

    const expectedState = {
      ...initialState,
      loading: false,
      error: action.payload,
    };

    expect(userRegistrationReducer(initialState, action)).toEqual(expectedState);
  });

  it("should handle FETCH_USER_REQUEST", () => {
    const action = { type: FETCH_USER_REQUEST };

    const expectedState = {
      ...initialState,
      loading: true,
    };

    expect(userRegistrationReducer(initialState, action)).toEqual(expectedState);
  });

  it("should handle FETCH_USER_SUCCESS", () => {
    const action = {
      type: FETCH_USER_SUCCESS,
      payload: { id: 1, name: "John Doe" },
    };

    const expectedState = {
      ...initialState,
      loading: false,
      user: action.payload,
    };

    expect(userRegistrationReducer(initialState, action)).toEqual(expectedState);
  });

  it("should handle FETCH_USER_FAILURE", () => {
    const action = {
      type: FETCH_USER_FAILURE,
      payload: "Fetch user failed",
    };

    const expectedState = {
      ...initialState,
      loading: false,
      error: action.payload,
    };

    expect(userRegistrationReducer(initialState, action)).toEqual(expectedState);
  });

  it("should handle USER_LOGOUT", () => {
    const action = { type: USER_LOGOUT };

    const currentState = {
      loading: false,
      user: { id: 1, name: "John Doe" },
      error: null,
    };

    expect(userRegistrationReducer(currentState, action)).toEqual(initialState);
  });

  it("should match the snapshot for FETCH_USER_SUCCESS", () => {
    const action = {
      type: FETCH_USER_SUCCESS,
      payload: [{ name: "Account 1" }, { name: "Account 2" }],
    };

    const newState = userRegistrationReducer(undefined, action);
    expect(newState).toMatchSnapshot();
  });
});
