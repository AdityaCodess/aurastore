// frontend/src/redux/toast.js
const SHOW = 'toast/SHOW';
const CLEAR = 'toast/CLEAR';

let timer;

export const showToast = (message, type = 'success') => (dispatch) => {
  clearTimeout(timer);
  dispatch({ type: SHOW, payload: { message, type } });
  timer = setTimeout(() => dispatch({ type: CLEAR }), 3000);
};

export const clearToast = () => ({ type: CLEAR });

const initialState = { message: '', type: 'success' };

export default function toastReducer(state = initialState, action) {
  switch (action.type) {
    case SHOW:
      return action.payload;
    case CLEAR:
      return initialState;
    default:
      return state;
  }
}