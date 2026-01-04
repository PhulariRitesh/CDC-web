// import { SELECT_DATE } from "./SPTypes"
import { SET_INPUT1 } from "./SPTypes";
import { SET_INPUT2 } from "./SPTypes";
import { SET_DATE1 } from "./SPTypes";
import { SET_YES_NO_INPUT1 } from "./SPTypes";
import { SET_YES_NO_INPUT2 } from "./SPTypes";
import { SET_YES_NO_INPUT3 } from "./SPTypes";
import { SET_YES_NO_INPUT4 } from "./SPTypes";
import { SET_YES_NO_INPUT5 } from "./SPTypes";
import { SET_ROUNDS } from "./SPTypes";
import { SET_CHECKBOX1 } from "./SPTypes";
import { SET_CHECKBOX2 } from "./SPTypes";
import { SET_CHECKBOX3 } from "./SPTypes";
import { SET_CHECKBOX4 } from "./SPTypes";
import { SET_CHECKBOX5 } from "./SPTypes";
import { SET_CHECKBOX6 } from "./SPTypes";
import { SET_CHECKBOX7 } from "./SPTypes";
import { SET_CHECKBOX8 } from "./SPTypes";


export function setDate1(value) {
  return {
    type: SET_DATE1,
    payload: value,
  };
}

export function setInput1(value) {
  return {
    type: SET_INPUT1,
    payload: value,
  };
}

export function setInput2(value) {
  return {
    type: SET_INPUT2,
    payload: value,
  };
}

export const setYesNoInput1 = (value) => ({
  type: SET_YES_NO_INPUT1,
  payload: value,
});

export const setYesNoInput2 = (value) => ({
  type: SET_YES_NO_INPUT2,
  payload: value,
});

export const setYesNoInput3 = (value) => ({
  type: SET_YES_NO_INPUT3,
  payload: value,
});

export const setYesNoInput4 = (value) => ({
  type: SET_YES_NO_INPUT4,
  payload: value,
});

export const setYesNoInput5 = (value) => ({
  type: SET_YES_NO_INPUT5,
  payload: value,
});

export function setRounds(value) {
  return {
    type: SET_ROUNDS,
    payload: value,
  };
}

export const setCheckbox1 = (isChecked) => ({
  type: SET_CHECKBOX1,
  payload: isChecked,
});

export const setCheckbox2 = (isChecked) => ({
  type: SET_CHECKBOX2,
  payload: isChecked,
});

export const setCheckbox3 = (isChecked) => ({
  type: SET_CHECKBOX3,
  payload: isChecked,
});

export const setCheckbox4 = (isChecked) => ({
  type: SET_CHECKBOX4,
  payload: isChecked,
});

export const setCheckbox5 = (isChecked) => ({
    type: SET_CHECKBOX5,
    payload: isChecked,
  });
  
  export const setCheckbox6 = (isChecked) => ({
    type: SET_CHECKBOX6,
    payload: isChecked,
  });
  
  export const setCheckbox7 = (isChecked) => ({
    type: SET_CHECKBOX7,
    payload: isChecked,
  });
  
  export const setCheckbox8 = (isChecked) => ({
    type: SET_CHECKBOX8,
    payload: isChecked,
  });