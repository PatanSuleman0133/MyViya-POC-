import { FETCH_PAYMENTDATA_REQUEST, FETCH_PAYMENTDATA_SUCCESS, FETCH_PAYMENTDATA_FAILURE } from "../Actions";
const initialState = {
    paymentdata: [],
    loading: false,
    error: null,
};

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_PAYMENTDATA_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_PAYMENTDATA_SUCCESS:
            return { ...state, loading: false, paymentdata: action.payload };
        case FETCH_PAYMENTDATA_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export default dataReducer;


