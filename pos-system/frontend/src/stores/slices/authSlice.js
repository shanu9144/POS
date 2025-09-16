const initialState = { user: null, accessToken: null, refreshToken: null, status: 'idle', error: null };

export function authReducer(state = initialState, action) {
  switch (action.type) {
    case 'auth/loginPending':
      return { ...state, status: 'loading', error: null };
    case 'auth/loginSuccess':
      return { ...state, status: 'succeeded', user: action.payload.user, accessToken: action.payload.accessToken, refreshToken: action.payload.refreshToken };
    case 'auth/loginError':
      return { ...state, status: 'failed', error: action.payload };
    case 'auth/logout':
      return initialState;
    default:
      return state;
  }
}

export function login(email, password) {
  return async (dispatch) => {
    dispatch({ type: 'auth/loginPending' });
    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error('Login failed');
      const data = await res.json();
      dispatch({ type: 'auth/loginSuccess', payload: data });
    } catch (e) {
      dispatch({ type: 'auth/loginError', payload: e.message });
    }
  };
}


