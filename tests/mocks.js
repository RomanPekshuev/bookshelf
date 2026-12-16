export async function mockBooksList(page, books) {
  await page.route("**/api/books", (route) => {
    if (route.request().method() === "GET") {
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(books),
      });
    } else {
      route.fallback();
    }
  });
}

export async function mockBooksListError(page, status) {
  await page.route("**/api/books", (route) => {
    if (route.request().method() === "GET") {
      route.fulfill({
        status,
        contentType: "application/json",
        body: JSON.stringify({ error: "Не удалось загрузить книги" }),
      });
    } else {
      route.fallback();
    }
  });
}

export async function mockBook(page, book) {
  await page.route("**/api/books/*", (route) => {
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(book),
    });
  });
}

export async function mockCreateBookSuccess(page, book) {
  await page.route("**/api/books", (route) => {
    if (route.request().method() === "POST") {
      route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(book),
      });
    } else {
      route.fallback();
    }
  });
}