import { call, put, takeLatest } from 'redux-saga/effects';
import { database, ref, set } from '../firebaseConfig'; // Assuming these are correctly imported
import { REGISTER_USER_REQUEST, REGISTER_USER_SUCCESS, REGISTER_USER_FAILURE } from '../Actions';

export function* registerUserSaga(action) {
  try {
    const { emailId, userData } = action.payload;
    const sanitizedEmailId = emailId.replace('.', ',');
    const userRef = ref(database, `/Users/${sanitizedEmailId}`);

    yield call(set, userRef, userData);
    yield put({ type: REGISTER_USER_SUCCESS, payload: userData });
  } catch (error) {
    yield put({ type: REGISTER_USER_FAILURE, payload: error.message });
  }
}
function* userRegistrationSaga() {
  yield takeLatest(REGISTER_USER_REQUEST, registerUserSaga);
}

export default userRegistrationSaga;
