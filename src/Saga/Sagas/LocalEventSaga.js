import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_LOCALEVENTDATA_FAILURE,FETCH_LOCALEVENTDATA_SUCCESS,FETCH_LOCALEVENTDATA_REQUEST } from '../Actions';
import { database, ref, get } from '../firebaseConfig';

export function* fetchlocalDataSaga() {
  try {
    const dbRef = ref(database, '/EventDetails'); 
    //const snapshot = yield call(() => get(dbRef));
    const snapshot = yield call(get, dbRef);
    const data = snapshot.val();
    yield put({ type: FETCH_LOCALEVENTDATA_SUCCESS, payload: data }); 
  } catch (error) {
    yield put({ type: FETCH_LOCALEVENTDATA_FAILURE, payload: error.message });
  }
};

function* localFetchDataSaga() {
  yield takeLatest(FETCH_LOCALEVENTDATA_REQUEST, fetchlocalDataSaga);
};

export default localFetchDataSaga;


