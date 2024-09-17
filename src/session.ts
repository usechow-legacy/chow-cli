import Configstore from "configstore";
import { getApiUrl } from "./utils";
import { jwtDecode } from "jwt-decode";

export type JWTPayload = {
  id: number;
  email: string;
  clientId: string;
  iat: number;
  exp: number;
};

export const decodeJWT = (token: string): JWTPayload => {
  try {
    const data = jwtDecode<JWTPayload>(token);
    const payload = { ...data, id: (data as any).sub };

    return payload;
  } catch (error) {
    throw new Error("Invalid JWT token");
  }
};

export const isExpired = (token: string): boolean => {
  const payload = decodeJWT(token);
  if (!payload) {
    return true;
  }
  return payload.exp * 1000 < Date.now();
};

export async function getSession() {
  const config = new Configstore("chow");
  const refreshToken = config.get("refresh_token");
  const response = await fetch(getApiUrl("/auth/refresh"), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  });
  if (response.ok) {
    const { access_token, refresh_token } = await response.json();
    config.set("refresh_token", refresh_token);
    config.set("access_token", access_token);
    return { access_token, refresh_token };
  }
}

export async function setSession(
  access_token: string,
  refresh_token: string,
  email?: string,
  password?: string
) {
  const config = new Configstore("chow");
  config.set("refresh_token", refresh_token);
  config.set("access_token", access_token);
  if (email && password) {
    config.set("email", email);
    config.set("password", password);
  }
}
