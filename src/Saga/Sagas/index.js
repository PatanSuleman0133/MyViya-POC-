import { all, fork } from 'redux-saga/effects';
import watchFetchDataSaga from './ArtistDataSaga';
import liveFetchDataSaga from './LiveEventSaga';
import localFetchDataSaga from './LocalEventSaga';
import transactionDataSaga from './TransactionSaga';
import myAccountDataSaga from './MyAccountSaga';
import payBillDataSaga from './PayBillSaga';
import planDataSaga from './PlanSaga';
import paymentDataSaga from './PaymentSaga';
import promotionDataSaga from './PromotionSaga';
import userRegistrationSaga from './UserRegisterSaga';
import userFetchSaga from './FetchUserSaga';

export default function* rootSaga() {
    yield all([
        fork(watchFetchDataSaga),
        fork(liveFetchDataSaga),
        fork(localFetchDataSaga),
        fork(transactionDataSaga),
        fork(myAccountDataSaga),
        fork(payBillDataSaga),
        fork(planDataSaga),
        fork(paymentDataSaga),
        fork(promotionDataSaga),
        fork(userRegistrationSaga),
        fork(userFetchSaga),
    ]);
}

