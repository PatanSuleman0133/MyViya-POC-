import dataReducer from "../../src/Saga/Reducers/PlanReducer";
import { FETCH_PLANDATA_REQUEST,FETCH_PLANDATA_SUCCESS,FETCH_PLANDATA_FAILURE } from "../../src/Saga/Actions";

describe("dataReducer", () => {
  it("should return the initial state", () => {
    const initialState = {
      plandata: [],
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, {})).toEqual(initialState);
  });

  it("should handle FETCH_DATA_REQUEST", () => {
    const action = { type: FETCH_PLANDATA_REQUEST};

    const expectedState = {
      plandata: [],
      loading: true,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_SUCCESS", () => {
    const action = {
      type: FETCH_PLANDATA_SUCCESS,
      payload: [{ name: "Artist 1" }, { name: "Artist 2" }],
    };

    const expectedState = {
      plandata: action.payload,
      loading: false,
      error: null,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should handle FETCH_DATA_FAILURE", () => {
    const action = {
      type: FETCH_PLANDATA_FAILURE,
      payload: "An error occurred",
    };

    const expectedState = {
      plandata: [],
      loading: false,
      error: action.payload,
    };

    expect(dataReducer(undefined, action)).toEqual(expectedState);
  });

  it("should match the snapshot for FETCH_PLANDATA_SUCCESS", () => {
    const action = {
      type: FETCH_PLANDATA_SUCCESS,
      payload: [{ name: "Account 1" }, { name: "Account 2" }],
    };

    const newState = dataReducer(undefined, action);
    expect(newState).toMatchSnapshot();
  });
});
