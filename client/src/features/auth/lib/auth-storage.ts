import { authTokenStorageKey } from "@/lib/constants";

export function getStoredToken() {
  return window.localStorage.getItem(authTokenStorageKey);
}

export function setStoredToken(token: string) {
  window.localStorage.setItem(authTokenStorageKey, token);
}

export function clearStoredToken() {
  window.localStorage.removeItem(authTokenStorageKey);
}
