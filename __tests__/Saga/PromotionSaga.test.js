import { call, put, takeLatest } from 'redux-saga/effects';
import { FETCH_PROMOTIONDATA_REQUEST, FETCH_PROMOTIONDATA_SUCCESS, FETCH_PROMOTIONDATA_FAILURE } from '../../src/Saga/Actions';
import promotionDataSaga, { fetchpromotionDataSaga } from '../../src/Saga/Sagas/PromotionSaga';
import { database, ref, get } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  get: jest.fn(),
}));

describe('fetchpromotionDataSaga', () => {
  it('should handle successful promotion data fetch', () => {
    const generator = fetchpromotionDataSaga();
    const dataRef = ref(database, '/MyDetails/Promotion');
    const mockSnapshot = { val: jest.fn().mockReturnValue({ promotionType: 'Discount', validity: '1 Month' }) };


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.next(mockSnapshot).value).toEqual(
      put({ type: FETCH_PROMOTIONDATA_SUCCESS, payload: { promotionType: 'Discount', validity: '1 Month' } })
    );


    expect(generator.next().done).toBe(true);
  });


  it('should handle errors during promotion data fetch', () => {
    const generator = fetchpromotionDataSaga();
    const dataRef = ref(database, '/MyDetails/Promotion');
    const mockError = new Error('Failed to fetch promotion data');


    expect(generator.next().value).toEqual(call(get, dataRef));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: FETCH_PROMOTIONDATA_FAILURE, payload: 'Failed to fetch promotion data' })
    );


    expect(generator.next().done).toBe(true);
  });
  it('should match snapshot for errors during promotion data fetch', () => {
    const generator = fetchpromotionDataSaga();
    const dataRef = ref(database, '/MyDetails/Promotion');
    const mockError = new Error('Failed to fetch promotion data');

    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('promotionDataSaga', () => {
  it('should take latest FETCH_PROMOTIONDATA_REQUEST action', () => {
    const generator = promotionDataSaga();

    expect(generator.next().value).toEqual(takeLatest(FETCH_PROMOTIONDATA_REQUEST, fetchpromotionDataSaga));
    expect(generator.next().done).toBeTruthy();
  });
  it('should match snapshot for promotionDataSaga', () => {
    const generator = promotionDataSaga();


    expect(generator.next().value).toMatchSnapshot();
  });

});
