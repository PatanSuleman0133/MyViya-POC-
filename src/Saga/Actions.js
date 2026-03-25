export const FETCH_DATA_REQUEST = 'REQUEST';
export const FETCH_DATA_SUCCESS = 'SUCCESS';
export const FETCH_DATA_FAILURE = 'FAILURE';

export const fetchDataRequest = () => ({
    type: FETCH_DATA_REQUEST,
});

export const fectchDataSuccess = (user) => ({
    type: FETCH_DATA_SUCCESS,
    payload: user,
});

export const fetchDataFailuer = (error) => ({
    type: FETCH_DATA_FAILURE,
    payload: error,
});


// //Live Event Actions
export const FETCH_LIVEEVENTDATA_REQUEST = 'REQUEST_LIVE';
export const FETCH_LIVEEVENTDATA_SUCCESS = 'SUCCESS_LIVE';
export const FETCH_LIVEEVENTDATA_FAILURE = 'FAILURE_LIVE';

export const fetchLiveEventDataRequest = () => ({
    type: FETCH_LIVEEVENTDATA_REQUEST,
});

export const fectchLiveEventDataSuccess = (user) => ({
    type: FETCH_LIVEEVENTDATA_SUCCESS,
    payload: user,
});

export const fetchLiveEventDataFailuer = (error) => ({
    type: FETCH_LIVEEVENTDATA_FAILURE,
    payload: error,
});


// //Local Event Action
export const FETCH_LOCALEVENTDATA_REQUEST = 'REQUEST_LOCAL';
export const FETCH_LOCALEVENTDATA_SUCCESS = 'SUCCESS_LOCAL';
export const FETCH_LOCALEVENTDATA_FAILURE = 'FAILURE_LOCAL';

export const fetchLocalEventDataRequest = () => ({
    type: FETCH_LOCALEVENTDATA_REQUEST,
});

export const fectchLocalEventDataSuccess = (user) => ({
    type: FETCH_LOCALEVENTDATA_SUCCESS,
    payload: user,
});

export const fetchLocalEventDataFailuer = (error) => ({
    type: FETCH_LOCALEVENTDATA_FAILURE,
    payload: error,
});

// //TRANSACTION DATA
export const FETCH_TRANSACTIONDATA_REQUEST = 'REQUEST_TRANSACTION';
export const FETCH_TRANSACTIONDATA_SUCCESS = 'SUCCESS_TRANSACTION';
export const FETCH_TRANSACTIONDATA_FAILURE = 'FAILURE_TRANSACTION';

export const fetchTransactionDataRequest = () => ({
    type: FETCH_TRANSACTIONDATA_REQUEST,
});

export const fectchTransactionDataSuccess = (user) => ({
    type: FETCH_TRANSACTIONDATA_SUCCESS,
    payload: user,
});

export const fetchTransactionDataFailuer = (error) => ({
    type: FETCH_TRANSACTIONDATA_FAILURE,
    payload: error,
});

// //My Account
export const FETCH_MYACCOUNTDATA_REQUEST = 'REQUEST_MYACCOUNT';
export const FETCH_MYACCOUNTDATA_SUCCESS = 'SUCCESS_MYACCOUNT';
export const FETCH_MYACCOUNTDATA_FAILURE = 'FAILURE_MYACCOUNT';

export const fetchMyAccountDataRequest = () => ({
    type: FETCH_MYACCOUNTDATA_REQUEST,
});

export const fectchMyAccountDataSuccess = (user) => ({
    type: FETCH_MYACCOUNTDATA_SUCCESS,
    payload: user,
});

export const fetchMyAccountDataFailuer = (error) => ({
    type: FETCH_MYACCOUNTDATA_FAILURE,
    payload: error,
});


// //Pay Bill
export const FETCH_PAYBILLDATA_REQUEST = 'REQUEST_PAYBILL';
export const FETCH_PAYBILLDATA_SUCCESS = 'SUCCESS_PAYBILL';
export const FETCH_PAYBILLDATA_FAILURE = 'FAILURE_PAYBILL';

export const fetchPayBillDataRequest = () => ({
    type: FETCH_PAYBILLDATA_REQUEST,
});

export const fectchPayBillDataSuccess = (user) => ({
    type: FETCH_PAYBILLDATA_SUCCESS,
    payload: user,
});

export const fetchPayBillDataFailuer = (error) => ({
    type: FETCH_PAYBILLDATA_FAILURE,
    payload: error,
});

// // Plan
export const FETCH_PLANDATA_REQUEST = 'REQUEST_PLAN';
export const FETCH_PLANDATA_SUCCESS = 'SUCCESS_PLAN';
export const FETCH_PLANDATA_FAILURE = 'FAILURE_PLAN';

export const fetchPlanDataRequest = () => ({
    type: FETCH_PLANDATA_REQUEST,
});

export const fectchPlanDataSuccess = (user) => ({
    type: FETCH_PLANDATA_SUCCESS,
    payload: user,
});

export const fetchPlanDataFailuer = (error) => ({
    type: FETCH_PLANDATA_FAILURE,
    payload: error,
});

// // payment methods 
export const FETCH_PAYMENTDATA_REQUEST = 'REQUEST_PAYMENT';
export const FETCH_PAYMENTDATA_SUCCESS = 'SUCCESS_PAYMENT';
export const FETCH_PAYMENTDATA_FAILURE = 'FAILURE_PAYMENT';

export const fetchPaymentDataRequest = () => ({
    type: FETCH_PAYMENTDATA_REQUEST,
});

export const fectchPaymentDataSuccess = (user) => ({
    type: FETCH_PAYMENTDATA_SUCCESS,
    payload: user,
});

export const fetchPaymentDataFailuer = (error) => ({
    type: FETCH_PAYMENTDATA_FAILURE,
    payload: error,
});


// // promotion
export const FETCH_PROMOTIONDATA_REQUEST = 'REQUEST_PROMOTION';
export const FETCH_PROMOTIONDATA_SUCCESS = 'SUCCESS_PROMOTION';
export const FETCH_PROMOTIONDATA_FAILURE = 'FAILURE_PROMOTION';

export const fetchPromotionDataRequest = () => ({
    type: FETCH_PROMOTIONDATA_REQUEST,
});

export const fectchPromotionDataSuccess = (user) => ({
    type: FETCH_PROMOTIONDATA_SUCCESS,
    payload: user,
});

export const fetchPromotionDataFailuer = (error) => ({
    type: FETCH_PROMOTIONDATA_FAILURE,
    payload: error,
});


// // user data

export const REGISTER_USER_REQUEST = 'REGISTER_USER_REQUEST';
export const REGISTER_USER_SUCCESS = 'REGISTER_USER_SUCCESS';
export const REGISTER_USER_FAILURE = 'REGISTER_USER_FAILURE';

export const registerUserRequest = (emailId, userData) => ({
    type: REGISTER_USER_REQUEST,
    payload: { emailId, userData },
});

export const registerUserSuccess = (user) => ({
    type: REGISTER_USER_SUCCESS,
    payload: user,
});

export const registerUserFailure = (error) => ({
    type: REGISTER_USER_FAILURE,
    payload: error,
});

// // fetch user
export const FETCH_USER_REQUEST = 'FETCH_USER_REQUEST';
export const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
export const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';
export const USER_LOGOUT = 'USER_LOGOUT';

export const fetchUserRequest = (emailId) => ({
    type: FETCH_USER_REQUEST,
    payload: { emailId },
});

export const fetchUserSuccess = (user) => ({
    type: FETCH_USER_SUCCESS,
    payload: user,
});

export const fetchUserFailure = (error) => ({
    type: FETCH_USER_FAILURE,
    payload: error,
});

export const logoutUser = () => ({
    type: USER_LOGOUT,
});








