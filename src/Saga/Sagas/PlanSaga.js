import { call, put, takeLatest } from 'redux-saga/effects';
import { database, ref, get } from '../firebaseConfig';
import { FETCH_PLANDATA_REQUEST,FETCH_PLANDATA_SUCCESS,FETCH_PLANDATA_FAILURE } from '../Actions';


export function* fetchplanDataSaga() {
  try {
    const dbRef = ref(database, '/MyDetails/MyPlan'); 
    //const snapshot = yield call(() => get(dbRef));
    const snapshot=yield call(get,dbRef);
    const data = snapshot.val();
    yield put({ type: FETCH_PLANDATA_SUCCESS, payload: data }); 
  } catch (error) {
    yield put({ type: FETCH_PLANDATA_FAILURE, payload: error.message });
  }
};

function* planDataSaga() {
  yield takeLatest(FETCH_PLANDATA_REQUEST, fetchplanDataSaga);
};

export default planDataSaga;


