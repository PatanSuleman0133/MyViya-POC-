import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_TRANSACTIONDATA_REQUEST, FETCH_TRANSACTIONDATA_SUCCESS, FETCH_TRANSACTIONDATA_FAILURE } from '../../src/Saga/Actions';
import transactionDataSaga, { fetchTransactionDataSaga } from '../../src/Saga/Sagas/TransactionSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchTransactionDataSaga', () => {
  it('should handle successful transaction data fetch', () => {
    const generator = fetchTransactionDataSaga();
    const dataRef = ref(database, '/MyBills');
    const mockSnapshot = { val: jest.fn().mockReturnValue([{ transactionId: '12345', amount: 100 }]) };


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_TRANSACTIONDATA_SUCCESS, payload: [{ transactionId: '12345', amount: 100 }] })
    );


    expect(generator.next().done).toBe(true);
  });


  it('should handle errors during transaction data fetch', () => {
    const generator = fetchTransactionDataSaga();
    const dataRef = ref(database, '/MyBills');
    const mockError = new Error('Failed to fetch transaction data');


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_TRANSACTIONDATA_FAILURE, payload: 'Failed to fetch transaction data' })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should match snapshot for errors during transaction data fetch', () => {
    const generator = fetchTransactionDataSaga();
    const dataRef = ref(database, '/MyBills');
    const mockError = new Error('Failed to fetch transaction data');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('transactionDataSaga', () => {
  it('should take latest FETCH_TRANSACTIONDATA_REQUEST action', () => {
    const generator = transactionDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_TRANSACTIONDATA_REQUEST, fetchTransactionDataSaga));
    expect(generator.next().done).toBeTruthy();
  });
  it('should match snapshot for transactionDataSaga', () => {
    const generator = transactionDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });
});
