import { describe, expect, it } from "vitest";
import { isCorrectCredentials, isValidEmail, isValidPassword } from "./auth";

describe("проверка формы авторизации", () => {
  it("принимает корректный адрес почты", () => {
    expect(isValidEmail("student@example.com")).toBe(true);
  });

  it("отклоняет некорректный адрес почты", () => {
    expect(isValidEmail("student-example.com")).toBe(false);
  });

  it("требует пароль не короче восьми символов", () => {
    expect(isValidPassword("12345678")).toBe(true);
    expect(isValidPassword("1234567")).toBe(false);
  });

  it("сравнивает введённую пару с демонстрационными данными", () => {
    expect(
      isCorrectCredentials({
        login: "maarmianinov@edu.hse.ru",
        password: "12345678",
      }),
    ).toBe(true);
    expect(
      isCorrectCredentials({ login: "wrong@example.com", password: "12345678" }),
    ).toBe(false);
  });
});
