import { FETCH_PLANDATA_REQUEST, FETCH_PLANDATA_SUCCESS, FETCH_PLANDATA_FAILURE } from "../Actions";
const initialState = {
    plandata: [],
    loading: false,
    error: null,
};

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_PLANDATA_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_PLANDATA_SUCCESS:
            return { ...state, loading: false, plandata: action.payload };
        case FETCH_PLANDATA_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export default dataReducer;


