import { configureStore } from '@reduxjs/toolkit';
import authReducer, { logout } from './authSlice';
import { setTokenGetter, setUnauthorizedHandler } from '../lib/http';
import holdingsReducer, { clearHoldings } from './holdingSlice';
import toastReducer from './toastSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    holdings: holdingsReducer,
    toasts: toastReducer,
  },
});

// Make http.ts read the token from Redux (not localStorage)
setTokenGetter(() => store.getState().auth.token);

// Auto-logout on 401 (Jwt expired, etc.)
setUnauthorizedHandler(() => {
  store.dispatch(logout());
  store.dispatch(clearHoldings());
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
