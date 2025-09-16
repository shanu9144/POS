const initial = { items: [], status: 'idle', error: null };

export function productsReducer(state = initial, action) {
  switch (action.type) {
    case 'products/fetchPending':
      return { ...state, status: 'loading' };
    case 'products/fetchSuccess':
      return { ...state, status: 'succeeded', items: action.payload };
    case 'products/fetchError':
      return { ...state, status: 'failed', error: action.payload };
    default:
      return state;
  }
}

export function fetchProducts() {
  return async (dispatch) => {
    dispatch({ type: 'products/fetchPending' });
    try {
      const r = await fetch('http://localhost:4000/api/products');
      const d = await r.json();
      dispatch({ type: 'products/fetchSuccess', payload: d });
    } catch (e) {
      dispatch({ type: 'products/fetchError', payload: e.message });
    }
  };
}


