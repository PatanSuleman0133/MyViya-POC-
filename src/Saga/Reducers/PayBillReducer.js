import { FETCH_PAYBILLDATA_REQUEST, FETCH_PAYBILLDATA_SUCCESS, FETCH_PAYBILLDATA_FAILURE } from "../Actions";
const initialState = {
    paybilldata: [],
    loading: false,
    error: null,
};

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_PAYBILLDATA_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_PAYBILLDATA_SUCCESS:
            return { ...state, loading: false, paybilldata: action.payload };
        case FETCH_PAYBILLDATA_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export default dataReducer;


