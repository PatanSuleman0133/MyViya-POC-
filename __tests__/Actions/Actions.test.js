import * as actions from '../../src/Saga/Actions';

describe("Action Creators", () => {
  describe("fetchData Actions", () => {
    it("should create an action to request data", () => {
      const expectedAction = {
        type: actions.FETCH_DATA_REQUEST,
      };
      expect(actions.fetchDataRequest()).toEqual(expectedAction);
    });

    it("should create an action for successful data fetch", () => {
      const mockUser = { id: 1, name: "John Doe" };
      const expectedAction = {
        type: actions.FETCH_DATA_SUCCESS,
        payload: mockUser,
      };
      expect(actions.fectchDataSuccess(mockUser)).toEqual(expectedAction);
    });

    it("should create an action for failed data fetch", () => {
      const mockError = "Fetch failed";
      const expectedAction = {
        type: actions.FETCH_DATA_FAILURE,
        payload: mockError,
      };
      expect(actions.fetchDataFailuer(mockError)).toEqual(expectedAction);
    });
  });

  describe("fetchLiveEventData Actions", () => {
    it("should create an action to request live event data", () => {
      const expectedAction = {
        type: actions.FETCH_LIVEEVENTDATA_REQUEST,
      };
      expect(actions.fetchLiveEventDataRequest()).toEqual(expectedAction);
    });

    it("should create an action for successful live event data fetch", () => {
      const mockData = { id: 2, eventName: "Live Event" };
      const expectedAction = {
        type: actions.FETCH_LIVEEVENTDATA_SUCCESS,
        payload: mockData,
      };
      expect(actions.fectchLiveEventDataSuccess(mockData)).toEqual(expectedAction);
    });

    it("should create an action for failed live event data fetch", () => {
      const mockError = "Live Event fetch failed";
      const expectedAction = {
        type: actions.FETCH_LIVEEVENTDATA_FAILURE,
        payload: mockError,
      };
      expect(actions.fetchLiveEventDataFailuer(mockError)).toEqual(expectedAction);
    });
  });

  describe("fetchLocalEventData Actions", () => {
    it("should create an action to request local event data", () => {
      const expectedAction = {
        type: actions.FETCH_LOCALEVENTDATA_REQUEST,
      };
      expect(actions.fetchLocalEventDataRequest()).toEqual(expectedAction);
    });

    it("should create an action for successful local event data fetch", () => {
      const mockData = { id: 3, eventName: "Local Event" };
      const expectedAction = {
        type: actions.FETCH_LOCALEVENTDATA_SUCCESS,
        payload: mockData,
      };
      expect(actions.fectchLocalEventDataSuccess(mockData)).toEqual(expectedAction);
    });

    it("should create an action for failed local event data fetch", () => {
      const mockError = "Local Event fetch failed";
      const expectedAction = {
        type: actions.FETCH_LOCALEVENTDATA_FAILURE,
        payload: mockError,
      };
      expect(actions.fetchLocalEventDataFailuer(mockError)).toEqual(expectedAction);
    });
  });

  describe("fetchTransactionData Actions", () => {
    it("should create an action to request transaction data", () => {
      const expectedAction = {
        type: actions.FETCH_TRANSACTIONDATA_REQUEST,
      };
      expect(actions.fetchTransactionDataRequest()).toEqual(expectedAction);
    });

    it("should create an action for successful transaction data fetch", () => {
      const mockData = { id: 4, amount: 100 };
      const expectedAction = {
        type: actions.FETCH_TRANSACTIONDATA_SUCCESS,
        payload: mockData,
      };
      expect(actions.fectchTransactionDataSuccess(mockData)).toEqual(expectedAction);
    });

    it("should create an action for failed transaction data fetch", () => {
      const mockError = "Transaction fetch failed";
      const expectedAction = {
        type: actions.FETCH_TRANSACTIONDATA_FAILURE,
        payload: mockError,
      };
      expect(actions.fetchTransactionDataFailuer(mockError)).toEqual(expectedAction);
    });
  });

  describe("registerUser Actions", () => {
    it("should create an action to request user registration", () => {
      const emailId = "test@example.com";
      const userData = { name: "John Doe" };
      const expectedAction = {
        type: actions.REGISTER_USER_REQUEST,
        payload: { emailId, userData },
      };
      expect(actions.registerUserRequest(emailId, userData)).toEqual(expectedAction);
    });

    it("should create an action for successful user registration", () => {
      const mockUser = { id: 5, name: "John Doe" };
      const expectedAction = {
        type: actions.REGISTER_USER_SUCCESS,
        payload: mockUser,
      };
      expect(actions.registerUserSuccess(mockUser)).toEqual(expectedAction);
    });

    it("should create an action for failed user registration", () => {
      const mockError = "Registration failed";
      const expectedAction = {
        type: actions.REGISTER_USER_FAILURE,
        payload: mockError,
      };
      expect(actions.registerUserFailure(mockError)).toEqual(expectedAction);
    });
  });

  describe("logoutUser Action", () => {
    it("should create an action to log out the user", () => {
      const expectedAction = {
        type: actions.USER_LOGOUT,
      };
      expect(actions.logoutUser()).toEqual(expectedAction);
    });
  });
});
