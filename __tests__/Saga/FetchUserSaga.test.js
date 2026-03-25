import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_USER_REQUEST, FETCH_USER_SUCCESS, FETCH_USER_FAILURE } from '../../src/Saga/Actions';
import watchUserFetchSaga, { fetchUserSaga } from '../../src/Saga/Sagas/FetchUserSaga';
import { database, ref, get, child } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
  child: jest.fn(),
}));

describe('fetchUserSaga', () => {
  it('should handle successful user fetch', () => {
    const generator = fetchUserSaga({ payload: { emailId: 'user@example.com' } });
    const sanitizedEmailId = 'user,example,com';
    const userRef = ref(database);
    const userSnapshot = { exists: jest.fn().mockReturnValue(true), val: jest.fn().mockReturnValue({ id: 1, name: 'John Doe' }) };

    expect(generator.next().value).toEqual(call(get, child(userRef, `/Users/${sanitizedEmailId}`)));

    expect(generator.next(userSnapshot).value).toEqual(
      put({ type: FETCH_USER_SUCCESS, payload: { id: 1, name: 'John Doe' } })
    );

    expect(generator.next().done).toBe(true);
  });

  it('should handle error when user not found', () => {
    const generator = fetchUserSaga({ payload: { emailId: 'user@example.com' } });
    const sanitizedEmailId = 'user,example,com';
    const userRef = ref(database);
    const userSnapshot = { exists: jest.fn().mockReturnValue(false) };

    expect(generator.next().value).toEqual(call(get, child(userRef, `/Users/${sanitizedEmailId}`)));


    expect(generator.next(userSnapshot).value).toEqual(
      put({ type: FETCH_USER_FAILURE, payload: 'User not found' })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should handle errors during data fetch', () => {
    const generator = fetchUserSaga({ payload: { emailId: 'user@example.com' } });
    const sanitizedEmailId = 'user,example,com';  // Sanitize the email id as per your logic
    const userRef = ref(database);
    const mockError = new Error('Failed to fetch user data');


    expect(generator.next().value).toEqual(call(get, child(userRef, `/Users/${sanitizedEmailId}`)));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_USER_FAILURE, payload: 'Failed to fetch user data' })
    );

    expect(generator.next().done).toBe(true);
  });

  it('should match snapshot for fetch error', () => {
    const generator = fetchUserSaga({ payload: { emailId: 'user@example.com' } });
    const sanitizedEmailId = 'user,example,com';
    const userRef = ref(database);
    const mockError = new Error('Failed to fetch user data');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('watchUserFetchSaga', () => {
  it('should take latest FETCH_USER_REQUEST action', () => {
    const generator = watchUserFetchSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_USER_REQUEST, fetchUserSaga));
    expect(generator.next().done).toBeTruthy();
  });

  it('should match snapshot for watchUserFetchSaga', () => {
    const generator = watchUserFetchSaga();


    expect(generator.next().value).toMatchSnapshot();
  });
});
