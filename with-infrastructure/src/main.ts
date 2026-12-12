import {
  isCorrectCredentials,
  isValidEmail,
  isValidPassword,
  savedLoginKey,
  type MessageType,
} from "./auth";

const loginForm = document.querySelector<HTMLFormElement>("#loginForm");
const loginInput = document.querySelector<HTMLInputElement>("#loginInput");
const passwordInput = document.querySelector<HTMLInputElement>("#passwordInput");
const rememberMe = document.querySelector<HTMLInputElement>("#rememberMe");
const formMessage = document.querySelector<HTMLParagraphElement>("#formMessage");

if (!loginForm || !loginInput || !passwordInput || !rememberMe || !formMessage) {
  throw new Error("Не найдены элементы формы авторизации");
}

const form = loginForm;
const emailField = loginInput;
const passwordField = passwordInput;
const rememberCheckbox = rememberMe;
const messageElement = formMessage;

function showMessage(message: string, type: MessageType): void {
  messageElement.textContent = message;
  messageElement.dataset.type = type;
}

const storedLogin = localStorage.getItem(savedLoginKey);
if (storedLogin) {
  emailField.value = storedLogin;
  rememberCheckbox.checked = true;
}

form.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();
  const login = emailField.value.trim();
  const password = passwordField.value;

  if (!isValidEmail(login)) {
    showMessage("Введите корректный адрес электронной почты.", "error");
    emailField.focus();
    return;
  }

  if (!isValidPassword(password)) {
    showMessage("Пароль должен содержать не менее 8 символов.", "error");
    passwordField.focus();
    return;
  }

  if (!isCorrectCredentials({ login, password })) {
    showMessage("Почта или пароль указаны неверно.", "error");
    return;
  }

  if (rememberCheckbox.checked) {
    localStorage.setItem(savedLoginKey, login);
  } else {
    localStorage.removeItem(savedLoginKey);
  }

  showMessage("Вход выполнен! Данные введены верно.", "success");
  passwordField.value = "";
});

form.addEventListener("input", () => showMessage("", ""));

rememberCheckbox.addEventListener("change", () => {
  if (!rememberCheckbox.checked) {
    localStorage.removeItem(savedLoginKey);
  }
});
