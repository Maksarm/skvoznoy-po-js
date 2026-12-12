import { create } from "zustand";

export type MessageType = "error" | "success" | "";

type AuthState = {
  login: string;
  remember: boolean;
  message: string;
  messageType: MessageType;
  setLogin: (login: string) => void;
  setRemember: (remember: boolean) => void;
  showMessage: (message: string, type: MessageType) => void;
  clearMessage: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  login: localStorage.getItem("savedLogin") ?? "",
  remember: Boolean(localStorage.getItem("savedLogin")),
  message: "",
  messageType: "",
  setLogin: (login) => set({ login }),
  setRemember: (remember) => set({ remember }),
  showMessage: (message, messageType) => set({ message, messageType }),
  clearMessage: () => set({ message: "", messageType: "" }),
}));
