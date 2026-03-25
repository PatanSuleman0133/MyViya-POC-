import dataReducer from "../../src/Saga/Reducers/TransactionReducer";
import { FETCH_TRANSACTIONDATA_REQUEST,FETCH_TRANSACTIONDATA_SUCCESS,FETCH_TRANSACTIONDATA_FAILURE } from "../../src/Saga/Actions";

describe("dataReducer", () => {
  it("should return the initial state", () => {
    const initialState = {
      transactiondata: [],
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, {})).toEqual(initialState);
  });

  it("should handle FETCH_DATA_REQUEST", () => {
    const action = { type: FETCH_TRANSACTIONDATA_REQUEST };

    const expectedState = {
      transactiondata: [],
      loading: true,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_SUCCESS", () => {
    const action = {
      type: FETCH_TRANSACTIONDATA_SUCCESS,
      payload: [{ name: "Artist 1" }, { name: "Artist 2" }],
    };

    const expectedState = {
      transactiondata: action.payload,
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_FAILURE", () => {
    const action = {
      type: FETCH_TRANSACTIONDATA_FAILURE,
      payload: "An error occurred",
    };

    const expectedState = {
      transactiondata: [],
      loading: false,
      error: action.payload,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should match the snapshot for FETCH_TRANSACTIONDATA_SUCCESS", () => {
    const action = {
      type: FETCH_TRANSACTIONDATA_SUCCESS,
      payload: [{ name: "Account 1" }, { name: "Account 2" }],
    };

    const newState = dataReducer(undefined, action);
    expect(newState).toMatchSnapshot();
  });
});
