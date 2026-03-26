export interface User {
  email: string;
  name: string;
  isPremium: boolean;
}

export const DEMO_USER: User = {
  email: "demo@cybershield.bg",
  name: "Демо Потребител",
  isPremium: true,
};

export const DEMO_CREDENTIALS = {
  email: "demo@cybershield.bg",
  password: "demo123",
};

export function authenticate(
  email: string,
  password: string
): User | null {
  if (
    email === DEMO_CREDENTIALS.email &&
    password === DEMO_CREDENTIALS.password
  ) {
    return DEMO_USER;
  }
  return null;
}

const STORAGE_KEY = "cyber-shield-user";

export function saveUser(user: User): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }
}

export function loadUser(): User | null {
  if (typeof window !== "undefined") {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try {
        return JSON.parse(data) as User;
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function removeUser(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}
