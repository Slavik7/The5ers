import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../api/auth';
import type {
  UserDTO,
  AuthTokenRes,
  AuthLoginReq,
  AuthRegisterReq,
  MeRes,
} from '@the5ers/shared-types';
import { loadToken, saveToken } from '../lib/tokenStorage';
import { RootState } from './store';

type AuthState = {
  user: UserDTO | null;
  token: string | null;
  status: 'idle' | 'loading' | 'error';
  error?: string;
  bootstrapped: boolean;
};

const initialState: AuthState = {
  user: null,
  token: loadToken(),
  status: 'idle',
  bootstrapped: false,
};

export const loginThunk = createAsyncThunk<AuthTokenRes, AuthLoginReq>(
  'auth/login',
  authApi.login
);
export const registerThunk = createAsyncThunk<AuthTokenRes, AuthRegisterReq>(
  'auth/register',
  authApi.register
);
export const meThunk = createAsyncThunk<UserDTO, void, { state: RootState }>(
  'auth/me',
  async (_, { rejectWithValue, extra }) => {
    const me: MeRes = await authApi.me();
    return { id: me.userId, email: me.email, name: me.name };
  },
  {
    condition: (_, { getState }) => {
      const { token, status, bootstrapped } = getState().auth;
      if (!token) return false;
      if (bootstrapped) return false; // already tried for this token
      if (status === 'loading' || status === 'error') return false;
      return true;
    },
  }
);
const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.bootstrapped = false;
      saveToken(null);
    },
    setToken(state: AuthState, action: PayloadAction<string | null>) {
      state.token = action.payload;
      saveToken(action.payload);
    },
  },
  extraReducers: (b) => {
    b.addCase(loginThunk.fulfilled, (s, a) => {
      s.status = 'idle';
      s.user = a.payload.user;
      s.token = a.payload.access_token;
      saveToken(a.payload.access_token);
    })
      .addCase(registerThunk.fulfilled, (s, a) => {
        s.status = 'idle';
        s.user = a.payload.user;
        s.token = a.payload.access_token;
        saveToken(a.payload.access_token);
      })
      .addCase(loginThunk.pending, (s) => {
        s.status = 'loading';
        s.error = undefined;
      })
      .addCase(registerThunk.pending, (s) => {
        s.status = 'loading';
        s.error = undefined;
      })
      .addCase(loginThunk.rejected, (s, a) => {
        s.status = 'error';
        s.error = a.error.message;
      })
      .addCase(registerThunk.rejected, (s, a) => {
        s.status = 'error';
        s.error = a.error.message;
      })
      .addCase(meThunk.fulfilled, (s, a) => {
        s.status = 'idle';
        s.bootstrapped = true;
        s.user = a.payload;
      })
      .addCase(meThunk.pending, (s) => {
        s.status = 'loading';
      })
      .addCase(meThunk.rejected, (s) => {
        s.status = 'error';
        s.bootstrapped = true;
      });
  },
});

export const { logout, setToken } = slice.actions;
export default slice.reducer;
