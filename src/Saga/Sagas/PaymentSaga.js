import { FETCH_PAYMENTDATA_REQUEST, FETCH_PAYMENTDATA_SUCCESS, FETCH_PAYMENTDATA_FAILURE } from "../Actions";
import { call, put, takeLatest } from 'redux-saga/effects';
import { database, ref, get } from '../firebaseConfig';

export function* fetchpaymentDataSaga() {
  try {
    const dbRef = ref(database, '/MyDetails/PaymentMethod');
    //const snapshot = yield call(() => get(dbRef));
    const snapshot = yield call(get, dbRef);
    const data = snapshot.val();
    yield put({ type: FETCH_PAYMENTDATA_SUCCESS, payload: data });
  } catch (error) {
    yield put({ type: FETCH_PAYMENTDATA_FAILURE, payload: error.message });
  }
};

function* paymentDataSaga() {
  yield takeLatest(FETCH_PAYMENTDATA_REQUEST, fetchpaymentDataSaga);
};

export default paymentDataSaga;