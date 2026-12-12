import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LoginForm } from "./LoginForm";
import { useAuthStore } from "../store/authStore";

describe("LoginForm", () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStore.setState({
      login: "",
      remember: false,
      message: "",
      messageType: "",
    });
  });

  afterEach(cleanup);

  it("shows a validation message for an invalid email", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);
    await user.type(screen.getByLabelText(/логин или e-mail/i), "wrong-email");
    await user.type(screen.getByLabelText("Пароль"), "12345678");
    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(screen.getByRole("status")).toHaveTextContent("корректный адрес");
  });

  it("accepts demo credentials and saves only the login when requested", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);
    await user.type(
      screen.getByLabelText(/логин или e-mail/i),
      "maarmianinov@edu.hse.ru",
    );
    await user.type(screen.getByLabelText("Пароль"), "12345678");
    await user.click(screen.getByLabelText("Сохранять сессию"));
    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(screen.getByRole("status")).toHaveTextContent("Вход выполнен");
    expect(localStorage.getItem("savedLogin")).toBe("maarmianinov@edu.hse.ru");
    expect(localStorage.getItem("savedPassword")).toBeNull();
  });
});
