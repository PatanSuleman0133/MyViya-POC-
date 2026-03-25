import dataReducer from "../../src/Saga/Reducers/PaymentReducer";
import { FETCH_PAYMENTDATA_REQUEST,FETCH_PAYMENTDATA_SUCCESS,FETCH_PAYMENTDATA_FAILURE } from "../../src/Saga/Actions";

describe("dataReducer", () => {
  it("should return the initial state", () => {
    const initialState = {
      paymentdata: [],
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, {})).toEqual(initialState);
  });

  it("should handle FETCH_DATA_REQUEST", () => {
    const action = { type: FETCH_PAYMENTDATA_REQUEST };

    const expectedState = {
      paymentdata: [],
      loading: true,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_SUCCESS", () => {
    const action = {
      type: FETCH_PAYMENTDATA_SUCCESS,
      payload: [{ name: "Artist 1" }, { name: "Artist 2" }],
    };

    const expectedState = {
      paymentdata: action.payload,
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_FAILURE", () => {
    const action = {
      type: FETCH_PAYMENTDATA_FAILURE,
      payload: "An error occurred",
    };

    const expectedState = {
      paymentdata: [],
      loading: false,
      error: action.payload,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should match the snapshot for FETCH_PAYMENTDATA_SUCCESS", () => {
    const action = {
      type: FETCH_PAYMENTDATA_SUCCESS,
      payload: [{ name: "Account 1" }, { name: "Account 2" }],
    };

    const newState = dataReducer(undefined, action);
    expect(newState).toMatchSnapshot();
  });
});
