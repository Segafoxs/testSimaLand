import { expect, test } from "@playwright/test";

test("Пример теста", async ({ page, baseURL }) => {
  await page.goto(baseURL as string);
  expect(page.url()).toBe("https://www.sima-land.ru/");
});
