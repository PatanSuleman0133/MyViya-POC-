import { call, put, takeLatest } from 'redux-saga/effects';
import { database, ref, get } from '../firebaseConfig';
import { FETCH_PROMOTIONDATA_REQUEST,FETCH_PROMOTIONDATA_SUCCESS,FETCH_PROMOTIONDATA_FAILURE } from '../Actions';


export function* fetchpromotionDataSaga() {
  try {
    const dbRef = ref(database, '/MyDetails/Promotion'); 
    //const snapshot = yield call(() => get(dbRef));
    const snapshot=yield call(get,dbRef);
    const data = snapshot.val();
    yield put({ type: FETCH_PROMOTIONDATA_SUCCESS, payload: data }); 
  } catch (error) {
    yield put({ type: FETCH_PROMOTIONDATA_FAILURE, payload: error.message });
  }
};

function* promotionDataSaga() {
  yield takeLatest(FETCH_PROMOTIONDATA_REQUEST, fetchpromotionDataSaga);
};

export default promotionDataSaga;


