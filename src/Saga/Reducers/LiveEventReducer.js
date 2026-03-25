import { FETCH_LIVEEVENTDATA_FAILURE,FETCH_LIVEEVENTDATA_REQUEST,FETCH_LIVEEVENTDATA_SUCCESS } from '../Actions';

const initialState = {
    liveEventdata: [],
    loading: false,
    error: null,
};

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_LIVEEVENTDATA_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_LIVEEVENTDATA_SUCCESS:
            return { ...state, loading: false, liveEventdata: action.payload };
        case FETCH_LIVEEVENTDATA_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export default dataReducer;


