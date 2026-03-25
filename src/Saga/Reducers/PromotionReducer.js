import { FETCH_PROMOTIONDATA_REQUEST,FETCH_PROMOTIONDATA_SUCCESS,FETCH_PROMOTIONDATA_FAILURE } from "../Actions";
const initialState = {
    promotiondata: [],
    loading: false,
    error: null,
};

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_PROMOTIONDATA_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_PROMOTIONDATA_SUCCESS:
            return { ...state, loading: false, promotiondata: action.payload };
        case FETCH_PROMOTIONDATA_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export default dataReducer;


