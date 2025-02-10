import { SET_USER_DETAILS  } from "./commonActions";

const initialState = {
  
  userDetails: {},
};

const commonReducer = (state = initialState, action = "") => {
  switch (action.type) {
    case SET_USER_DETAILS: {
      return { ...state, userDetails: action.payload };
    }
    default:
      return state;
  }
};

export default commonReducer;
