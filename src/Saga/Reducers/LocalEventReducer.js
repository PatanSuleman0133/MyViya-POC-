import { FETCH_LOCALEVENTDATA_FAILURE,FETCH_LOCALEVENTDATA_SUCCESS,FETCH_LOCALEVENTDATA_REQUEST} from '../Actions';

const initialState = {
    localEventdata: [],
    loading: false,
    error: null,
};

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_LOCALEVENTDATA_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_LOCALEVENTDATA_SUCCESS:
            return { ...state, loading: false, localEventdata: action.payload };
        case FETCH_LOCALEVENTDATA_FAILURE:
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};
export default dataReducer;


