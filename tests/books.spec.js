import { test, expect } from "@playwright/test";
import { BooksPage } from "../page/BooksPage.js";
import { mockBooksList, mockBooksListError, mockBook } from "./mocks.js";

test.describe("BooksPage", () => {
  test("Тест 1. Пустой список → заглушка", async ({ page }) => {
    const booksPage = new BooksPage(page);
    await mockBooksList(page, []);

    await booksPage.goto();

    await expect(booksPage.empty).toBeVisible();
    await expect(booksPage.items).toHaveCount(0);
    await expect(booksPage.error).toBeHidden();
    await expect(booksPage.loading).toBeHidden();
  });

  test("Тест 2. Две книги → правильные данные в карточках", async ({ page }) => {
    const booksPage = new BooksPage(page);
    const books = [
      { id: 1, title: "Clean Code", author: "Robert Martin", year: 2008 },
      { id: 2, title: "DDD", author: "Eric Evans", year: 2003 },
    ];
    await mockBooksList(page, books);

    await booksPage.goto();

    await expect(booksPage.items).toHaveCount(2);

    const cleanCodeCard = booksPage.itemByTitle("Clean Code");
    await expect(cleanCodeCard).toContainText("Robert Martin");
    await expect(cleanCodeCard).toContainText("2008");

    const dddCard = booksPage.itemByTitle("DDD");
    await expect(dddCard.getByTestId("book-link")).toHaveAttribute(
      "href",
      "/book.html?id=2"
    );
  });

  test("Тест 3. 500 → сообщение об ошибке", async ({ page }) => {
    const booksPage = new BooksPage(page);
    await mockBooksListError(page, 500);

    await booksPage.goto();

    await expect(booksPage.error).toBeVisible();
    await expect(booksPage.error).toHaveText("Не удалось загрузить книги");
    await expect(booksPage.items).toHaveCount(0);
    await expect(booksPage.loading).toBeHidden();
  });

  test("Тест 4. Клик на книгу → переход на /book.html?id=X", async ({ page }) => {
    const booksPage = new BooksPage(page);
    const books = [{ id: 42, title: "DDD", author: "Eric Evans", year: 2003 }];

    await mockBooksList(page, books);
    await mockBook(page, books[0]);

    await booksPage.goto();
    await booksPage.openBook("DDD");

    await expect(page).toHaveURL(/\/book\.html\?id=42$/);
  });
});