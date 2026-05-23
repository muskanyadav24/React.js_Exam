export const LOGIN_REQUEST = 'AUTH/LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'AUTH/LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'AUTH/LOGIN_FAILURE';
export const LOGOUT = 'AUTH/LOGOUT';

const VALID_CREDENTIALS = [
  { username: 'admin', password: 'password123' },
  { username: 'chef', password: 'recipe456' },
];

export const loginRequest = () => ({ type: LOGIN_REQUEST });
export const loginSuccess = (user) => ({ type: LOGIN_SUCCESS, payload: user });
export const loginFailure = (error) => ({ type: LOGIN_FAILURE, payload: error });
export const logoutAction = () => ({ type: LOGOUT });

export const login = (username, password) => (dispatch) => {
  dispatch(loginRequest());

  const hardcodedMatch = VALID_CREDENTIALS.find(
    (c) => c.username === username && c.password === password
  );

  const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
  const registeredMatch = registeredUsers.find(
    (u) => u.username === username && u.password === password
  );

  const match = hardcodedMatch || registeredMatch;

  if (match) {
    const user = { username: match.username };
    localStorage.setItem('recipe_user', JSON.stringify(user));
    dispatch(loginSuccess(user));
  } else {
    dispatch(loginFailure('Invalid username or password.'));
  }
};

export const logout = () => (dispatch) => {
  localStorage.removeItem('recipe_user');
  dispatch(logoutAction());
};

export const restoreSession = () => (dispatch) => {
  const stored = localStorage.getItem('recipe_user');
  if (stored) {
    dispatch(loginSuccess(JSON.parse(stored)));
  }
};

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return { ...state, loading: true, error: null };
    case LOGIN_SUCCESS:
      return { ...state, loading: false, isAuthenticated: true, user: action.payload, error: null };
    case LOGIN_FAILURE:
      return { ...state, loading: false, isAuthenticated: false, error: action.payload };
    case LOGOUT:
      return { ...initialState };
    default:
      return state;
  }
};

export default authReducer;
