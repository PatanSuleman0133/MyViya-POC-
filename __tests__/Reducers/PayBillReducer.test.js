import dataReducer from "../../src/Saga/Reducers/PayBillReducer";
import { FETCH_PAYBILLDATA_REQUEST,FETCH_PAYBILLDATA_SUCCESS,FETCH_PAYBILLDATA_FAILURE } from "../../src/Saga/Actions";

describe("dataReducer", () => {
  it("should return the initial state", () => {
    const initialState = {
      paybilldata: [],
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, {})).toEqual(initialState);
  });

  it("should handle FETCH_DATA_REQUEST", () => {
    const action = { type: FETCH_PAYBILLDATA_REQUEST };

    const expectedState = {
      paybilldata: [],
      loading: true,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_SUCCESS", () => {
    const action = {
      type: FETCH_PAYBILLDATA_SUCCESS,
      payload: [{ name: "Artist 1" }, { name: "Artist 2" }],
    };

    const expectedState = {
      paybilldata: action.payload,
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_FAILURE", () => {
    const action = {
      type: FETCH_PAYBILLDATA_FAILURE,
      payload: "An error occurred",
    };

    const expectedState = {
      paybilldata: [],
      loading: false,
      error: action.payload,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should match the snapshot for FETCH_PAYBILLDATA_SUCCESS", () => {
    const action = {
      type: FETCH_PAYBILLDATA_SUCCESS,
      payload: [{ name: "Account 1" }, { name: "Account 2" }],
    };

    const newState = dataReducer(undefined, action);
    expect(newState).toMatchSnapshot();
  });
});
