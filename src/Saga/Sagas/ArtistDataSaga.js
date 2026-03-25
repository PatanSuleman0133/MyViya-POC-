import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_DATA_REQUEST, FETCH_DATA_SUCCESS, FETCH_DATA_FAILURE } from '../Actions';
import { database, ref, get } from '../firebaseConfig';

export function* fetchDataSaga() {
  try {
    const dbRef = ref(database, '/artistData'); 
    //const snapshot = yield call(() => get(dbRef));
    const snapshot = yield call(get, dbRef);
    const data = snapshot.val(); 
    yield put({ type: FETCH_DATA_SUCCESS, payload: data }); 
  } catch (error) {
    yield put({ type: FETCH_DATA_FAILURE, payload: error.message });
  }
};

function* watchFetchDataSaga() {
  yield takeLatest(FETCH_DATA_REQUEST, fetchDataSaga);
};

export default watchFetchDataSaga;


