import { FETCH_TRANSACTIONDATA_REQUEST,FETCH_TRANSACTIONDATA_SUCCESS,FETCH_TRANSACTIONDATA_FAILURE } from "../Actions";
const initialState = {
    transactiondata: [],
    loading: false,
    error: null,
};

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_TRANSACTIONDATA_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_TRANSACTIONDATA_SUCCESS:
            return { ...state, loading: false, transactiondata: action.payload };
        case FETCH_TRANSACTIONDATA_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export default dataReducer;


