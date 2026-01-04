import {B_CTC,B_Description,M_CTC,M_Description,P_CTC,P_Description} from './PDTypes';

const initialState = {
    text1: "",
    text2: "",
    text3: "",
    text4: "",
    text5: "",
    text6: "",
};

export default function PDreducer(state = initialState,action){
    switch (action.type) {
        case B_CTC:
            return{
                ...StaticRange,
                text1: action.payload,
            };
        case B_Description:
            return{
                ...StaticRange,
                text2: action.payload,
            };
        case M_CTC:
            return{
                ...StaticRange,
                text3: action.payload,
            };
        case M_Description:
            return{
                ...StaticRange,
                text4: action.payload,
            };
        case P_CTC:
            return{
                ...StaticRange,
                text5: action.payload,
            };
        case P_Description:
            return{
                ...StaticRange,
                text6: action.payload,
            };
        default:
            return state;
    }
};