import dataReducer from "../../src/Saga/Reducers/PromotionReducer";
import { FETCH_PROMOTIONDATA_REQUEST, FETCH_PROMOTIONDATA_SUCCESS, FETCH_PROMOTIONDATA_FAILURE } from "../../src/Saga/Actions";

describe("dataReducer", () => {
    it("should return the initial state", () => {
        const initialState = {
            promotiondata: [],
            loading: false,
            error: null,
        };

        expect(dataReducer(undefined, {})).toEqual(initialState);
    });

    it("should handle FETCH_DATA_REQUEST", () => {
        const action = { type: FETCH_PROMOTIONDATA_REQUEST };

        const expectedState = {
            promotiondata: [],
            loading: true,
            error: null,
        };

        expect(dataReducer(undefined, action)).toEqual(expectedState);
    });

    it("should handle FETCH_DATA_SUCCESS", () => {
        const action = {
            type: FETCH_PROMOTIONDATA_SUCCESS,
            payload: [{ name: "Artist 1" }, { name: "Artist 2" }],
        };

        const expectedState = {
            promotiondata: action.payload,
            loading: false,
            error: null,
        };

        expect(dataReducer(undefined, action)).toEqual(expectedState);
    });

    it("should handle FETCH_DATA_FAILURE", () => {
        const action = {
            type: FETCH_PROMOTIONDATA_FAILURE,
            payload: "An error occurred",
        };

        const expectedState = {
            promotiondata: [],
            loading: false,
            error: action.payload,
        };

        expect(dataReducer(undefined, action)).toEqual(expectedState);
    });

    it("should match the snapshot for FETCH_PROMOTIONDATA_SUCCESS", () => {
        const action = {
          type: FETCH_PROMOTIONDATA_SUCCESS,
          payload: [{ name: "Account 1" }, { name: "Account 2" }],
        };
    
        const newState = dataReducer(undefined, action);
        expect(newState).toMatchSnapshot();
      });
});
