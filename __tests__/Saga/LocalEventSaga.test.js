import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_LOCALEVENTDATA_REQUEST, FETCH_LOCALEVENTDATA_SUCCESS, FETCH_LOCALEVENTDATA_FAILURE } from '../../src/Saga/Actions';
import localFetchDataSaga, { fetchlocalDataSaga } from '../../src/Saga/Sagas/LocalEventSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchlocalDataSaga', () => {
  it('should handle successful local event data fetch', () => {
    const generator = fetchlocalDataSaga();
    const dataRef = ref(database, '/EventDetails');
    const mockSnapshot = { val: jest.fn().mockReturnValue({ id: 1, eventName: 'Local Event' }) };


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_LOCALEVENTDATA_SUCCESS, payload: { id: 1, eventName: 'Local Event' } })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should handle errors during local event data fetch', () => {
    const generator = fetchlocalDataSaga();
    const dataRef = ref(database, '/EventDetails');
    const mockError = new Error('Failed to fetch local event data');


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_LOCALEVENTDATA_FAILURE, payload: 'Failed to fetch local event data' })
    );


    expect(generator.next().done).toBe(true);
  });
  it('should match snapshot for local event data fetch failure', () => {
    const generator = fetchlocalDataSaga();
    const dataRef = ref(database, '/EventDetails');
    const mockError = new Error('Failed to fetch local event data');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('localFetchDataSaga', () => {
  it('should take latest FETCH_LOCALEVENTDATA_REQUEST action', () => {
    const generator = localFetchDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_LOCALEVENTDATA_REQUEST, fetchlocalDataSaga));
    expect(generator.next().done).toBeTruthy();
  });

  it('should match snapshot for localFetchDataSaga', () => {
    const generator = localFetchDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });
});
