import { test, expect } from "@playwright/test";
import { NewBookPage } from "../page/NewBookPage.js";
import { mockCreateBookSuccess, mockBooksList } from "./mocks.js";

test.describe("NewBookPage", () => {
  test("Тест 1. Успешное создание → редирект на /books.html", async ({ page }) => {
    const newBookPage = new NewBookPage(page);
    const newBook = { id: 3, title: "DDD", author: "Eric Evans", year: 2003 };

    await mockCreateBookSuccess(page, newBook);
    await mockBooksList(page, []);

    await newBookPage.goto();
    await newBookPage.fill({ title: "DDD", author: "Eric Evans", year: 2003 });
    await newBookPage.submitForm();

    await expect(page).toHaveURL(/\/books\.html$/);
  });

  test("Тест 2. POST уходит с правильным телом, year — число", async ({ page }) => {
    const newBookPage = new NewBookPage(page);
    await mockCreateBookSuccess(page, { id: 3, title: "DDD", author: "Eric Evans", year: 2003 });

    await newBookPage.goto();

    const requestPromise = page.waitForRequest(
      (req) => req.url().includes("/api/books") && req.method() === "POST"
    );

    await newBookPage.fill({ title: "DDD", author: "Eric Evans", year: 2003 });
    await newBookPage.submitForm();

    const request = await requestPromise;
    const body = request.postDataJSON();

    expect(body.title).toBe("DDD");
    expect(body.author).toBe("Eric Evans");
    expect(body.year).toBe(2003);
    expect(typeof body.year).toBe("number");
  });
});