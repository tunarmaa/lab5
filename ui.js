const priceFormat = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function createCard({ name, category, price }) {
  const card = createElement('li', 'card', '');
  card.append(
    createElement('h2', 'card-name', name),
    createElement('p', 'card-category', category),
    createElement('p', 'card-price', priceFormat.format(price)),
  );
  return card;
}

export function renderCategories(select, products) {
  const categories = new Set(products.map((product) => product.category));
  categories.forEach((category) => select.add(new Option(category, category)));
}

export function renderProducts({ list, empty, count }, products) {
  list.replaceChildren(...products.map(createCard));
  empty.hidden = products.length > 0;
  count.textContent = `Найдено: ${products.length}`;
}
