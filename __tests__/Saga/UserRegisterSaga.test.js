import { call, put, takeLatest } from 'redux-saga/effects';
import { REGISTER_USER_REQUEST, REGISTER_USER_SUCCESS, REGISTER_USER_FAILURE } from '../../src/Saga/Actions';
import userRegistrationSaga, { registerUserSaga } from '../../src/Saga/Sagas/UserRegisterSaga';
import { database, ref, set } from '../../src/Saga/firebaseConfig';

jest.mock('../../src/Saga/firebaseConfig', () => ({
  database: jest.fn(),
  ref: jest.fn(),
  set: jest.fn(),
}));

describe('registerUserSaga', () => {
  it('should handle successful user registration', () => {
    const action = {
      payload: {
        emailId: 'user@example.com',
        userData: { name: 'John Doe', age: 30 }
      }
    };
    const generator = registerUserSaga(action);
    const sanitizedEmailId = 'user,example,com';

    const userRef = ref(database, `/Users/${sanitizedEmailId}`);


    expect(generator.next().value).toEqual(call(set, userRef, action.payload.userData));


    expect(generator.next().value).toEqual(
      put({ type: REGISTER_USER_SUCCESS, payload: action.payload.userData })
    );


    expect(generator.next().done).toBe(true);
  });

  it('should handle error during user registration', () => {
    const action = {
      payload: {
        emailId: 'user@example.com',
        userData: { name: 'John Doe', age: 30 }
      }
    };
    const generator = registerUserSaga(action);
    const sanitizedEmailId = 'user,example,com';
    const userRef = ref(database, `/Users/${sanitizedEmailId}`);
    const mockError = new Error('Failed to register user');


    expect(generator.next().value).toEqual(call(set, userRef, action.payload.userData));


    expect(generator.throw(mockError).value).toEqual(
      put({ type: REGISTER_USER_FAILURE, payload: 'Failed to register user' })
    );


    expect(generator.next().done).toBe(true);
  });
  it('should match snapshot for errors during user registration', () => {
    const action = {
      payload: {
        emailId: 'user@example.com',
        userData: { name: 'John Doe', age: 30 }
      }
    };
    const generator = registerUserSaga(action);
    const sanitizedEmailId = 'user,example,com';
    const userRef = ref(database, `/Users/${sanitizedEmailId}`);
    const mockError = new Error('Failed to register user');


    expect(generator.next().value).toMatchSnapshot();


    expect(generator.throw(mockError).value).toMatchSnapshot();
  });
});

describe('userRegistrationSaga', () => {
  it('should take latest REGISTER_USER_REQUEST action', () => {
    const generator = userRegistrationSaga();

    expect(generator.next().value).toEqual(takeLatest(REGISTER_USER_REQUEST, registerUserSaga));
    expect(generator.next().done).toBeTruthy();
  });
  it('should match snapshot for userRegistrationSaga', () => {
    const generator = userRegistrationSaga();

    expect(generator.next().value).toMatchSnapshot();
  });
});
