import { combineReducers } from "redux";
import reducer from "./ArtistDataReducer";
import liveEventReducer from './LiveEventReducer';
import localEventReducer from './LocalEventReducer';
import transactionReducer from './TransactionReducer';
import myAccountReducer from './MyAccountReducer';
import payBillReducer from './PayBillReducer';
import planReducer from './PlanReducer';
import paymentReducer from './PaymentReducer';
import promotionReducer from './PromotionReducer';
import userRegistrationReducer from "./UserRegisterReducer";


const App = combineReducers({
    ArtistData: reducer,
    LiveEventData:liveEventReducer,
    LocalEventData:localEventReducer,
    TransactionData:transactionReducer,
    MyAccountData:myAccountReducer,
    PayBillData:payBillReducer,
    PlanData:planReducer,
    PaymentData:paymentReducer,
    PromotionData:promotionReducer,
    UserData:userRegistrationReducer,
});
export default App;