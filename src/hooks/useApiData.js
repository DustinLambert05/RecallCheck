import { useEffect, useReducer, useState } from 'react';
import nhtsa from '../api/nhtsa';

const initialState = { data: null, loading: false, error: null };

function reducer(state, action) {
  switch (action.type) {
    case 'start':
      return { ...state, loading: true, error: null };
    case 'success':
      return { data: action.data, loading: false, error: null };
    case 'error':
      return { data: null, loading: false, error: action.error };
    case 'reset':
      return initialState;
    default:
      return state;
  }
}

// Custom hook: loads data from the NHTSA API with axios
// Pass null as the path to skip loading
export default function useApiData(path, params) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [reloadCount, setReloadCount] = useState(0);
  const paramsKey = JSON.stringify(params || {});

  useEffect(() => {
    if (!path) {
      dispatch({ type: 'reset' });
      return;
    }

    let cancelled = false;

    async function load() {
      dispatch({ type: 'start' });
      try {
        const response = await nhtsa.get(path, { params: JSON.parse(paramsKey) });
        if (!cancelled) {
          dispatch({ type: 'success', data: response.data });
        }
      } catch (err) {
        if (!cancelled) {
          dispatch({ type: 'error', error: 'Could not load data. Check your connection and try again.' });
        }
      }
    }

    load();

    // ignore the result if the screen changes before it finishes
    return () => {
      cancelled = true;
    };
  }, [path, paramsKey, reloadCount]);

  const reload = () => setReloadCount((count) => count + 1);

  return { ...state, reload };
}
