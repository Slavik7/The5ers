import { http } from '../lib/http';
import type {
  AuthLoginReq,
  AuthRegisterReq,
  AuthTokenRes,
  MeRes,
} from '@the5ers/shared-types';

export const authApi = {
  login: (payload: AuthLoginReq) =>
    http.post<AuthTokenRes>('auth/login', payload),
  register: (payload: AuthRegisterReq) =>
    http.post<AuthTokenRes>('auth/register', payload),
  me: () => http.get<MeRes>('auth/me'),
};
