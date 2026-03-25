import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_PLANDATA_REQUEST, FETCH_PLANDATA_SUCCESS, FETCH_PLANDATA_FAILURE } from '../../src/Saga/Actions';
import planDataSaga, { fetchplanDataSaga } from '../../src/Saga/Sagas/PlanSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchplanDataSaga', () => {
  it('should handle successful plan data fetch', () => {
    const generator = fetchplanDataSaga();
    const dataRef = ref(database, '/MyDetails/MyPlan');
    const mockSnapshot = { val: jest.fn().mockReturnValue({ planType: 'Premium', validity: '1 Year' }) };


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_PLANDATA_SUCCESS, payload: { planType: 'Premium', validity: '1 Year' } })
    );


    expect(generator.next().done).toBe(true);
  });



  it('should handle errors during plan data fetch', () => {
    const generator = fetchplanDataSaga();
    const dataRef = ref(database, '/MyDetails/MyPlan');
    const mockError = new Error('Failed to fetch plan data');


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_PLANDATA_FAILURE, payload: 'Failed to fetch plan data' })
    );


    expect(generator.next().done).toBe(true);
  });
  it('should match snapshot for errors during plan data fetch', () => {
    const generator = fetchplanDataSaga();
    const dataRef = ref(database, '/MyDetails/MyPlan');
    const mockError = new Error('Failed to fetch plan data');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });

});

describe('planDataSaga', () => {
  it('should take latest FETCH_PLANDATA_REQUEST action', () => {
    const generator = planDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_PLANDATA_REQUEST, fetchplanDataSaga));
    expect(generator.next().done).toBeTruthy();
  });

  it('should match snapshot for planDataSaga', () => {
    const generator = planDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });

});
