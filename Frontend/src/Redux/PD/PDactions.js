import {B_CTC,B_Description,M_CTC,M_Description,P_CTC,P_Description} from './PDTypes';

export function setBctc(value){
    return{
        type: B_CTC,
        payload: value,
    };
}

export function setBdescription(value){
    return{
        type: B_Description,
        payload: value,
    };
}
export function setMctc(value){
    return{
        type: M_CTC,
        payload: value,
    };
}

export function setMdescription(value){
    return{
        type: M_Description,
        payload: value,
    };
}
export function setPctc(value){
    return{
        type: P_CTC,
        payload: value,
    };
}

export function setPdescription(value){
    return{
        type: P_Description,
        payload: value,
    };
}

