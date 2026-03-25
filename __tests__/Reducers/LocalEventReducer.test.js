import dataReducer from "../../src/Saga/Reducers/LocalEventReducer";
import { FETCH_LOCALEVENTDATA_REQUEST,FETCH_LOCALEVENTDATA_SUCCESS,FETCH_LOCALEVENTDATA_FAILURE } from "../../src/Saga/Actions";

describe("dataReducer", () => {
  it("should return the initial state", () => {
    const initialState = {
      localEventdata: [],
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, {})).toEqual(initialState);
  });

  it("should handle FETCH_DATA_REQUEST", () => {
    const action = { type: FETCH_LOCALEVENTDATA_REQUEST };

    const expectedState = {
      localEventdata: [],
      loading: true,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_SUCCESS", () => {
    const action = {
      type: FETCH_LOCALEVENTDATA_SUCCESS,
      payload: [{ name: "Artist 1" }, { name: "Artist 2" }],
    };

    const expectedState = {
      localEventdata: action.payload,
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_FAILURE", () => {
    const action = {
      type: FETCH_LOCALEVENTDATA_FAILURE,
      payload: "An error occurred",
    };

    const expectedState = {
      localEventdata: [],
      loading: false,
      error: action.payload,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should match the snapshot for FETCH_LOCALEVENTDATA_SUCCESS", () => {
    const action = {
      type: FETCH_LOCALEVENTDATA_SUCCESS,
      payload: [{ name: "Event 1" }, { name: "Event 2" }],
    };

    const newState = dataReducer(undefined, action);
    expect(newState).toMatchSnapshot();
  });
});
