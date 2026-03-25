import dataReducer from "../../src/Saga/Reducers/LiveEventReducer";
import { FETCH_LIVEEVENTDATA_REQUEST,FETCH_LIVEEVENTDATA_SUCCESS,FETCH_LIVEEVENTDATA_FAILURE } from "../../src/Saga/Actions";

describe("dataReducer", () => {
  it("should return the initial state", () => {
    const initialState = {
      liveEventdata: [],
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, {})).toEqual(initialState);
  });

  it("should handle FETCH_DATA_REQUEST", () => {
    const action = { type: FETCH_LIVEEVENTDATA_REQUEST };

    const expectedState = {
      liveEventdata: [],
      loading: true,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_SUCCESS", () => {
    const action = {
      type: FETCH_LIVEEVENTDATA_SUCCESS,
      payload: [{ name: "Artist 1" }, { name: "Artist 2" }],
    };

    const expectedState = {
      liveEventdata: action.payload,
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_FAILURE", () => {
    const action = {
      type: FETCH_LIVEEVENTDATA_FAILURE,
      payload: "An error occurred",
    };

    const expectedState = {
      liveEventdata: [],
      loading: false,
      error: action.payload,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should match the snapshot for FETCH_LIVEEVENTDATA_SUCCESS", () => {
    const action = {
      type: FETCH_LIVEEVENTDATA_SUCCESS,
      payload: [{ name: "Event 1" }, { name: "Event 2" }],
    };

    const newState = dataReducer(undefined, action);
    expect(newState).toMatchSnapshot();
  });
  
});
