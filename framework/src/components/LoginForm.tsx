import { useAuthStore } from "../store/authStore";
import { SocialButtons } from "./SocialButtons";

const demoLogin = "maarmianinov@edu.hse.ru";
const demoPassword = "12345678";

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function LoginForm() {
  const login = useAuthStore((state) => state.login);
  const remember = useAuthStore((state) => state.remember);
  const message = useAuthStore((state) => state.message);
  const messageType = useAuthStore((state) => state.messageType);
  const setLogin = useAuthStore((state) => state.setLogin);
  const setRemember = useAuthStore((state) => state.setRemember);
  const showMessage = useAuthStore((state) => state.showMessage);
  const clearMessage = useAuthStore((state) => state.clearMessage);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");

    if (!isEmail(login)) {
      showMessage("Введите корректный адрес электронной почты.", "error");
      return;
    }
    if (password.length < 8) {
      showMessage("Пароль должен содержать не менее 8 символов.", "error");
      return;
    }
    if (login.trim() !== demoLogin || password !== demoPassword) {
      showMessage("Почта или пароль указаны неверно.", "error");
      return;
    }

    if (remember) localStorage.setItem("savedLogin", login.trim());
    else localStorage.removeItem("savedLogin");
    showMessage("Вход выполнен! Данные введены верно.", "success");
    event.currentTarget.reset();
    if (remember) setLogin(login.trim());
  }

  return (
    <section className="login-card" aria-labelledby="login-title">
      <h2 id="login-title">Вход в аккаунт</h2>
      <SocialButtons />
      <form id="loginForm" noValidate onSubmit={handleSubmit} onInput={clearMessage}>
        <div>
          <label htmlFor="loginInput">Логин или e-mail</label>
          <input
            type="email"
            id="loginInput"
            name="login"
            autoComplete="username"
            required
            value={login}
            onChange={(event) => setLogin(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="passwordInput">Пароль</label>
          <input
            type="password"
            id="passwordInput"
            name="password"
            autoComplete="current-password"
            required
            minLength={8}
          />
        </div>
        <div className="remember-row">
          <input
            type="checkbox"
            id="rememberMe"
            name="remember"
            checked={remember}
            onChange={(event) => {
              setRemember(event.target.checked);
              if (!event.target.checked) localStorage.removeItem("savedLogin");
            }}
          />
          <label htmlFor="rememberMe">Сохранять сессию</label>
        </div>
        <button type="submit" id="submitBtn">
          Войти
        </button>
        <p id="formMessage" data-type={messageType} role="status" aria-live="polite">
          {message}
        </p>
      </form>
    </section>
  );
}
