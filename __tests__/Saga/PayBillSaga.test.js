import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_PAYBILLDATA_REQUEST, FETCH_PAYBILLDATA_SUCCESS, FETCH_PAYBILLDATA_FAILURE } from '../../src/Saga/Actions';
import payBillDataSaga, { fetchpayBillDataSaga } from '../../src/Saga/Sagas/PayBillSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchpayBillDataSaga', () => {
  it('should handle successful pay bill data fetch', () => {
    const generator = fetchpayBillDataSaga();
    const dataRef = ref(database, '/MyDetails/PayBill');
    const mockSnapshot = { val: jest.fn().mockReturnValue({ billAmount: 100, dueDate: '2024-12-30' }) };


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_PAYBILLDATA_SUCCESS, payload: { billAmount: 100, dueDate: '2024-12-30' } })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should handle errors during pay bill data fetch', () => {
    const generator = fetchpayBillDataSaga();
    const dataRef = ref(database, '/MyDetails/PayBill');
    const mockError = new Error('Failed to fetch pay bill data');


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_PAYBILLDATA_FAILURE, payload: 'Failed to fetch pay bill data' })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should match snapshot for errors during pay bill data fetch', () => {
    const generator = fetchpayBillDataSaga();
    const dataRef = ref(database, '/MyDetails/PayBill');
    const mockError = new Error('Failed to fetch pay bill data');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('payBillDataSaga', () => {
  it('should take latest FETCH_PAYBILLDATA_REQUEST action', () => {
    const generator = payBillDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_PAYBILLDATA_REQUEST, fetchpayBillDataSaga));
    expect(generator.next().done).toBeTruthy();
  });

  it('should match snapshot for payBillDataSaga', () => {
    const generator = payBillDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });
});
