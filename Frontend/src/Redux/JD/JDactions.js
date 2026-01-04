import {SET_BOND,SET_DESCRIPTION,SET_DESIGNATION,SET_HIRES,SET_JOINING,SET_LOCATION,SET_ROLE,SET_TYPES } from './JDTypes';

export function setInput1(value){
    return{
        type: SET_INPUT1,
        payload: value,
    };
}

export function setInput2(value){
    return{
        type: SET_INPUT2,
        payload: value,
    };
}

export function setInput3(value){
    return{
        type: SET_INPUT3,
        payload: value,
    };
}

export function setInput4(value){
    return{
        type: SET_INPUT4,
        payload: value,
    };
}

export function setYesNoInput(value){
    return{
        type: SET_YES_NO_INPUT,
        payload: value,
    };
}

export function setInput5(value){
    return{
        type: SET_INPUT5,
        payload: value,
    };
}

export function setDate1(value){
    return{
        type: SET_DATE1,
        payload: value,
    };
}

export function setHires(value){
    return{
        type: SET_HIRES,
        payload: value,
    };
}

export function setWeekDays(value){
    return{
        type: SET_WEEKDAYS,
        payload: value,
    };
}



