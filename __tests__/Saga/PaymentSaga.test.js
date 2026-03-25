import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_PAYMENTDATA_REQUEST, FETCH_PAYMENTDATA_SUCCESS, FETCH_PAYMENTDATA_FAILURE } from '../../src/Saga/Actions';
import paymentDataSaga, { fetchpaymentDataSaga } from '../../src/Saga/Sagas/PaymentSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchpaymentDataSaga', () => {
  it('should handle successful payment data fetch', () => {
    const generator = fetchpaymentDataSaga();
    const dataRef = ref(database, '/MyDetails/PaymentMethod');
    const mockSnapshot = { val: jest.fn().mockReturnValue({ cardType: 'Visa', cardNumber: '**** 1234' }) };


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_PAYMENTDATA_SUCCESS, payload: { cardType: 'Visa', cardNumber: '**** 1234' } })
    );


    expect(generator.next().done).toBe(true);
  });


  it('should handle errors during payment data fetch', () => {
    const generator = fetchpaymentDataSaga();
    const dataRef = ref(database, '/MyDetails/PaymentMethod');
    const mockError = new Error('Failed to fetch payment data');


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_PAYMENTDATA_FAILURE, payload: 'Failed to fetch payment data' })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should match snapshot for errors during payment data fetch', () => {
    const generator = fetchpaymentDataSaga();
    const dataRef = ref(database, '/MyDetails/PaymentMethod');
    const mockError = new Error('Failed to fetch payment data');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('paymentDataSaga', () => {
  it('should take latest FETCH_PAYMENTDATA_REQUEST action', () => {
    const generator = paymentDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_PAYMENTDATA_REQUEST, fetchpaymentDataSaga));
    expect(generator.next().done).toBeTruthy();
  });

  it('should match snapshot for paymentDataSaga', () => {
    const generator = paymentDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });
});
