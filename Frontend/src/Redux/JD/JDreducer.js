import {SET_BOND,SET_DESCRIPTION,SET_DESIGNATION,SET_HIRES,SET_JOINING,SET_LOCATION,SET_ROLE,SET_TYPE,SET_WEEKDAYS } from './JDTypes';


const initialState = {
    text1: "",
    text2: "",
    text3: "",
    text4: "",
    yesNoInput: "",
    text5: "",
    date1: "",
    hires: 0,
    weekdays: 0,
};

const JDreducer = (state = initialState,action) => {
    switch (action.type) {
        case SET_ROLE:
            return{
                ...state,
                text1: action.payload,
            };
        case SET_DESIGNATION:
            return{
                ...state,
                text2: action.payload,
            };
        case SET_DESCRIPTION:
            return{
                ...state,
                text3: action.payload,
            };
        case SET_LOCATION:
            return{
                ...state,
                text4: action.payload,
                };
        case SET_BOND:
            return{
                ...state,
                yesNoInput: action.payload,
            };
        case SET_TYPE:
            return{
                ...state,
                text5: action.payload,
                };
        case SET_JOINING:
            return{
                ...state,
                date1: action.payload,
            };
        case SET_HIRES:
            return{
                ...state,
                hires: action.payload,
            };
        case SET_WEEKDAYS:
            return{
                ...state,
                weekdays: action.payload,
            };
        default:
            return state;
    }
};

export default JDreducer;
