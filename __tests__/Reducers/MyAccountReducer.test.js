import dataReducer from "../../src/Saga/Reducers/MyAccountReducer";
import { FETCH_MYACCOUNTDATA_REQUEST,FETCH_MYACCOUNTDATA_SUCCESS,FETCH_MYACCOUNTDATA_FAILURE } from "../../src/Saga/Actions";

describe("dataReducer", () => {
  it("should return the initial state", () => {
    const initialState = {
      myaccountdata: [],
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, {})).toEqual(initialState);
  });

  it("should handle FETCH_DATA_REQUEST", () => {
    const action = { type: FETCH_MYACCOUNTDATA_REQUEST};

    const expectedState = {
      myaccountdata: [],
      loading: true,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_SUCCESS", () => {
    const action = {
      type: FETCH_MYACCOUNTDATA_SUCCESS,
      payload: [{ name: "Artist 1" }, { name: "Artist 2" }],
    };

    const expectedState = {
      myaccountdata: action.payload,
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_FAILURE", () => {
    const action = {
      type: FETCH_MYACCOUNTDATA_FAILURE,
      payload: "An error occurred",
    };

    const expectedState = {
      myaccountdata: [],
      loading: false,
      error: action.payload,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should match the snapshot for FETCH_MYACCOUNTDATA_SUCCESS", () => {
    const action = {
      type: FETCH_MYACCOUNTDATA_SUCCESS,
      payload: [{ name: "Account 1" }, { name: "Account 2" }],
    };

    const newState = dataReducer(undefined, action);
    expect(newState).toMatchSnapshot();
  });
  
});
