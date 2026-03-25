import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_MYACCOUNTDATA_REQUEST, FETCH_MYACCOUNTDATA_SUCCESS, FETCH_MYACCOUNTDATA_FAILURE } from '../../src/Saga/Actions';
import myAccountDataSaga, { fetchMyAccountDataSaga } from '../../src/Saga/Sagas/MyAccountSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchMyAccountDataSaga', () => {
  it('should handle successful my account data fetch', () => {
    const generator = fetchMyAccountDataSaga();
    const dataRef = ref(database, '/MyDetails/MyAccount');
    const mockSnapshot = { val: jest.fn().mockReturnValue({ id: 1, name: 'John Doe', email: 'john@example.com' }) };


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_MYACCOUNTDATA_SUCCESS, payload: { id: 1, name: 'John Doe', email: 'john@example.com' } })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should handle errors during my account data fetch', () => {
    const generator = fetchMyAccountDataSaga();
    const dataRef = ref(database, '/MyDetails/MyAccount');
    const mockError = new Error('Failed to fetch my account data');


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_MYACCOUNTDATA_FAILURE, payload: 'Failed to fetch my account data' })
    );


    expect(generator.next().done).toBe(true);
  });
  it('should match snapshot for errors during my account data fetch', () => {
    const generator = fetchMyAccountDataSaga();
    const dataRef = ref(database, '/MyDetails/MyAccount');
    const mockError = new Error('Failed to fetch my account data');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('myAccountDataSaga', () => {
  it('should take latest FETCH_MYACCOUNTDATA_REQUEST action', () => {
    const generator = myAccountDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_MYACCOUNTDATA_REQUEST, fetchMyAccountDataSaga));
    expect(generator.next().done).toBeTruthy();
  });

  it('should match snapshot for myAccountDataSaga', () => {
    const generator = myAccountDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });
});
