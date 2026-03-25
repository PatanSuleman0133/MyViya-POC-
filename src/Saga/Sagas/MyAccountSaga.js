import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_MYACCOUNTDATA_REQUEST,FETCH_MYACCOUNTDATA_SUCCESS,FETCH_MYACCOUNTDATA_FAILURE } from '../Actions';
import { database, ref, get } from '../firebaseConfig';

export function* fetchMyAccountDataSaga() {
  try {
    const dbRef = ref(database, '/MyDetails/MyAccount'); 
    //const snapshot = yield call(() => get(dbRef));
    const snapshot = yield call(get, dbRef);
    const data = snapshot.val();
    yield put({ type: FETCH_MYACCOUNTDATA_SUCCESS, payload: data }); 
  } catch (error) {
    yield put({ type: FETCH_MYACCOUNTDATA_FAILURE, payload: error.message });
  }
};

function* myAccountDataSaga() {
  yield takeLatest(FETCH_MYACCOUNTDATA_REQUEST, fetchMyAccountDataSaga);
};

export default myAccountDataSaga;


