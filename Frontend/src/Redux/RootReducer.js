import { combineReducers } from 'redux'
import CompanyProfileReducer from './CompanyProfile/CompanyProfileReducer'
import SPreducer from './SP/SPreducer'
import JDreducer from './JD/JDreducer'
import PDreducer from './PD/PDreducer'
import ADreducer from './AD/ADreducer'
import CDreducer from './CD/CDreducer'
import ECreducer from './EC/ECreducer'
import authReducer from './auth/authReducer'
import companyDetailsReducer from './companyDetails/companyDetailsReducer';

const RootReducer = combineReducers({
    CompanyProfile : CompanyProfileReducer,
    SP : SPreducer,
    JD : JDreducer,
    PD : PDreducer,
    auth : authReducer,
    companyDetails : companyDetailsReducer,
    AD : ADreducer,
    CD : CDreducer,
    EC : ECreducer,
})

export default RootReducer