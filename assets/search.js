const query = document.querySelector('#busca');
const theme = document.querySelector('#tema');
const status = document.querySelector('#resultado');
const cards = [...document.querySelectorAll('#livros > li')];
const normalize = (value) => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');

document.querySelector('.tools').hidden = false;

function filter() {
  const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const card of cards) {
    const text = normalize(card.dataset.query);
    const visible = (!theme.value || theme.value === card.dataset.category) && words.every((word) => text.includes(word));
    card.hidden = !visible;
    if (visible) matches += 1;
  }
  status.textContent = matches === 0 ? 'Nenhum livro encontrado.' : `${matches} ${matches === 1 ? 'livro' : 'livros'}`;
}

query.addEventListener('input', filter);
theme.addEventListener('change', filter);
filter();
