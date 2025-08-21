export type UserDTO = {
  id: string;
  email: string;
  name: string;
};

export type AuthRegisterReq = { name: string; email: string; password: string };
export type AuthLoginReq = { email: string; password: string };

export type AuthTokenRes = {
  access_token: string;
  user: UserDTO;
};

export type MeRes = { userId: string; email: string; name: string };
