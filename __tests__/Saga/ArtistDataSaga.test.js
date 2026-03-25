import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_DATA_REQUEST, FETCH_DATA_SUCCESS, FETCH_DATA_FAILURE } from '../../src/Saga/Actions';
import watchFetchDataSaga, { fetchDataSaga } from '../../src/Saga/Sagas/ArtistDataSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchDataSaga', () => {
  it('should handle successful data fetch', () => {
    const generator = fetchDataSaga();
    const dataRef = ref(database, '/artistData');
    const mockSnapshot = { val: jest.fn().mockReturnValue({ id: 1, name: 'Artist Name' }) };

    expect(generator.next().value).toEqual(call(get, dataRef));

    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_DATA_SUCCESS, payload: { id: 1, name: 'Artist Name' } })
    );

    expect(generator.next().done).toBe(true);
  });

  it('should handle errors during data fetch', () => {
    const generator = fetchDataSaga();
    const dataRef = ref(database, '/artistData');
    const mockError = new Error('Failed to fetch data');

    expect(generator.next().value).toEqual(call(get, dataRef));

    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_DATA_FAILURE, payload: 'Failed to fetch data' })
    );

    expect(generator.next().done).toBe(true);
  });

  it('should match the snapshot for error handling', () => {
    const generator = fetchDataSaga();
    const dataRef = ref(database, '/artistData');
    const mockError = new Error('Failed to fetch data');


    expect(generator.next().value).toMatchSnapshot();
    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('watchFetchDataSaga', () => {
  it('should take latest FETCH_DATA_REQUEST action', () => {
    const generator = watchFetchDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_DATA_REQUEST, fetchDataSaga));
    expect(generator.next().done).toBeTruthy();
  });

  it('should match the snapshot for watchFetchDataSaga', () => {
    const generator = watchFetchDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });
});


