const {test, expect} = require('../fixtures/fixture')

test('На странице login 2 текстбокса', async ({page}) => {
    page.route('**/api/login', async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            json: { id: 1, name: 'Test' }
        });
    });

    await loginPage.goto();
    await loginPage.login('user@mail.ru', 'secret');

    await expect(page).toHaveURL('/books.html')
});

test('У пустой книги отсутствует Заголовок и описание в book.html', async({page})=>{
    page.route('**/api/books/', async (route))
})