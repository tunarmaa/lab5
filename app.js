import { products } from './data.js';
import { renderCategories, renderProducts } from './ui.js';

const search = document.querySelector('#search');
const category = document.querySelector('#category');
const sort = document.querySelector('#sort');
const reset = document.querySelector('#reset');
const view = {
  list: document.querySelector('#catalog'),
  empty: document.querySelector('#empty'),
  count: document.querySelector('#count'),
};

// Поиск, фильтр и сортировка применяются вместе при каждом изменении
function update() {
  const query = search.value.trim().toLowerCase();

  const result = products.filter((product) =>
    product.name.toLowerCase().includes(query) &&
    (category.value === 'all' || product.category === category.value));

  // filter() вернул новый массив, поэтому исходный порядок в data.js не меняется
  if (sort.value === 'asc') result.sort((a, b) => a.price - b.price);
  if (sort.value === 'desc') result.sort((a, b) => b.price - a.price);

  renderProducts(view, result);
}

search.addEventListener('input', update);
category.addEventListener('change', update);
sort.addEventListener('change', update);
reset.addEventListener('click', () => {
  search.value = '';
  category.value = 'all';
  sort.value = 'default';
  update();
});

renderCategories(category, products);
update();
