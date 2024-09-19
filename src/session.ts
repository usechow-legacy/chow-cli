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

export function getUser() {
  const config = new Configstore("chow");
  const accessToken = config.get("access_token");
  return decodeJWT(accessToken);
}

export async function getSession() {
  const config = new Configstore("chow");
  const accessToken = config.get("access_token");
  const refreshToken = config.get("refresh_token");
  if (accessToken && !isExpired(accessToken)) {
    return { accessToken: accessToken, refreshToken: refreshToken };
  } else {
    if (refreshToken && !isExpired(refreshToken)) {
      const response = await fetch(getApiUrl("auth/refresh"), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      });
      if (response.ok) {
        const { access_token, refresh_token } = (await response.json()) as {
          access_token: string;
          refresh_token: string;
        };
        setSession(access_token, refresh_token);
        return { accessToken: access_token, refreshToken: refresh_token };
      } else {
        throw new Error("Invalid refresh token");
      }
    } else {
      throw new Error("Expired refresh token");
    }
  }
}

export async function setSession(accessToken: string, refreshToken: string) {
  const config = new Configstore("chow");
  config.set("refresh_token", refreshToken);
  config.set("access_token", accessToken);
}

export async function deleteSession() {
  const config = new Configstore("chow");
  config.delete("refresh_token");
  config.delete("access_token");
}

export async function checkPreviousLogin() {
  const config = new Configstore("chow");
  const refreshToken = config.get("refresh_token");
  if (refreshToken && !isExpired(refreshToken)) {
    return true;
  }
  return false;
}
