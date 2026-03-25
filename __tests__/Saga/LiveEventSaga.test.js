import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_LIVEEVENTDATA_REQUEST, FETCH_LIVEEVENTDATA_SUCCESS, FETCH_LIVEEVENTDATA_FAILURE } from '../../src/Saga/Actions';
import liveFetchDataSaga, { fetchliveDataSaga } from '../../src/Saga/Sagas/LiveEventSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';


jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchliveDataSaga', () => {
  it('should handle successful live event data fetch', () => {
    const generator = fetchliveDataSaga();
    const dataRef = ref(database, '/LiveEvent');
    const mockSnapshot = { val: jest.fn().mockReturnValue({ id: 1, eventName: 'Live Event' }) };


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_LIVEEVENTDATA_SUCCESS, payload: { id: 1, eventName: 'Live Event' } })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should handle errors during live event data fetch', () => {
    const generator = fetchliveDataSaga();
    const dataRef = ref(database, '/LiveEvent');
    const mockError = new Error('Failed to fetch live event data');


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_LIVEEVENTDATA_FAILURE, payload: 'Failed to fetch live event data' })
    );


    expect(generator.next().done).toBe(true);
  });
  it('should match snapshot for live event data fetch failure', () => {
    const generator = fetchliveDataSaga();
    const dataRef = ref(database, '/LiveEvent');
    const mockError = new Error('Failed to fetch live event data');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('liveFetchDataSaga', () => {
  it('should take latest FETCH_LIVEEVENTDATA_REQUEST action', () => {
    const generator = liveFetchDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_LIVEEVENTDATA_REQUEST, fetchliveDataSaga));
    expect(generator.next().done).toBeTruthy();
  });

  it('should match snapshot for liveFetchDataSaga', () => {
    const generator = liveFetchDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });
});

