import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_LIVEEVENTDATA_REQUEST,FETCH_LIVEEVENTDATA_SUCCESS,FETCH_LIVEEVENTDATA_FAILURE } from '../Actions';
import { database, ref, get } from '../firebaseConfig';

export function* fetchliveDataSaga() {
  try {
    const dbRef = ref(database, '/LiveEvent'); 
    //const snapshot = yield call(() => get(dbRef));
    const snapshot = yield call(get, dbRef);
    const data = snapshot.val(); 
    yield put({ type: FETCH_LIVEEVENTDATA_SUCCESS, payload: data }); 
  } catch (error) {
    yield put({ type: FETCH_LIVEEVENTDATA_FAILURE, payload: error.message });
  }
};

function* liveFetchDataSaga() {
  yield takeLatest(FETCH_LIVEEVENTDATA_REQUEST, fetchliveDataSaga);
};

export default liveFetchDataSaga;


