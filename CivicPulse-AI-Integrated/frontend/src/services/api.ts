
import { auth } from "../firebase";

// Works whether the variable ends in "/", "/api" or "/api/v1".
export const SERVER_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
)
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api(\/v1)?$/, "");

const BASE = `${SERVER_URL}/api/v1`;

export class ApiRequestError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
  }
}

export async function api<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  let savedUser: { token?: string } | null = null;

  try {
    savedUser = JSON.parse(
      localStorage.getItem("civicconnect-user") || "null"
    );
  } catch {
    savedUser = null;
  }

  const headers = new Headers(init.headers);

  const isFormData =
    typeof FormData !== "undefined" &&
    init.body instanceof FormData;

  if (
    init.body &&
    !isFormData &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  if (!headers.has("Authorization")) {
    let token: string | undefined;

    if (auth.currentUser) {
      token = await auth.currentUser.getIdToken();
    } else {
     
      token = savedUser?.token;
    }

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(BASE + path, {
    ...init,
    headers
  }).catch(() => {
    throw new ApiRequestError(
      "Cannot reach the server. Please try again in a minute."
    );
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiRequestError(
      result?.message || `Request failed: ${response.status}`,
      response.status
    );
  }

  return result as T;
}
