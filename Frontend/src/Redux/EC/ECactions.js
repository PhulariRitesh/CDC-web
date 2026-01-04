import { CPI,BRANCHES,PROGRAMS,SET_YES_NO_INPUT1,SET_YES_NO_INPUT2,OTHER_CRITERIA } from "./ECTypes";

export function setCpi(value){
    return{
        type:CPI,
        payload:value,
    }
}

export function setBranches(branch){
    return{
        type:BRANCHES,
        payload:branch,
    }
}

export function setPrograms(program){
    return{
        type:PROGRAMS,
        payload:program,
    }
}

export function setYes_No(value){
    return{
        type:SET_YES_NO_INPUT1,
        payload:value,
    }
}

export function setYes_No2(value){
    return{
        type:SET_YES_NO_INPUT2,
        payload:value,
    }
}

export function setOther(value){
    return{
        type:OTHER_CRITERIA,
        payload:value,
    }
}