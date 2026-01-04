import { CPI,BRANCHES,PROGRAMS,SET_YES_NO_INPUT1,SET_YES_NO_INPUT2,OTHER_CRITERIA } from "./ECTypes";

const initialState = {
    cpi: "",
    branches: [],
    programs: [],
    set_yes_no: "",
    yes_no: "",
    other: "",
};
export default function ECreducer(state = initialState,action){
    switch (action.type){
        case CPI:
            return{
                ...state,
                cpi: action.payload,
            };
        case BRANCHES:
            return{
                ...state,
                branches: action.payload,
            };
        case PROGRAMS:
            return{
                ...state,
                programs: action.payload,
            };
        case SET_YES_NO_INPUT1:
            return{
                ...state,
                set_yes_no: action.payload,
            };
        case SET_YES_NO_INPUT2:
            return{
                ...state,
                yes_no: action.payload,
            };
        case OTHER_CRITERIA:
            return{
                ...state,
                other_criteria: action.payload,
            };
        default:
            return state;
    }
}