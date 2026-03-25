import { FETCH_MYACCOUNTDATA_REQUEST, FETCH_MYACCOUNTDATA_SUCCESS, FETCH_MYACCOUNTDATA_FAILURE } from "../Actions";
const initialState = {
    myaccountdata: [],
    loading: false,
    error: null,
};

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_MYACCOUNTDATA_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_MYACCOUNTDATA_SUCCESS:
            return { ...state, loading: false, myaccountdata: action.payload };
        case FETCH_MYACCOUNTDATA_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export default dataReducer;


