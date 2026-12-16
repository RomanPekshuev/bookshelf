import { test, expect } from "@playwright/test";
import { BookPage } from "../page/BookPage.js";
import { mockBook, mockBooksList } from "./mocks.js";

test.describe("BookPage", () => {
  test("Тест 1. Книга отображается полностью", async ({ page }) => {
    const bookPage = new BookPage(page);
    const book = { id: 1, title: "Clean Code", author: "Robert Martin", year: 2008 };
    await mockBook(page, book);

    await bookPage.goto(1);

    await expect(bookPage.title).toHaveText("Clean Code");
    await expect(bookPage.author).toHaveText("Robert Martin");
    await expect(bookPage.year).toHaveText("2008");
    await expect(bookPage.content).toBeVisible();
    await expect(bookPage.loading).toBeHidden();
    await expect(bookPage.error).toBeHidden();
  });

  test("Тест 2. Год отсутствует → показываем «—»", async ({ page }) => {
    const bookPage = new BookPage(page);
    const book = { id: 1, title: "Clean Code", author: "Robert Martin", year: null };
    await mockBook(page, book);

    await bookPage.goto(1);

    await expect(bookPage.year).toHaveText("—");
  });

  test("Тест 3. Ссылка «← К списку» ведёт на /books.html", async ({ page }) => {
    const bookPage = new BookPage(page);
    await mockBook(page, { id: 1, title: "Clean Code", author: "Robert Martin", year: 2008 });
    await mockBooksList(page, []);

    await bookPage.goto(1);
    await bookPage.backLink.click();

    await expect(page).toHaveURL(/\/books\.html$/);
  });
});