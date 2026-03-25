import { call, put, takeLatest } from 'redux-saga/effects';
import { database, ref, get, child } from '../firebaseConfig'; 
import { FETCH_USER_REQUEST, FETCH_USER_SUCCESS, FETCH_USER_FAILURE } from '../Actions';

export function* fetchUserSaga(action) {
  try {
    const { emailId } = action.payload;
    const sanitizedEmailId = emailId.replace('.', ',');
    const userRef = ref(database);
    const userSnapshot = yield call(get, child(userRef, `/Users/${sanitizedEmailId}`));

    if (userSnapshot.exists()) {
      const userData = userSnapshot.val();
      yield put({ type: FETCH_USER_SUCCESS, payload: userData });
    } else {
      throw new Error('User not found');
    }
  } catch (error) {
    yield put({ type: FETCH_USER_FAILURE, payload: error.message });
  }
}

function* userFetchSaga() {
  yield takeLatest(FETCH_USER_REQUEST, fetchUserSaga);
}

export default userFetchSaga;
