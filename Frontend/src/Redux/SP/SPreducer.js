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


const initialState = {
  date1: "",
  text1: "",
  text2: "",
  yesNoInput1: "",
  yesNoInput2: "",
  yesNoInput3: "",
  yesNoInput4: "",
  yesNoInput5: "",
  rounds: "",
  checkbox1: false,
  checkbox2: false,
  checkbox3: false,
  checkbox4: false,
  checkbox5: false,
  checkbox6: false,
  checkbox7: false,
  checkbox8: false,
};
const SPreducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_DATE1:
      return {
        ...state,
        date1: action.payload,
      };
    case SET_INPUT1:
      return {
        ...state,
        text1: action.payload,
      };
    case SET_INPUT2:
      return {
        ...state,
        text2: action.payload,
      };
    case SET_YES_NO_INPUT1:
      return {
        ...state,
        yesNoInput1: action.payload,
      };
    case SET_YES_NO_INPUT2:
      return {
        ...state,
        yesNoInput2: action.payload,
      };
    case SET_YES_NO_INPUT3:
      return {
        ...state,
        yesNoInput3: action.payload,
      };
    case SET_YES_NO_INPUT4:
      return {
        ...state,
        yesNoInput4: action.payload,
      };
    case SET_YES_NO_INPUT5:
      return {
        ...state,
        yesNoInput5: action.payload,
      };
    case SET_ROUNDS:
      return {
        ...state,
        rounds: action.payload,
      };

    case SET_CHECKBOX1:
      return {
        ...state,
        checkbox1: action.payload,
      };

    case SET_CHECKBOX2:
      return {
        ...state,
        checkbox2: action.payload,
      };

    case SET_CHECKBOX3:
      return {
        ...state,
        checkbox3: action.payload,
      };

    case SET_CHECKBOX4:
      return {
        ...state,
        checkbox4: action.payload,
      };

      case SET_CHECKBOX5:
      return {
        ...state,
        checkbox5: action.payload,
      };

      case SET_CHECKBOX6:
      return {
        ...state,
        checkbox6: action.payload,
      };

      case SET_CHECKBOX7:
      return {
        ...state,
        checkbox7: action.payload,
      };

      case SET_CHECKBOX8:
      return {
        ...state,
        checkbox8: action.payload,
      };

    default:
      return state;
  }
};

export default SPreducer;
