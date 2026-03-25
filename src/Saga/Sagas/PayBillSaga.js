import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_PAYBILLDATA_REQUEST, FETCH_PAYBILLDATA_SUCCESS, FETCH_PAYBILLDATA_FAILURE } from '../Actions';
import { database, ref, get } from '../firebaseConfig';

export function* fetchpayBillDataSaga() {
  try {
    const dbRef = ref(database, '/MyDetails/PayBill');
    //const snapshot = yield call(() => get(dbRef));
    const snapshot = yield call(get, dbRef);
    const data = snapshot.val();
    yield put({ type: FETCH_PAYBILLDATA_SUCCESS, payload: data });
  } catch (error) {
    yield put({ type: FETCH_PAYBILLDATA_FAILURE, payload: error.message });
  }
};

function* payBillDataSaga() {
  yield takeLatest(FETCH_PAYBILLDATA_REQUEST, fetchpayBillDataSaga);
};

export default payBillDataSaga;


