export type MessageType = "error" | "success" | "";

export type Credentials = {
  login: string;
  password: string;
};

const validCredentials: Credentials = {
  login: "maarmianinov@edu.hse.ru",
  password: "12345678",
};

export const savedLoginKey = "savedLogin";

export function isValidEmail(login: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(login.trim());
}

export function isValidPassword(password: string): boolean {
  return password.length >= 8;
}

export function isCorrectCredentials(credentials: Credentials): boolean {
  return (
    credentials.login.trim() === validCredentials.login &&
    credentials.password === validCredentials.password
  );
}
