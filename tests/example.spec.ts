import { expect, test } from "@playwright/test";
import * as dotenv from 'dotenv';

dotenv.config();
const login = process.env.LOGIN;
const password = process.env.PASSWORD;

test("Авторизация на сайте", async ({ page, baseURL }) => {
  await page.goto(baseURL as string);
  expect(page.url()).toBe("https://www.sima-land.ru/");
  await page.locator('//span[contains(text(), \'Войти\')]').click();
  await page.getByPlaceholder('Email или телефон').fill(login)
  await page.getByPlaceholder('Пароль').fill(password) 
  await page.locator('//button[contains(text(), \'Войти\')]').click();
});
