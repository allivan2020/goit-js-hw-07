// З використанням властивостей і методів DOM-елементів, напиши скрипт, який:

// Порахує й виведе в консоль кількість категорій в ul#categories, тобто елементів li.item.
// Для кожного елемента li.item у списку ul#categories знайде й виведе в консоль текст заголовка елемента (тегу <h2>) і кількість елементів у категорії (усіх <li>, вкладених у нього).

const categoriesList = document.querySelector('#categories');
const categoriesItem = categoriesList.children;
console.log(`Number of categories: ${categoriesItem.length}`);

const categoriesItemtitle = document.querySelectorAll('li.item');
categoriesItemtitle.forEach((item) => {
  const title = item.querySelector('h2').textContent;
  const itemListLength = item.querySelectorAll('ul li').length;
  console.log(`Category: ${title}`);
  console.log(`Elements: ${itemListLength}`);
});
