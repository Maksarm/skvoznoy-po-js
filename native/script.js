// Правильные данные
const correctLogin = "maarmianinov@edu.hse.ru";
const correctPassword = "12345678";
const savedLoginKey = "savedLogin";

const loginForm = document.querySelector("#loginForm");
const loginInput = document.querySelector("#loginInput");
const passwordInput = document.querySelector("#passwordInput");
const rememberMe = document.querySelector("#rememberMe");
const formMessage = document.querySelector("#formMessage");

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.dataset.type = type;
}

// Восстановление логина, если пользователь выбрал «Сохранять сессию».
const savedLogin = localStorage.getItem(savedLoginKey);
if (savedLogin) {
  loginInput.value = savedLogin;
  rememberMe.checked = true;
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const login = loginInput.value.trim();
  const password = passwordInput.value;
  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(login);

  if (!looksLikeEmail) {
    showMessage("Введите корректный адрес электронной почты.", "error");
    loginInput.focus();
    return;
  }

  if (password.length < 8) {
    showMessage("Пароль должен содержать не менее 8 символов.", "error");
    passwordInput.focus();
    return;
  }

  if (login === correctLogin && password === correctPassword) {
    if (rememberMe.checked) {
      localStorage.setItem(savedLoginKey, login);
    } else {
      localStorage.removeItem(savedLoginKey);
    }
    showMessage("Вход выполнен! Данные введены верно.", "success");
    passwordInput.value = "";
    return;
  }

  showMessage("Почта или пароль указаны неверно.", "error");
});

loginForm.addEventListener("input", () => {
  showMessage("", "");
});

rememberMe.addEventListener("change", () => {
  if (!rememberMe.checked) {
    localStorage.removeItem(savedLoginKey);
  }
});
