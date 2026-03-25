import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_TRANSACTIONDATA_SUCCESS, FETCH_TRANSACTIONDATA_REQUEST, FETCH_TRANSACTIONDATA_FAILURE } from '../Actions';
import { database, ref, get } from '../firebaseConfig';

export function* fetchTransactionDataSaga() {
  try {
    const dbRef = ref(database, '/MyBills');
    //const snapshot = yield call(() => get(dbRef));
    const snapshot = yield call(get, dbRef);
    const data = snapshot.val();
    yield put({ type: FETCH_TRANSACTIONDATA_SUCCESS, payload: data });
  } catch (error) {
    yield put({ type: FETCH_TRANSACTIONDATA_FAILURE, payload: error.message });
  }
};

function* transactionDataSaga() {
  yield takeLatest(FETCH_TRANSACTIONDATA_REQUEST, fetchTransactionDataSaga);
};

export default transactionDataSaga;


